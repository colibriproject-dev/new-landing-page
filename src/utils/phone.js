const getDigits = (value) => String(value ?? '').replace(/\D/g, '');

export const formatBrazilianPhone = (value) => {
    const digits = getDigits(value).slice(0, 11);

    if (digits.length <= 2) return digits ? `(${digits}` : '';

    const areaCode = digits.slice(0, 2);
    const number = digits.slice(2);
    const prefixLength = digits.length === 11 ? 5 : 4;

    if (number.length <= prefixLength) return `(${areaCode})${number}`;

    return `(${areaCode})${number.slice(0, prefixLength)}-${number.slice(prefixLength)}`;
};

export const isValidBrazilianPhone = (value) => {
    const digits = getDigits(value);

    return digits.length === 11 || (digits.length === 10 && digits[2] !== '9');
};
