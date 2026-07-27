import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);
const app = hasFirebaseConfig ? initializeApp(firebaseConfig) : null;

export const initializeFirebaseAnalytics = async ({ enabled = import.meta.env.PROD, firebaseApp = app, supportCheck = isSupported, analyticsFactory = getAnalytics } = {}) => {
    if (!enabled || !firebaseApp) {
        return null;
    }

    try {
        const supported = await supportCheck();
        return supported ? analyticsFactory(firebaseApp) : null;
    } catch {
        return null;
    }
};

export const analyticsReady = initializeFirebaseAnalytics();

export default app;
