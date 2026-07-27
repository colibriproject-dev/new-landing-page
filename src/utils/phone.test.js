import { describe, expect, it } from 'vitest';

import { formatBrazilianPhone, isValidBrazilianPhone } from './phone';

describe('telefone brasileiro', () => {
    it('formata celular colado com espaço sem perder dígitos', () => {
        expect(formatBrazilianPhone('(71) 99900-2050')).toBe('(71)99900-2050');
    });

    it('formata telefone fixo com quatro dígitos no prefixo', () => {
        expect(formatBrazilianPhone('7133002050')).toBe('(71)3300-2050');
    });

    it('aceita números completos e rejeita celular incompleto', () => {
        expect(isValidBrazilianPhone('(71)99900-2050')).toBe(true);
        expect(isValidBrazilianPhone('(71)3300-2050')).toBe(true);
        expect(isValidBrazilianPhone('(71)99900-205')).toBe(false);
    });
});
