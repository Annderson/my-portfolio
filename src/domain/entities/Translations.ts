export interface ContactsHome {
  github: string;
  linkedin: string;
  email: string;
}

export interface Home {
  role: string;
  contacts: ContactsHome;
}

export interface About {
  title: string;
  bio: string[];
}

export interface Common {
  switchLabel: string;
}

export interface Translations {
  common: Common;
  home: Home;
  about: About;
}
