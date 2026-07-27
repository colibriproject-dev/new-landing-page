import { describe, expect, it, vi } from 'vitest';

import { createAnalyticsTracker } from './analyticsService';

describe('createAnalyticsTracker', () => {
    it('registra o evento e seus parâmetros', async () => {
        const analytics = { app: 'colibri' };
        const logEventFn = vi.fn();
        const trackEvent = createAnalyticsTracker({ analyticsPromise: Promise.resolve(analytics), logEventFn });

        await expect(trackEvent('generate_lead', { placement: 'contact' })).resolves.toBe(true);
        expect(logEventFn).toHaveBeenCalledWith(analytics, 'generate_lead', { placement: 'contact' });
    });

    it('é no-op quando Analytics está desativado', async () => {
        const logEventFn = vi.fn();
        const trackEvent = createAnalyticsTracker({ analyticsPromise: Promise.resolve(null), logEventFn });

        await expect(trackEvent('generate_lead')).resolves.toBe(false);
        expect(logEventFn).not.toHaveBeenCalled();
    });

    it('trata falhas assíncronas sem rejeitar o clique', async () => {
        const trackEvent = createAnalyticsTracker({ analyticsPromise: Promise.reject(new Error('firebase unavailable')) });

        await expect(trackEvent('generate_lead')).resolves.toBe(false);
    });
});
