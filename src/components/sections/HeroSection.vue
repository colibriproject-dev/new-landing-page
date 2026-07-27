<script setup>
import { BookOpen, GitFork } from '@lucide/vue';

import { trackAnalyticsEvent } from '@/services/analyticsService';

const goToPricing = () => {
    trackAnalyticsEvent('select_content', {
        content_type: 'cta',
        item_id: 'pricing',
        placement: 'hero'
    });
    document.querySelector('#planos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const trackExternalResource = (resource) => {
    trackAnalyticsEvent('select_content', {
        content_type: 'developer_resource',
        item_id: resource,
        placement: 'hero'
    });
};
</script>

<template>
    <section class="hero" aria-labelledby="hero-title">
        <div class="container hero__grid">
            <div class="hero__content">
                <h1 id="hero-title">Projeto Colibri</h1>
                <p>Descubra o poder de um SDK em Golang: A ferramenta que vai revolucionar a sua produtividade como desenvolvedor!</p>
                <div class="hero__actions">
                    <button class="button hero__button" type="button" @click="goToPricing">Planos e preços</button>
                    <a
                        class="button hero__button hero__button--secondary"
                        href="https://docs.colibriproject.dev.br/"
                        target="_blank"
                        rel="noopener noreferrer"
                        @click="trackExternalResource('documentation')"
                    >
                        <BookOpen aria-hidden="true" :size="17" />
                        Documentação
                    </a>
                    <a
                        class="button hero__button hero__button--secondary"
                        href="https://github.com/colibriproject-dev/colibri-sdk-go"
                        target="_blank"
                        rel="noopener noreferrer"
                        @click="trackExternalResource('sdk_repository')"
                    >
                        <GitFork aria-hidden="true" :size="17" />
                        GitHub
                    </a>
                    <a
                        class="button hero__button hero__button--secondary"
                        href="https://github.com/colibriproject-dev/colibri-sdk-go-examples"
                        target="_blank"
                        rel="noopener noreferrer"
                        @click="trackExternalResource('examples_repository')"
                    >
                        <GitFork aria-hidden="true" :size="17" />
                        Exemplos
                    </a>
                </div>
            </div>
            <img class="hero__image" src="@/assets/images/hero-technology.jpg" alt="Computador com recursos de desenvolvimento, nuvem e código" width="1536" height="1152" />
        </div>
    </section>
</template>

<style scoped>
.hero {
    min-height: 680px;
    padding: 170px 0 180px;
    clip-path: polygon(0 0, 100% 0, 100% 78%, 0 100%);
    background: var(--color-hero);
    color: var(--color-white);
}

.hero__grid {
    display: grid;
    grid-template-columns: 0.86fr 1.14fr;
    align-items: center;
    gap: 60px;
}

.hero__content {
    max-width: 500px;
    min-width: 0;
    position: relative;
    z-index: 1;
}

h1 {
    margin-bottom: 24px;
    font-size: clamp(2.15rem, 4vw, 3.25rem);
    line-height: 1.05;
}

p {
    max-width: 490px;
    color: rgba(255, 255, 255, 0.88);
    font-size: 1.08rem;
    line-height: 1.5;
}

.hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 35px;
}

.hero__button {
    min-width: 140px;
    padding: 14px 27px;
    border-radius: 999px;
    background: var(--color-white);
    color: var(--color-ink);
    gap: 8px;
    white-space: nowrap;
}

.hero__button--secondary {
    border: 1px solid rgba(255, 255, 255, 0.72);
    background: rgba(255, 255, 255, 0.08);
    color: var(--color-white);
    backdrop-filter: blur(8px);
}

.hero__image {
    width: 100%;
    height: auto;
    max-width: 640px;
    aspect-ratio: 4 / 3;
    justify-self: end;
    object-fit: contain;
}

@media (max-width: 800px) {
    .hero {
        min-height: 470px;
        padding: 105px 0 100px;
        clip-path: polygon(0 0, 100% 0, 100% 88%, 0 100%);
    }

    .hero__grid {
        grid-template-columns: 1fr 0.9fr;
        gap: 10px;
    }

    h1 {
        margin-bottom: 14px;
        font-size: clamp(1.5rem, 6vw, 2.2rem);
    }

    p {
        max-width: 100%;
        font-size: 0.8rem;
    }

    .hero__button {
        min-width: 118px;
        padding: 10px 18px;
        font-size: 0.75rem;
    }

    .hero__actions {
        gap: 8px;
        margin-top: 18px;
    }
}

@media (max-width: 440px) {
    .hero {
        min-height: 470px;
        padding-bottom: 86px;
    }

    .hero__grid {
        grid-template-columns: 1.15fr 0.85fr;
    }

    p {
        font-size: 0.68rem;
        line-height: 1.55;
    }

    .hero__button {
        min-width: 126px;
        justify-content: flex-start;
        padding-inline: 16px;
    }

    .hero__image {
        width: 112%;
        max-width: none;
        transform: translateX(-2%);
    }
}
</style>
