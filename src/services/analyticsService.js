import { logEvent } from 'firebase/analytics';

import { analyticsReady } from '@/config/firebase';

export const createAnalyticsTracker = ({ analyticsPromise = analyticsReady, logEventFn = logEvent } = {}) => {
    return async (name, parameters = {}) => {
        try {
            const analytics = await analyticsPromise;

            if (!analytics) {
                return false;
            }

            logEventFn(analytics, name, parameters);
            return true;
        } catch {
            return false;
        }
    };
};

export const trackAnalyticsEvent = createAnalyticsTracker();
