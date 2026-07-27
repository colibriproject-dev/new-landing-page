import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import App from '@/App.vue';
import { saveContact } from '@/services/contactService';
import { useLandingStore } from '@/stores/landing';

const trackAnalyticsEventMock = vi.hoisted(() => vi.fn().mockResolvedValue(true));

vi.mock('@/services/contactService', () => ({
    saveContact: vi.fn()
}));

vi.mock('@/services/analyticsService', () => ({
    trackAnalyticsEvent: trackAnalyticsEventMock
}));

const reveal = {
    mounted(element) {
        element.classList.add('is-visible');
    }
};

const mountApp = () =>
    mount(App, {
        attachTo: document.body,
        global: {
            plugins: [createPinia()],
            directives: { reveal }
        }
    });

describe('Landing page Colibri', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        Element.prototype.scrollIntoView = vi.fn();
        vi.clearAllMocks();
        saveContact.mockResolvedValue({ success: true });
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('renderiza todas as seções na ordem do Figma', () => {
        const wrapper = mountApp();
        const selectors = ['.site-header', '.hero', '.intro', '#caracteristicas', '.reasons', '#planos', '.purpose', '#contato', '.site-footer'];
        const elements = selectors.map((selector) => wrapper.element.querySelector(selector));

        expect(elements.every(Boolean)).toBe(true);
        elements.slice(1).forEach((element, index) => {
            expect(elements[index].compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        });
    });

    it('mantém o conteúdo principal e os seis cards de características', () => {
        const wrapper = mountApp();

        expect(wrapper.text()).toContain('Projeto Colibri');
        expect(wrapper.text()).toContain('5 motivos para escolher o SDK em Golang');
        expect(wrapper.text()).toContain('Qual o nosso propósito?');
        expect(wrapper.findAll('.feature-card')).toHaveLength(6);
        expect(wrapper.findAll('.pricing-card')).toHaveLength(2);
    });

    it('oferece links externos para a documentação, o SDK e os exemplos', async () => {
        const wrapper = mountApp();
        const links = wrapper.findAll('.hero__button--secondary');

        expect(links).toHaveLength(3);
        expect(links[0].attributes('href')).toBe('https://docs.colibriproject.dev.br/');
        expect(links[1].attributes('href')).toBe('https://github.com/colibriproject-dev/colibri-sdk-go');
        expect(links[2].attributes('href')).toBe('https://github.com/colibriproject-dev/colibri-sdk-go-examples');
        links.forEach((link) => {
            expect(link.attributes('target')).toBe('_blank');
            expect(link.attributes('rel')).toBe('noopener noreferrer');
            link.element.addEventListener('click', (event) => event.preventDefault());
        });

        await links[0].trigger('click');
        await links[1].trigger('click');
        await links[2].trigger('click');

        expect(trackAnalyticsEventMock).toHaveBeenNthCalledWith(1, 'select_content', {
            content_type: 'developer_resource',
            item_id: 'documentation',
            placement: 'hero'
        });
        expect(trackAnalyticsEventMock).toHaveBeenNthCalledWith(2, 'select_content', {
            content_type: 'developer_resource',
            item_id: 'sdk_repository',
            placement: 'hero'
        });
        expect(trackAnalyticsEventMock).toHaveBeenNthCalledWith(3, 'select_content', {
            content_type: 'developer_resource',
            item_id: 'examples_repository',
            placement: 'hero'
        });
    });

    it('seleciona o plano e navega até o contato', async () => {
        const wrapper = mountApp();
        const store = useLandingStore();

        await wrapper.get('.pricing-card--dark .button--plan').trigger('click');

        expect(store.selectedPlan).toBe('advanced');
        expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
        expect(wrapper.text()).toContain('Plano selecionado: Plano avançado');
        expect(trackAnalyticsEventMock).toHaveBeenCalledWith('select_item', {
            item_list_id: 'pricing',
            item_list_name: 'Planos',
            items: [
                {
                    item_id: 'advanced',
                    item_name: 'Plano avançado',
                    index: 1
                }
            ]
        });
    });

    it('registra os cliques nos CTAs de assinatura e contato', async () => {
        const wrapper = mountApp();
        const contactLink = wrapper.get('.site-footer__contact a');
        contactLink.element.addEventListener('click', (event) => event.preventDefault());

        await wrapper.get('.hero__button:not(.hero__button--secondary)').trigger('click');
        await contactLink.trigger('click');

        expect(trackAnalyticsEventMock).toHaveBeenNthCalledWith(1, 'select_content', {
            content_type: 'cta',
            item_id: 'pricing',
            placement: 'hero'
        });
        expect(wrapper.get('.hero__button:not(.hero__button--secondary)').text()).toBe('Planos e preços');
        expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
        expect(trackAnalyticsEventMock).toHaveBeenNthCalledWith(2, 'contact_click', {
            channel: 'email',
            placement: 'footer'
        });
    });

    it('exibe erros para um envio vazio e e-mail inválido', async () => {
        const wrapper = mountApp();

        await wrapper.get('.contact-form').trigger('submit');
        expect(wrapper.text()).toContain('Informe seu nome.');
        expect(wrapper.text()).toContain('Informe seu e-mail.');
        expect(wrapper.text()).toContain('Informe seu telefone.');
        expect(trackAnalyticsEventMock).toHaveBeenLastCalledWith('form_validation_error', {
            form_id: 'contact',
            error_fields: 'email|name|phone'
        });

        await wrapper.get('#email').setValue('email-invalido');
        await wrapper.get('.contact-form').trigger('submit');
        expect(wrapper.text()).toContain('Informe um e-mail válido.');
    });

    it('valida o e-mail ao sair do campo e remove o erro após a correção', async () => {
        const wrapper = mountApp();
        const email = wrapper.get('#email');

        await email.setValue('john@dominio');
        await email.trigger('blur');
        expect(wrapper.text()).toContain('Informe um e-mail válido.');
        expect(email.attributes('aria-invalid')).toBe('true');

        await email.setValue('john@dominio.com');
        expect(wrapper.text()).not.toContain('Informe um e-mail válido.');
        expect(email.attributes('aria-invalid')).toBe('false');
    });

    it('formata o telefone completo mesmo quando colado com espaço', async () => {
        const wrapper = mountApp();
        const phone = wrapper.get('#phone');

        await phone.setValue('(71) 99900-2050');

        expect(phone.element.value).toBe('(71)99900-2050');
        expect(useLandingStore().form.phone).toBe('(71)99900-2050');
        expect(phone.attributes('maxlength')).toBe('20');
    });

    it('mantém o último dígito durante a digitação sequencial', async () => {
        const wrapper = mountApp();
        const phone = wrapper.get('#phone');

        for (const digit of '71999002050') {
            await phone.setValue(`${phone.element.value}${digit}`);
        }

        expect(phone.element.value).toBe('(71)99900-2050');
        expect(useLandingStore().form.phone).toBe('(71)99900-2050');
    });

    it('não envia um número móvel incompleto', async () => {
        const wrapper = mountApp();

        await wrapper.get('#name').setValue('John Carter');
        await wrapper.get('#email').setValue('john@example.com');
        await wrapper.get('#phone').setValue('(71)99900-205');
        await wrapper.get('.contact-form').trigger('submit');

        expect(wrapper.text()).toContain('Informe um telefone válido.');
        expect(saveContact).not.toHaveBeenCalled();
    });

    it('conclui o salvamento no Firestore quando os dados são válidos', async () => {
        const wrapper = mountApp();

        await wrapper.get('#name').setValue('John Carter');
        await wrapper.get('#email').setValue('john@example.com');
        await wrapper.get('#phone').setValue('(71)99900-2050');
        await wrapper.get('.contact-form').trigger('submit');
        await flushPromises();

        expect(wrapper.text()).toContain('Mensagem enviada com sucesso.');
        expect(saveContact).toHaveBeenCalledOnce();
        expect(useLandingStore().submissionStatus).toBe('success');
        expect(trackAnalyticsEventMock).toHaveBeenCalledWith('generate_lead', {
            lead_source: 'contact_form',
            selected_plan: 'none'
        });
        expect(wrapper.get('.contact-form').attributes('id')).toBe('contact-form');
        expect(wrapper.get('.contact-form').attributes('name')).toBe('contact');
    });

    it('exibe falha do servidor e permite tentar novamente', async () => {
        saveContact.mockRejectedValue(new Error('indisponível'));
        const wrapper = mountApp();

        await wrapper.get('#name').setValue('John Carter');
        await wrapper.get('#email').setValue('john@example.com');
        await wrapper.get('#phone').setValue('(71)99900-2050');
        await wrapper.get('.contact-form').trigger('submit');
        await flushPromises();

        expect(wrapper.text()).toContain('Não foi possível enviar sua mensagem');
        expect(wrapper.get('.contact-form__submit').attributes('disabled')).toBeUndefined();
        expect(useLandingStore().submissionStatus).toBe('error');
        expect(trackAnalyticsEventMock).toHaveBeenCalledWith('form_submit_error', {
            form_id: 'contact',
            reason: 'firestore'
        });
    });
});
