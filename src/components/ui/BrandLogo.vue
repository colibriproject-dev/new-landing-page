<script setup>
import brandIcon from '@/assets/images/android-chrome-192x192.png';

defineProps({
    inverse: {
        type: Boolean,
        default: false
    },
    iconSize: {
        type: Number,
        default: 36
    }
});
</script>

<template>
    <a class="brand" :class="{ 'brand--inverse': inverse }" :style="{ '--brand-icon-size': `${iconSize}px` }" href="#top" aria-label="Projeto Colibri, voltar ao início">
        <img class="brand__icon" :src="brandIcon" alt="" :width="iconSize" :height="iconSize" />
        <span>Projeto Colibri</span>
    </a>
</template>

<style scoped>
.brand {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    color: var(--color-navy);
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.01em;
}

.brand--inverse {
    color: var(--color-white);
}

.brand__icon {
    width: var(--brand-icon-size);
    height: var(--brand-icon-size);
    flex: 0 0 var(--brand-icon-size);
    object-fit: contain;
}
</style>
