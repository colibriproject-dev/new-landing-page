<script setup>
defineProps({
    number: {
        type: String,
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
    <article class="reason-item">
        <span class="reason-item__number">{{ number }}</span>
        <div>
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
        </div>
    </article>
</template>

<style scoped>
.reason-item {
    display: grid;
    grid-template-columns: 48px 1fr;
    gap: 20px;
}

.reason-item__number {
    display: grid;
    width: 48px;
    height: 48px;
    place-items: center;
    border-radius: 7px;
    background: var(--color-plan);
    color: var(--color-white);
    font-size: 1rem;
    font-weight: 700;
}

h3 {
    margin: 1px 0 9px;
    color: var(--color-slate-dark);
    font-size: 1.12rem;
}

p {
    color: var(--color-slate);
    font-size: 0.9rem;
    line-height: 1.55;
}

@media (max-width: 640px) {
    .reason-item {
        grid-template-columns: 38px 1fr;
        gap: 14px;
    }

    .reason-item__number {
        width: 38px;
        height: 38px;
        font-size: 0.84rem;
    }

    h3 {
        font-size: 0.98rem;
    }

    p {
        font-size: 0.8rem;
    }
}
</style>
