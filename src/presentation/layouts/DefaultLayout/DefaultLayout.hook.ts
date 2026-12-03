import { useMemo } from 'react';

import { GetNavItems } from '@/application/useCases/GetNav';
import { translations } from '@/infrastructure/i18n/translations';
import { StaticNavRepository } from '@/infrastructure/repositories/StaticNavRepository';
import { useLanguage } from '@/presentation/contexts';

export function useDefaultLayout() {
  const { language } = useLanguage();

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

  return { navList };
}
