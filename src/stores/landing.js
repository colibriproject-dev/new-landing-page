import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';

import { isValidEmail } from '@/utils/email';
import { isValidBrazilianPhone } from '@/utils/phone';

const emptyForm = () => ({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: ''
});

export const useLandingStore = defineStore('landing', () => {
    const activeFeatureIndex = ref(0);
    const selectedPlan = ref(null);
    const form = reactive(emptyForm());
    const errors = reactive({});
    const submissionStatus = ref('idle');
    const submissionError = ref('');

    const setFeatureIndex = (index) => {
        activeFeatureIndex.value = Math.max(0, Math.min(index, 5));
    };

    const selectPlan = (planId = null) => {
        selectedPlan.value = planId;
        document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const validateEmail = () => {
        delete errors.email;

        if (!form.email.trim()) {
            errors.email = 'Informe seu e-mail.';
        } else if (!isValidEmail(form.email)) {
            errors.email = 'Informe um e-mail válido.';
        }

        return !errors.email;
    };

    const validate = () => {
        Object.keys(errors).forEach((key) => delete errors[key]);

        if (!form.name.trim()) errors.name = 'Informe seu nome.';
        validateEmail();
        const phoneDigits = form.phone.replace(/\D/g, '');
        if (!phoneDigits) {
            errors.phone = 'Informe seu telefone.';
        } else if (!isValidBrazilianPhone(form.phone)) {
            errors.phone = 'Informe um telefone válido.';
        }

        submissionStatus.value = Object.keys(errors).length ? 'invalid' : 'idle';
        return Object.keys(errors).length === 0;
    };

    const submitForm = async () => {
        if (!validate()) return false;

        submissionStatus.value = 'submitting';
        submissionError.value = '';

        try {
            const { saveContact } = await import('@/services/contactService');
            await saveContact({
                ...form,
                selectedPlan: selectedPlan.value || 'none'
            });
            Object.assign(form, emptyForm());
            selectedPlan.value = null;
            submissionStatus.value = 'success';
            return true;
        } catch {
            submissionStatus.value = 'error';
            submissionError.value = 'Não foi possível enviar sua mensagem agora. Tente novamente em alguns instantes.';
            return false;
        }
    };

    const resetSubmissionStatus = () => {
        if (submissionStatus.value !== 'idle' && submissionStatus.value !== 'submitting') {
            submissionStatus.value = 'idle';
            submissionError.value = '';
        }
    };

    return {
        activeFeatureIndex,
        selectedPlan,
        form,
        errors,
        submissionStatus,
        submissionError,
        setFeatureIndex,
        selectPlan,
        validateEmail,
        validate,
        submitForm,
        resetSubmissionStatus
    };
});
