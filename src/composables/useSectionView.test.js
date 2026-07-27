import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useSectionView } from './useSectionView';

const trackAnalyticsEventMock = vi.hoisted(() => vi.fn());

vi.mock('@/services/analyticsService', () => ({
    trackAnalyticsEvent: trackAnalyticsEventMock
}));

const TestSection = defineComponent({
    setup() {
        return {
            sectionRef: useSectionView('pricing')
        };
    },
    template: '<section ref="sectionRef">Planos</section>'
});

describe('useSectionView', () => {
    let intersectionCallback;
    let observer;

    beforeEach(() => {
        vi.clearAllMocks();
        intersectionCallback = undefined;
        observer = {
            observe: vi.fn(),
            disconnect: vi.fn()
        };
        window.IntersectionObserver = vi.fn((callback) => {
            intersectionCallback = callback;
            return observer;
        });
    });

    afterEach(() => {
        delete window.IntersectionObserver;
    });

    it('registra a primeira visualização e desconecta o observador', () => {
        const wrapper = mount(TestSection);

        expect(observer.observe).toHaveBeenCalledWith(wrapper.element);

        intersectionCallback([{ isIntersecting: true }]);
        intersectionCallback([{ isIntersecting: true }]);

        expect(trackAnalyticsEventMock).toHaveBeenCalledOnce();
        expect(trackAnalyticsEventMock).toHaveBeenCalledWith('section_view', {
            section_id: 'pricing'
        });
        expect(observer.disconnect).toHaveBeenCalled();
        wrapper.unmount();
    });

    it('não registra enquanto a seção está fora da área visível', () => {
        const wrapper = mount(TestSection);

        intersectionCallback([{ isIntersecting: false }]);

        expect(trackAnalyticsEventMock).not.toHaveBeenCalled();
        wrapper.unmount();
    });
});
