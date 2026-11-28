export interface Contact {
  id: string;
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  role: string;
  contacts: Contact[];
}