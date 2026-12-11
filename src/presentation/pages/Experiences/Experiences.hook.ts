import { useMemo } from 'react';
import { GetExperiences } from '@/application/useCases/GetExperiences';
import { StaticExperiencesRepository } from '@/infrastructure/repositories/StaticExperiencesRepository';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';

export function useExperiences() {
  const { language } = useLanguage();

  const localesExperiences = useMemo(() => {
    const repository = new StaticExperiencesRepository();
    const useCase = new GetExperiences(repository);
    return useCase.execute(language);
  }, [language]);

  return { localesExperiences };
}
