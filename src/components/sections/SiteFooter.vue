<script setup>
import { Mail } from '@lucide/vue';

import BrandLogo from '@/components/ui/BrandLogo.vue';
import { trackAnalyticsEvent } from '@/services/analyticsService';

const trackContact = () => {
    trackAnalyticsEvent('contact_click', {
        channel: 'email',
        placement: 'footer'
    });
};
</script>

<template>
    <footer class="site-footer">
        <div class="container site-footer__inner">
            <BrandLogo :icon-size="64" />
            <div class="site-footer__contact">
                <strong>Contato</strong>
                <a href="mailto:colibriproject.br@gmail.com" @click="trackContact"><Mail aria-hidden="true" :size="18" /> colibriproject.br@gmail.com</a>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.site-footer {
    padding: 44px 0;
    background: var(--color-white);
}

.site-footer__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.site-footer__contact {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 13px;
    color: var(--color-slate-dark);
}

.site-footer__contact a {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 12px 20px;
    border-radius: 8px;
    background: var(--color-plan);
    color: var(--color-white);
    font-size: 0.82rem;
    overflow-wrap: anywhere;
}

@media (max-width: 640px) {
    .site-footer {
        padding: 42px 0 54px;
    }

    .site-footer__inner {
        flex-direction: column;
        gap: 24px;
    }
}
</style>
