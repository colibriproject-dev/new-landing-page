<script setup>
defineProps({
    title: {
        type: String,
        required: true
    },
    eyebrow: {
        type: String,
        default: ''
    },
    description: {
        type: String,
        default: ''
    }
});
</script>

<template>
    <header class="section-heading">
        <p v-if="eyebrow" class="section-heading__eyebrow">{{ eyebrow }}</p>
        <h2>{{ title }}</h2>
        <span class="section-heading__line" aria-hidden="true"></span>
        <p v-if="description" class="section-heading__description">{{ description }}</p>
    </header>
</template>

<style scoped>
.section-heading {
    max-width: 820px;
    margin: 0 auto 56px;
    text-align: center;
}

.section-heading__eyebrow {
    margin-bottom: 7px;
    color: var(--color-slate);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
}

h2 {
    color: var(--color-ink);
    font-size: clamp(1.75rem, 3vw, 2.35rem);
    line-height: 1.15;
}

.section-heading__line {
    display: block;
    width: 150px;
    height: 6px;
    margin: 15px auto 0;
    background: var(--color-plum);
}

.section-heading__description {
    max-width: 760px;
    margin: 42px auto 0;
    color: var(--color-slate);
    font-size: 1rem;
    line-height: 1.55;
}

@media (max-width: 640px) {
    .section-heading {
        margin-bottom: 32px;
    }

    .section-heading__line {
        width: 120px;
        height: 5px;
    }

    .section-heading__description {
        margin-top: 28px;
        font-size: 0.9rem;
    }
}
</style>
