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
      role: translation.profile.role,
      presentation: translation.profile.presentation,
      softSkills: translation.profile.softSkills,
      languages: translation.profile.languages,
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
        }
      ],
      stack: translation.profile.stack,
      resume: translation.resume,
      education: translation.education,
    };
  }
}
