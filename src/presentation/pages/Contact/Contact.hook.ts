import { useMemo } from 'react';

import { GetContact } from '@/application/useCases/GetContact';
import { StaticContactRepository } from '@/infrastructure/repositories/StaticContactRepository';
import { useLanguage } from '@/presentation/contexts/LanguageContext';

export function useContact() {
  const { language } = useLanguage();

  const localesContact = useMemo(() => {
    const repository = new StaticContactRepository();
    const useCase = new GetContact(repository);
    return useCase.execute(language);
  }, [language]);

  return { localesContact };
}
