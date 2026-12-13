import type { NavId } from '@/domain/entities/Nav';

export const localeNav = {
  pt: {
    home: 'Início',
    contact: 'Contato',
    about: 'Sobre',
    experiences: 'Experiências',
  },
  en: {
    home: 'Home',
    contact: 'Contact',
    about: 'About',
    experiences: 'Experiences',
  },
} satisfies Record<string, Record<NavId, string>>;
