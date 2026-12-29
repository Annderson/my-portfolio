import type { NavRepository } from '@/application/ports/NavRepository';
import type { NavItem } from '@/domain/entities/Nav';
import type { Language } from '@/application/useCases/GetProfile';
import { translations } from '@/infrastructure/i18n/translations';

export class StaticNavRepository implements NavRepository {
  get(language: Language): NavItem[] {
    const items = [
      { id: 'home', path: '/' },
      { id: 'experiences', path: '/experiences' },
      { id: 'about', path: '/about' },
      { id: 'contact', path: '/contact' },
    ] as const;

    return items.map((item) => ({
      ...item,
      label: translations[language].nav[item.id],
    }));
  }
}
