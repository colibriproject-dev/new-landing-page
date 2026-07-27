<script setup>
import ContactForm from '@/components/ui/ContactForm.vue';
import { useSectionView } from '@/composables/useSectionView';

const sectionRef = useSectionView('contact');
</script>

<template>
    <section id="contato" ref="sectionRef" class="contact">
        <div class="container contact__inner">
            <ContactForm v-reveal class="reveal" />
        </div>
    </section>
</template>

<style scoped>
.contact {
    min-height: 720px;
    padding: 92px 0;
    background:
        linear-gradient(90deg, rgba(246, 247, 251, 0.2), rgba(246, 247, 251, 0.08)),
        url('@/assets/images/contact-keyboard.jpg') center / cover no-repeat;
}

.contact__inner {
    display: flex;
    align-items: center;
}

@media (max-width: 760px) {
    .contact {
        min-height: 960px;
        padding: 44px 0 430px;
        background-position: 64% bottom;
        background-size: auto 620px;
        background-color: var(--color-surface);
        background-repeat: no-repeat;
    }

    .contact__inner {
        justify-content: center;
    }
}
</style>
