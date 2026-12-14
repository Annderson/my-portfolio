import { useCallback, useEffect, useMemo, useState } from 'react';

import { GetNavItems } from '@/application/useCases/GetNav';
import { translations } from '@/infrastructure/i18n/translations';
import { StaticNavRepository } from '@/infrastructure/repositories/StaticNavRepository';
import { useLanguage } from '@/presentation/contexts';

export function useDefaultLayout() {
  const { language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navList = useMemo(() => {
    const repository = new StaticNavRepository();
    const useCase = new GetNavItems(repository);
    const items = useCase.execute();
    const navDict = translations[language].nav;

    return items.map((item) => ({
      id: item.id,
      path: item.path,
      label: navDict[item.id],
    }));
  }, [language]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((isOpen) => !isOpen);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMenu, isMenuOpen]);

  return { navList, isMenuOpen, toggleMenu, closeMenu };
}
