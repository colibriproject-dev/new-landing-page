import { describe, expect, it } from 'vitest';

import { isValidEmail, normalizeEmail } from './email';

describe('e-mail', () => {
    it('normaliza espaços e letras maiúsculas', () => {
        expect(normalizeEmail(' JOHN@EXAMPLE.COM ')).toBe('john@example.com');
    });

    it('aceita um endereço completo', () => {
        expect(isValidEmail('john@example.com')).toBe(true);
    });

    it('rejeita endereços incompletos', () => {
        expect(isValidEmail('john@dominio')).toBe(false);
        expect(isValidEmail('john.example.com')).toBe(false);
    });
});
