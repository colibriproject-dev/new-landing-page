const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizeEmail = (value) =>
    String(value ?? '')
        .trim()
        .toLowerCase();

export const isValidEmail = (value) => {
    const email = normalizeEmail(value);

    return email.length > 0 && email.length <= 254 && EMAIL_PATTERN.test(email);
};
