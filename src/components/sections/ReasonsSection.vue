<script setup>
import ReasonItem from '@/components/ui/ReasonItem.vue';
import SectionHeading from '@/components/ui/SectionHeading.vue';
import { reasons } from '@/data/landing';
</script>

<template>
    <section class="reasons">
        <div class="container container--narrow">
            <SectionHeading title="5 motivos para escolher o SDK em Golang" />
            <div class="reasons__list">
                <ReasonItem v-for="reason in reasons" :key="reason.number" v-reveal class="reveal" v-bind="reason" />
            </div>
        </div>
    </section>
</template>

<style scoped>
.reasons {
    padding: 94px 0 108px;
    background: var(--color-white);
}

.reasons__list {
    display: grid;
    gap: 38px;
}

@media (max-width: 640px) {
    .reasons {
        padding: 60px 0 68px;
    }

    .reasons__list {
        gap: 28px;
    }
}
</style>
