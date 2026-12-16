import type { ContactPage } from '@/domain/entities/Translations';

export const localeContact = {
  pt: {
    title: 'Vamos conversar?',
    subtitle: 'Entre em contato por um dos canais abaixo.',
    email: 'E-mail',
    whatsapp: 'Celular/WhatsApp',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    portfolio: 'Portfólio',
  },
  en: {
    title: 'Let\'s talk?',
    subtitle: 'Get in touch through one of the channels below.',
    email: 'Email',
    whatsapp: 'Phone/WhatsApp',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    portfolio: 'Portfolio',
  },
} satisfies Record<string, ContactPage>;
