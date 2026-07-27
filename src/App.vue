<script setup>
import ContactSection from '@/components/sections/ContactSection.vue';
import FeaturesSection from '@/components/sections/FeaturesSection.vue';
import HeroSection from '@/components/sections/HeroSection.vue';
import IntroSection from '@/components/sections/IntroSection.vue';
import PricingSection from '@/components/sections/PricingSection.vue';
import PurposeSection from '@/components/sections/PurposeSection.vue';
import ReasonsSection from '@/components/sections/ReasonsSection.vue';
import SiteFooter from '@/components/sections/SiteFooter.vue';
import SiteHeader from '@/components/sections/SiteHeader.vue';
</script>

<template>
    <SiteHeader />
    <main>
        <HeroSection />
        <IntroSection />
        <FeaturesSection />
        <ReasonsSection />
        <PricingSection />
        <PurposeSection />
        <ContactSection />
    </main>
    <SiteFooter />
</template>
