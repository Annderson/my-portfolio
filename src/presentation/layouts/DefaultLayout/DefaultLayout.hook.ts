import { useCallback, useEffect, useMemo, useState } from 'react';

import { GetNavItems } from '@/application/useCases/GetNav';
import { StaticNavRepository } from '@/infrastructure/repositories/StaticNavRepository';
import { useLanguage } from '@/presentation/contexts';

export function useDefaultLayout() {
  const { language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navList = useMemo(() => {
    const repository = new StaticNavRepository();
    const useCase = new GetNavItems(repository);
    return useCase.execute(language);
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
