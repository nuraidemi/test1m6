import { create } from 'zustand';

export const useContactsStore = create((set) => ({
  contacts: [],
  addContact: (contact) =>
    set((state) => ({ contacts: [contact, ...state.contacts] })),
  removeContact: (id) =>
    set((state) => ({ contacts: state.contacts.filter(c => c.id !== id) }))
}));
