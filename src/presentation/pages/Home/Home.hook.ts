import { useMemo } from 'react';
import { GetProfile } from '@/application/useCases/GetProfile';
import { GetExperiences } from '@/application/useCases/GetExperiences';
import { GetContact } from '@/application/useCases/GetContact';
import { StaticExperiencesRepository } from '@/infrastructure/repositories/StaticExperiencesRepository';
import { StaticContactRepository } from '@/infrastructure/repositories/StaticContactRepository';
import { StaticProfileRepository } from '@/infrastructure/repositories/StaticProfileRepository';
import { translations } from '@/infrastructure/i18n/translations';
import { useLanguage } from '../../contexts/LanguageContext';

export function useHome() {
  const { language } = useLanguage();

  const profile = useMemo(() => {
    const repository = new StaticProfileRepository();
    const useCase = new GetProfile(repository);
    return useCase.execute(language);
  }, [language]);

  const localesExperiences = useMemo(() => {
    const repository = new StaticExperiencesRepository();
    const useCase = new GetExperiences(repository);
    return useCase.execute(language);
  }, [language]);

  const localesContact = useMemo(() => {
    const repository = new StaticContactRepository();
    const useCase = new GetContact(repository);
    return useCase.execute(language);
  }, [language]);

  return {
    language,
    profile,
    localesExperiences,
    localesContact,
    presentation: translations[language].home.presentation,
    softSkills: translations[language].home.softSkills,
  };
}
