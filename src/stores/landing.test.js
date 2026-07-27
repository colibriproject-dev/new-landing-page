import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { saveContact } from '@/services/contactService';
import { useLandingStore } from '@/stores/landing';

vi.mock('@/services/contactService', () => ({
    saveContact: vi.fn()
}));

describe('useLandingStore', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        vi.clearAllMocks();
        saveContact.mockResolvedValue({ success: true });
    });

    it('mantém o índice do carrossel dentro dos seis cards', () => {
        const store = useLandingStore();

        store.setFeatureIndex(4);
        expect(store.activeFeatureIndex).toBe(4);

        store.setFeatureIndex(99);
        expect(store.activeFeatureIndex).toBe(5);

        store.setFeatureIndex(-2);
        expect(store.activeFeatureIndex).toBe(0);
    });

    it('aceita empresa vazia e salva os dados no Firestore', async () => {
        const store = useLandingStore();
        store.form.name = 'John Carter';
        store.form.email = 'john@example.com';
        store.form.phone = '(71)99900-2050';
        store.selectedPlan = 'free';

        await expect(store.submitForm()).resolves.toBe(true);
        expect(saveContact).toHaveBeenCalledWith({
            name: 'John Carter',
            email: 'john@example.com',
            phone: '(71)99900-2050',
            company: '',
            website: '',
            selectedPlan: 'free'
        });
        expect(store.submissionStatus).toBe('success');
        expect(store.form.name).toBe('');
        expect(store.form.company).toBe('');
    });

    it('mantém os dados e expõe erro quando o Firestore falha', async () => {
        saveContact.mockRejectedValue(new Error('indisponível'));
        const store = useLandingStore();
        store.form.name = 'John Carter';
        store.form.email = 'john@example.com';
        store.form.phone = '(71)99900-2050';

        await expect(store.submitForm()).resolves.toBe(false);
        expect(store.submissionStatus).toBe('error');
        expect(store.submissionError).toContain('Não foi possível enviar');
        expect(store.form.name).toBe('John Carter');
    });

    it('envia none quando o usuário não seleciona um plano', async () => {
        const store = useLandingStore();
        store.form.name = 'John Carter';
        store.form.email = 'john@example.com';
        store.form.phone = '(71)99900-2050';

        await store.submitForm();

        expect(saveContact).toHaveBeenCalledWith(
            expect.objectContaining({
                phone: '(71)99900-2050',
                selectedPlan: 'none'
            })
        );
    });
});
