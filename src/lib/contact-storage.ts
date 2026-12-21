const STORAGE_KEY = 'lekkage-contact';

export type StoredContact = {
  naam?: string;
  telefoon?: string;
  email?: string;
  plaats?: string;
  postcode?: string;
};

export function readStoredContact(): StoredContact {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as StoredContact;
  } catch {
    return {};
  }
}

export function writeStoredContact(contact: StoredContact) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readStoredContact(), ...contact }));
}
