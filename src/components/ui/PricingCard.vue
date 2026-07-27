<script setup>
import { checkIcon } from '@/data/landing';

defineProps({
    plan: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['select']);
</script>

<template>
    <article class="pricing-card" :class="`pricing-card--${plan.variant}`">
        <span class="pricing-card__badge">{{ plan.badge }}</span>
        <h3>{{ plan.name }}</h3>
        <p class="pricing-card__description">{{ plan.description }}</p>
        <span class="pricing-card__ellipsis"></span>

        <ul>
            <li v-for="feature in plan.features" :key="feature">
                <component :is="checkIcon" aria-hidden="true" :size="19" fill="currentColor" />
                <span>{{ feature }}</span>
            </li>
        </ul>

        <button class="button button--plan" type="button" @click="emit('select', plan.id)">Assinar</button>
    </article>
</template>

<style scoped>
.pricing-card {
    position: relative;
    display: flex;
    min-height: 100%;
    flex-direction: column;
    padding: 52px 44px 40px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
}

.pricing-card--light {
    background: var(--color-white);
    color: var(--color-slate-dark);
}

.pricing-card--dark {
    border-color: var(--color-plan);
    background: var(--color-plan);
    color: var(--color-white);
}

.pricing-card__badge {
    position: absolute;
    top: 24px;
    right: 26px;
    padding: 10px 17px;
    border-radius: 999px;
    background: var(--color-white);
    color: var(--color-ink);
    font-size: 0.72rem;
}

h3 {
    margin: 50px 0 8px;
    font-size: 1.75rem;
}

.pricing-card__description {
    min-height: 23px;
    font-size: 0.86rem;
}

.pricing-card__ellipsis {
    margin: 8px 0 28px;
}

ul {
    display: grid;
    flex: 1;
    align-content: start;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: max-content;
    gap: 17px 38px;
    margin-bottom: 32px;
    list-style: none;
}

.pricing-card--light ul {
    grid-template-columns: 1fr;
}

li {
    display: flex;
    align-items: flex-start;
    gap: 11px;
    font-size: 0.78rem;
    line-height: 1.35;
}

li svg {
    flex: 0 0 auto;
}

.button--plan {
    align-self: flex-start;
    min-width: 115px;
    padding: 13px 24px;
    border-radius: 999px;
    background: var(--color-plan);
    color: var(--color-white);
}

.pricing-card--dark .button--plan {
    background: var(--color-white);
    color: var(--color-plan);
}

@media (max-width: 760px) {
    .pricing-card {
        padding: 40px 24px 28px;
    }

    h3 {
        font-size: 1.4rem;
    }

    ul {
        grid-template-columns: 1fr;
        gap: 14px;
    }
}
</style>
