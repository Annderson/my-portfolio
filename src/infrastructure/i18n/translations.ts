import type { Language } from '@/application/useCases/GetProfile';
import type { Translations } from '@/domain/entities/Translations';

export const translations: Record<Language, Translations> = {
  pt: {
    common: { switchLabel: 'EN' },
    home: {
      role: 'Desenvolvedor Full Stack',
      contacts: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' },
    },
    about: {
      title: 'Sobre mim',
      bio: 'Texto de apresentação em português.',
    },
  },
  en: {
    common: { switchLabel: 'PT' },
    home: {
      role: 'Full Stack Developer',
      contacts: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' },
    },
    about: {
      title: 'About me',
      bio: 'Presentation text in English.',
    },
  },
};
