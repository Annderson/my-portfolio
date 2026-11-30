export interface Contact {
  id: string;
  label: string;
  url: string;
}

export interface Stack {
  whatWork: string;
  mayStack: string;
  technologiesAndTools: string;
}

export interface Profile {
  name: string;
  role: string;
  contacts: Contact[];
  stack: Stack;
}