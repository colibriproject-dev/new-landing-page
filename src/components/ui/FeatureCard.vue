<script setup>
defineProps({
    icon: {
        type: [Object, Function],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});
</script>

<template>
    <article class="feature-card">
        <component :is="icon" class="feature-card__icon" aria-hidden="true" :size="42" :stroke-width="1.15" />
        <h3>{{ title }}</h3>
        <p>{{ description }}</p>
    </article>
</template>

<style scoped>
.feature-card {
    display: flex;
    min-height: 250px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 36px 28px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-white);
    text-align: center;
    transition:
        transform 180ms ease,
        box-shadow 180ms ease;
}

.feature-card:hover {
    box-shadow: var(--shadow-card);
    transform: translateY(-4px);
}

.feature-card__icon {
    margin-bottom: 25px;
    color: var(--color-navy);
}

h3 {
    margin-bottom: 13px;
    color: var(--color-slate-dark);
    font-size: 1.22rem;
}

p {
    max-width: 270px;
    color: var(--color-slate);
    font-size: 0.84rem;
    line-height: 1.55;
}
</style>
