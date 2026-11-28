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
          label: translation.home.contacts.github,
          url: 'https://github.com/Annderson',
        },
        {
          id: 'linkedin',
          label: translation.home.contacts.linkedin,
          url: 'https://www.linkedin.com/in/anderson-r-lima',
        },
        {
          id: 'email',
          label: translation.home.contacts.email,
          url: 'mailto:anderson.rl.tr@gmail.com',
        },
      ],
    };
  }
}
