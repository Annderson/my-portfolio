import { useMemo } from 'react';
import { GetProfile } from '@/application/useCases/GetProfile';
import { StaticProfileRepository } from '@/infrastructure/repositories/StaticProfileRepository';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';

export function useHome() {
  const { language } = useLanguage();

  const profile = useMemo(() => {
    const repository = new StaticProfileRepository();
    const useCase = new GetProfile(repository);
    return useCase.execute(language);
  }, [language]);

  return { profile }
}