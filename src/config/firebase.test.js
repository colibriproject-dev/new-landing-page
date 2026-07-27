import { describe, expect, it, vi } from 'vitest';

import { initializeFirebaseAnalytics } from './firebase';

describe('initializeFirebaseAnalytics', () => {
    const firebaseApp = { name: 'colibri' };

    it('não inicializa fora de produção', async () => {
        const supportCheck = vi.fn();

        await expect(initializeFirebaseAnalytics({ enabled: false, firebaseApp, supportCheck })).resolves.toBeNull();
        expect(supportCheck).not.toHaveBeenCalled();
    });

    it('não inicializa quando o navegador não suporta Analytics', async () => {
        const analyticsFactory = vi.fn();

        await expect(initializeFirebaseAnalytics({ enabled: true, firebaseApp, supportCheck: vi.fn().mockResolvedValue(false), analyticsFactory })).resolves.toBeNull();
        expect(analyticsFactory).not.toHaveBeenCalled();
    });

    it('retorna a instância quando produção e navegador são compatíveis', async () => {
        const analytics = { app: firebaseApp };
        const analyticsFactory = vi.fn().mockReturnValue(analytics);

        await expect(initializeFirebaseAnalytics({ enabled: true, firebaseApp, supportCheck: vi.fn().mockResolvedValue(true), analyticsFactory })).resolves.toBe(analytics);
        expect(analyticsFactory).toHaveBeenCalledWith(firebaseApp);
    });

    it('trata falhas do SDK sem quebrar a aplicação', async () => {
        await expect(initializeFirebaseAnalytics({ enabled: true, firebaseApp, supportCheck: vi.fn().mockRejectedValue(new Error('unsupported')) })).resolves.toBeNull();
    });
});
