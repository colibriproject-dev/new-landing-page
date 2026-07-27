import { describe, expect, it, vi } from 'vitest';

import { createContactSaver } from './contactService';

describe('createContactSaver', () => {
    it('salva os dados normalizados na coleção contacts', async () => {
        const firestore = { app: 'colibri' };
        const contactsCollection = { path: 'contacts' };
        const timestamp = { serverTimestamp: true };
        const addDocument = vi.fn().mockResolvedValue({ id: 'contact-id' });
        const collectionFactory = vi.fn().mockReturnValue(contactsCollection);
        const timestampFactory = vi.fn().mockReturnValue(timestamp);
        const save = createContactSaver({ firestore, addDocument, collectionFactory, timestampFactory });

        await expect(
            save({
                name: '  John Carter  ',
                email: ' JOHN@EXAMPLE.COM ',
                phone: '(71) 99900-2050',
                company: '',
                selectedPlan: 'free'
            })
        ).resolves.toEqual({ success: true, id: 'contact-id' });
        expect(collectionFactory).toHaveBeenCalledWith(firestore, 'contacts');
        expect(addDocument).toHaveBeenCalledWith(contactsCollection, {
            name: 'John Carter',
            email: 'john@example.com',
            phone: '(71)99900-2050',
            company: '',
            selectedPlan: 'free',
            source: 'landing-page',
            createdAt: timestamp
        });
    });

    it('falha de forma clara quando o Firebase não está configurado', async () => {
        const save = createContactSaver({ firestore: null });

        await expect(save({})).rejects.toThrow('Firebase não está configurado.');
    });

    it('salva none quando nenhum plano foi selecionado', async () => {
        const addDocument = vi.fn().mockResolvedValue({ id: 'contact-id' });
        const save = createContactSaver({
            firestore: {},
            addDocument,
            collectionFactory: vi.fn().mockReturnValue({ path: 'contacts' }),
            timestampFactory: vi.fn().mockReturnValue({})
        });

        await save({
            name: 'John Carter',
            email: 'john@example.com',
            phone: '(71)99900-2050'
        });

        expect(addDocument.mock.calls[0][1].selectedPlan).toBe('none');
    });

    it('recusa um número móvel incompleto antes de acessar o Firestore', async () => {
        const addDocument = vi.fn();
        const save = createContactSaver({
            firestore: {},
            addDocument,
            collectionFactory: vi.fn(),
            timestampFactory: vi.fn()
        });

        await expect(
            save({
                name: 'John Carter',
                email: 'john@example.com',
                phone: '(71)99900-205'
            })
        ).rejects.toThrow('Telefone inválido.');
        expect(addDocument).not.toHaveBeenCalled();
    });

    it('recusa um e-mail inválido antes de acessar o Firestore', async () => {
        const addDocument = vi.fn();
        const save = createContactSaver({
            firestore: {},
            addDocument,
            collectionFactory: vi.fn(),
            timestampFactory: vi.fn()
        });

        await expect(
            save({
                name: 'John Carter',
                email: 'email-invalido',
                phone: '(71)99900-2050'
            })
        ).rejects.toThrow('E-mail inválido.');
        expect(addDocument).not.toHaveBeenCalled();
    });

    it('ignora silenciosamente o honeypot preenchido', async () => {
        const addDocument = vi.fn();
        const save = createContactSaver({
            firestore: {},
            addDocument,
            collectionFactory: vi.fn(),
            timestampFactory: vi.fn()
        });

        await expect(save({ website: 'https://spam.example' })).resolves.toEqual({
            success: true,
            ignored: true
        });
        expect(addDocument).not.toHaveBeenCalled();
    });
});
