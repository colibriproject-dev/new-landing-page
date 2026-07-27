<script setup>
import PricingCard from '@/components/ui/PricingCard.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { useSectionView } from '@/composables/useSectionView';
import { plans } from '@/data/landing';
import { trackAnalyticsEvent } from '@/services/analyticsService';
import { useLandingStore } from '@/stores/landing';

const landingStore = useLandingStore();
const sectionRef = useSectionView('pricing');

const selectPlan = (planId) => {
    const planIndex = plans.findIndex((plan) => plan.id === planId);
    const plan = plans[planIndex];

    if (!plan) return;

    trackAnalyticsEvent('select_item', {
        item_list_id: 'pricing',
        item_list_name: 'Planos',
        items: [
            {
                item_id: plan.id,
                item_name: plan.name,
                index: planIndex
            }
        ]
    });
    landingStore.selectPlan(planId);
};
</script>

<template>
    <section id="planos" ref="sectionRef" class="pricing">
        <div class="container">
            <SectionHeading
                eyebrow="Planos e preços"
                title="Junte-se a comunidade"
                description="Não perca tempo e comece a explorar o SDK em Golang do Projeto Colibri hoje mesmo. Transforme a forma como você desenvolve e prepare-se para uma jornada de sucesso e realizações incríveis no mundo da programação!"
            />
            <div class="pricing__grid">
                <PricingCard v-for="plan in plans" :key="plan.id" v-reveal class="reveal" :plan="plan" @select="selectPlan" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.pricing {
    padding: 95px 0 110px;
    background: var(--color-surface);
}

.pricing__grid {
    display: grid;
    grid-template-columns: 0.72fr 1.28fr;
    align-items: stretch;
    gap: 30px;
}

@media (max-width: 800px) {
    .pricing {
        padding: 60px 0 70px;
    }

    .pricing__grid {
        grid-template-columns: 1fr;
        gap: 22px;
    }
}
</style>
