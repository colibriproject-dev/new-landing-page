<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { purposeItems } from '@/data/landing';
</script>

<template>
    <section class="purpose">
        <div class="container">
            <SectionHeading title="Qual o nosso propósito?" />
            <div class="purpose__grid">
                <img
                    v-reveal
                    class="purpose__image reveal"
                    src="@/assets/images/purpose-developer.jpg"
                    alt="Desenvolvedor trabalhando em uma estação com monitores"
                    width="1536"
                    height="1152"
                />
                <div class="purpose__list">
                    <article v-for="item in purposeItems" :key="item.title" v-reveal class="purpose__item reveal">
                        <component :is="item.icon" aria-hidden="true" :size="31" :stroke-width="1.6" />
                        <div>
                            <h3>{{ item.title }}</h3>
                            <p>{{ item.description }}</p>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.purpose {
    padding: 95px 0 112px;
    background: var(--color-white);
}

.purpose__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 95px;
}

.purpose__image {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius-sm);
    object-fit: cover;
}

.purpose__list {
    display: grid;
    gap: 38px;
}

.purpose__item {
    display: grid;
    grid-template-columns: 34px 1fr;
    gap: 20px;
}

.purpose__item svg {
    color: var(--color-ink);
}

h3 {
    margin: 1px 0 8px;
    color: var(--color-slate-dark);
    font-size: 1.08rem;
}

p {
    color: var(--color-slate);
    font-size: 0.84rem;
    line-height: 1.55;
}

@media (max-width: 760px) {
    .purpose {
        padding: 60px 0 68px;
    }

    .purpose__grid {
        grid-template-columns: 1fr;
        gap: 35px;
    }

    .purpose__list {
        gap: 28px;
    }
}
</style>
