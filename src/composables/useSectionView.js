import { onBeforeUnmount, onMounted, ref } from 'vue';

import { trackAnalyticsEvent } from '@/services/analyticsService';

export const useSectionView = (sectionId) => {
    const sectionRef = ref(null);
    let observer;
    let tracked = false;

    onMounted(() => {
        if (!sectionRef.value || typeof IntersectionObserver === 'undefined') return;

        observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting || tracked) return;

                tracked = true;
                trackAnalyticsEvent('section_view', { section_id: sectionId });
                observer.disconnect();
            },
            { threshold: 0.25 }
        );
        observer.observe(sectionRef.value);
    });

    onBeforeUnmount(() => observer?.disconnect());

    return sectionRef;
};
