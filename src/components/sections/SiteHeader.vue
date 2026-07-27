<script setup>
import BrandLogo from '@/components/ui/BrandLogo.vue';
</script>

<template>
    <header id="top" class="site-header">
        <div class="container">
            <BrandLogo inverse :icon-size="64" />
        </div>
    </header>
</template>

<style scoped>
.site-header {
    position: absolute;
    z-index: 10;
    top: 0;
    right: 0;
    left: 0;
    padding: 34px 0;
}

@media (max-width: 640px) {
    .site-header {
        padding: 24px 0;
    }
}
</style>
