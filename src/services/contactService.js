import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

import firebaseFirestore from '@/config/firestore';
import { isValidEmail, normalizeEmail } from '@/utils/email';
import { formatBrazilianPhone, isValidBrazilianPhone } from '@/utils/phone';

const normalizeText = (value, maxLength) =>
    String(value ?? '')
        .trim()
        .slice(0, maxLength);

export const createContactSaver = ({ firestore = firebaseFirestore, addDocument = addDoc, collectionFactory = collection, timestampFactory = serverTimestamp } = {}) => {
    return async (contact) => {
        if (!firestore) {
            throw new Error('Firebase não está configurado.');
        }

        if (contact.website) {
            return { success: true, ignored: true };
        }

        const selectedPlan = normalizeText(contact.selectedPlan, 30) || 'none';
        const email = normalizeEmail(contact.email);
        if (!isValidEmail(email)) {
            throw new Error('E-mail inválido.');
        }
        if (!isValidBrazilianPhone(contact.phone)) {
            throw new Error('Telefone inválido.');
        }

        const payload = {
            name: normalizeText(contact.name, 100),
            email,
            phone: formatBrazilianPhone(contact.phone),
            company: normalizeText(contact.company, 120),
            selectedPlan,
            source: 'landing-page',
            createdAt: timestampFactory()
        };
        const reference = await addDocument(collectionFactory(firestore, 'contacts'), payload);

        return { success: true, id: reference.id };
    };
};

export const saveContact = createContactSaver();
