<script setup>
import { storeToRefs } from 'pinia';

import { trackAnalyticsEvent } from '@/services/analyticsService';
import { useLandingStore } from '@/stores/landing';
import { formatBrazilianPhone } from '@/utils/phone';

const landingStore = useLandingStore();
const { errors, form, selectedPlan, submissionError, submissionStatus } = storeToRefs(landingStore);

const submit = async () => {
    const selectedPlanId = selectedPlan.value || 'none';
    const sent = await landingStore.submitForm();

    if (sent) {
        await trackAnalyticsEvent('generate_lead', {
            lead_source: 'contact_form',
            selected_plan: selectedPlanId
        });
    } else if (submissionStatus.value === 'invalid') {
        await trackAnalyticsEvent('form_validation_error', {
            form_id: 'contact',
            error_fields: Object.keys(errors.value).sort().join('|')
        });
    } else if (submissionStatus.value === 'error') {
        await trackAnalyticsEvent('form_submit_error', {
            form_id: 'contact',
            reason: 'firestore'
        });
    }
};

const updatePhone = (event) => {
    const formattedPhone = formatBrazilianPhone(event.target.value);

    event.target.value = formattedPhone;
    form.value.phone = formattedPhone;
    landingStore.resetSubmissionStatus();
};

const updateEmail = () => {
    landingStore.resetSubmissionStatus();
    if (errors.value.email) landingStore.validateEmail();
};
</script>

<template>
    <form id="contact-form" class="contact-form" name="contact" novalidate :aria-busy="submissionStatus === 'submitting'" @submit.prevent="submit">
        <h2>Fale com a gente</h2>
        <p>Preencha seus dados e conte com a equipe do Projeto Colibri. Entraremos em contato para entender suas necessidades e ajudar você a dar o próximo passo.</p>

        <p v-if="selectedPlan" class="contact-form__selection">Plano selecionado: {{ selectedPlan === 'advanced' ? 'Plano avançado' : 'Plano gratuito' }}</p>

        <div class="contact-form__grid">
            <div class="field">
                <label for="name">Nome</label>
                <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    placeholder="John Carter"
                    :aria-invalid="Boolean(errors.name)"
                    :aria-describedby="errors.name ? 'name-error' : undefined"
                    @input="landingStore.resetSubmissionStatus"
                />
                <span v-if="errors.name" id="name-error" class="field__error">{{ errors.name }}</span>
            </div>

            <div class="field">
                <label for="email">Email</label>
                <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    autocomplete="email"
                    maxlength="254"
                    required
                    placeholder="example@email.com"
                    :aria-invalid="Boolean(errors.email)"
                    :aria-describedby="errors.email ? 'email-error' : undefined"
                    @input="updateEmail"
                    @blur="landingStore.validateEmail"
                />
                <span v-if="errors.email" id="email-error" class="field__error">{{ errors.email }}</span>
            </div>

            <div class="field">
                <label for="phone">Telefone</label>
                <input
                    id="phone"
                    :value="form.phone"
                    type="tel"
                    inputmode="numeric"
                    autocomplete="tel"
                    maxlength="20"
                    placeholder="(11)99123-4567"
                    :aria-invalid="Boolean(errors.phone)"
                    :aria-describedby="errors.phone ? 'phone-error' : undefined"
                    @input="updatePhone"
                />
                <span v-if="errors.phone" id="phone-error" class="field__error">{{ errors.phone }}</span>
            </div>

            <div class="field">
                <label for="company">Empresa</label>
                <input id="company" v-model="form.company" type="text" placeholder="Facebook" @input="landingStore.resetSubmissionStatus" />
            </div>

            <div class="contact-form__honeypot" aria-hidden="true">
                <label for="website">Website</label>
                <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
            </div>
        </div>

        <button class="button contact-form__submit" type="submit" :disabled="submissionStatus === 'submitting'">
            {{ submissionStatus === 'submitting' ? 'Enviando…' : 'Enviar' }}
        </button>
        <p v-if="submissionStatus === 'success'" class="contact-form__success" role="status">Mensagem enviada com sucesso.</p>
        <p v-if="submissionStatus === 'error'" class="contact-form__error" role="alert">{{ submissionError }}</p>
    </form>
</template>

<style scoped>
.contact-form {
    width: min(100%, 570px);
    padding: 54px 52px 46px;
    border-radius: var(--radius-lg);
    background: var(--color-white);
    box-shadow: var(--shadow-card);
}

h2 {
    margin-bottom: 14px;
    color: var(--color-ink);
    font-size: 2.1rem;
}

p {
    color: var(--color-slate);
    font-size: 0.84rem;
    line-height: 1.55;
}

.contact-form__selection {
    margin-top: 12px;
    color: var(--color-plan);
    font-weight: 700;
}

.contact-form__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 30px;
    margin: 33px 0 30px;
}

.field {
    display: flex;
    flex-direction: column;
}

label {
    margin-bottom: 8px;
    color: var(--color-ink);
    font-size: 0.75rem;
    font-weight: 700;
}

input {
    width: 100%;
    min-height: 48px;
    padding: 0 18px;
    border: 1px solid transparent;
    border-radius: 999px;
    outline: none;
    background: var(--color-surface);
    color: var(--color-ink);
    font: inherit;
    font-size: 0.78rem;
    transition:
        border-color 160ms ease,
        box-shadow 160ms ease;
}

input::placeholder {
    color: #a7abba;
}

input:focus {
    border-color: var(--color-plan);
    box-shadow: 0 0 0 3px rgba(70, 85, 127, 0.12);
}

input[aria-invalid='true'] {
    border-color: #b6455a;
}

.field__error {
    margin: 6px 10px 0;
    color: #b6455a;
    font-size: 0.7rem;
}

.contact-form__submit {
    min-width: 105px;
    padding: 13px 25px;
    border-radius: 999px;
    background: var(--color-plan);
    color: var(--color-white);
}

.contact-form__submit:disabled {
    cursor: wait;
    opacity: 0.68;
    transform: none;
}

.contact-form__success {
    margin-top: 16px;
    color: #277651;
    font-weight: 700;
}

.contact-form__error {
    margin-top: 16px;
    color: #b6455a;
    font-weight: 700;
}

.contact-form__honeypot {
    position: absolute;
    left: -10000px;
    width: 1px;
    height: 1px;
    overflow: hidden;
}

@media (max-width: 640px) {
    .contact-form {
        padding: 38px 26px 34px;
    }

    h2 {
        font-size: 1.65rem;
    }

    .contact-form__grid {
        grid-template-columns: 1fr;
        gap: 18px;
        margin: 28px 0;
    }
}
</style>
