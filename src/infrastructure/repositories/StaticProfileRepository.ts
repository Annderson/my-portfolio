import type { Profile } from '@/domain/entities/Profile';
import type {
  Language,
  ProfileRepository,
} from '@/application/useCases/GetProfile';
import { translations } from '../i18n/translations';

export class StaticProfileRepository implements ProfileRepository {
  get(language: Language): Profile {
    const translation = translations[language];

    return {
      name: 'Anderson Lima',
      role: translation.home.role,
      contacts: [
        {
          id: 'github',
          label: 'GitHub',
          url: 'https://github.com/Annderson',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          url: 'https://www.linkedin.com/in/anderson-r-lima',
        },
        {
          id: 'email',
          label: 'E-mail',
          url: 'mailto:anderson.rl.tr@gmail.com',
        },
        {
          id: 'portfolio',
          label: translation.contact.portfolio,
          url: 'https://anderson-r-limadev.vercel.app/',
        },
      ],
      stack: translation.home.stack,
      resume: translation.resume,
      education: translation.education,
    };
  }
}
