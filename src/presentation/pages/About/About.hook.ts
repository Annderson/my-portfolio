import { useMemo } from 'react';
import { GetAbout } from '@/application/useCases/GetAbout';
import { StaticAboutRepository } from '@/infrastructure/repositories/StaticAboutRepository';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';

export function useAbout() {
  const { language } = useLanguage();

  const localesAbout = useMemo(() => {
    const repository = new StaticAboutRepository();
    const useCase = new GetAbout(repository);
    return useCase.execute(language);
  }, [language]);

  return { localesAbout }
}