import type { ContactChannel, ContactChannelId, ContactInformation } from '@/domain/entities/Contact';
import type { Language } from '@/application/useCases/GetProfile';
import type { ContactRepository } from '@/application/useCases/GetContact';
import { translations } from '../i18n/translations';

const contactChannels: Omit<ContactChannel, 'label'>[] = [
  {
    id: 'email',
    url: 'mailto:anderson.rl.tr@gmail.com',
    value: 'anderson.rl.tr@gmail.com',
  },
  {
    id: 'whatsapp',
    url: 'https://wa.me/5519992999539',
    value: '+55 (19) 99299-9539',
  },
  {
    id: 'linkedin',
    url: 'https://www.linkedin.com/in/anderson-r-lima/',
    value: 'https://www.linkedin.com/in/anderson-r-lima/',
  },
  {
    id: 'github',
    url: 'https://github.com/Annderson',
    value: 'https://github.com/Annderson',
  },
  {
    id: 'portfolio',
    url: 'https://anderson-r-limadev.vercel.app/',
    value: 'https://anderson-r-limadev.vercel.app/',
  },
];

export class StaticContactRepository implements ContactRepository {
  get(language: Language): ContactInformation {
    const contactLocale = translations[language].contact;
    const labels: Record<ContactChannelId, string> = {
      email: contactLocale.email,
      whatsapp: contactLocale.whatsapp,
      linkedin: contactLocale.linkedin,
      github: contactLocale.github,
      portfolio: contactLocale.portfolio,
    };

    return {
      title: contactLocale.title,
      subtitle: contactLocale.subtitle,
      channels: contactChannels.map((channel) => ({
        ...channel,
        label: labels[channel.id],
      })),
    };
  }
}
