<script setup>
import { ref } from 'vue';

import FeatureCard from '@/components/ui/FeatureCard.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { features } from '@/data/landing';
import { useLandingStore } from '@/stores/landing';

const landingStore = useLandingStore();
const track = ref(null);

const updateActiveCard = () => {
    const firstCard = track.value?.querySelector('.feature-slide');
    if (!firstCard) return;
    const gap = 18;
    landingStore.setFeatureIndex(Math.round(track.value.scrollLeft / (firstCard.clientWidth + gap)));
};

const goToCard = (index) => {
    landingStore.setFeatureIndex(index);
    const card = track.value?.children[index];
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
};
</script>

<template>
    <section id="caracteristicas" class="features">
        <div class="container">
            <SectionHeading title="Principais características" />
            <div ref="track" class="features__track" @scroll.passive="updateActiveCard">
                <div v-for="feature in features" :key="feature.title" v-reveal class="feature-slide reveal">
                    <FeatureCard v-bind="feature" />
                </div>
            </div>
            <div class="features__dots" aria-label="Navegação das características">
                <button
                    v-for="(_, index) in features"
                    :key="index"
                    type="button"
                    :class="{ active: landingStore.activeFeatureIndex === index }"
                    :aria-label="`Exibir característica ${index + 1}`"
                    :aria-current="landingStore.activeFeatureIndex === index ? 'true' : undefined"
                    @click="goToCard(index)"
                ></button>
            </div>
        </div>
    </section>
</template>

<style scoped>
.features {
    padding: 94px 0 105px;
    background: var(--color-surface);
}

.features__track {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
}

.features__dots {
    display: none;
}

@media (max-width: 760px) {
    .features {
        padding: 58px 0 64px;
        overflow: hidden;
    }

    .features .container {
        padding-right: 0;
    }

    .features__track {
        display: flex;
        gap: 18px;
        overflow-x: auto;
        padding: 0 42px 10px 0;
        scroll-padding: 0 42px 0 0;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
    }

    .features__track::-webkit-scrollbar {
        display: none;
    }

    .feature-slide {
        min-width: calc(100vw - 104px);
        scroll-snap-align: center;
    }

    .features__dots {
        display: flex;
        justify-content: center;
        gap: 7px;
        margin-top: 22px;
        padding-right: 24px;
    }

    .features__dots button {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #c7c9cf;
    }

    .features__dots button.active {
        background: var(--color-plan);
    }
}
</style>
