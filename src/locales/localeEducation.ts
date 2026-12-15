import type { EducationInformation } from '@/domain/entities/Translations';

export const localeEducation = {
  pt: {
    title: 'Formação',
    university: 'Pontifícia Universidade Católica de Campinas (PUC-Campinas)',
    faculty: 'Faculdade de Análise de Sistemas',
    degree: 'Graduado no curso de Sistemas de Informação',
    completion: 'Concluído em dezembro de 2022',
  },
  en: {
    title: 'Education',
    university: 'Pontifical Catholic University of Campinas (PUC-Campinas)',
    faculty: 'Systems Analysis Faculty',
    degree: 'Graduated in Information Systems',
    completion: 'Completed in December 2022',
  },
} satisfies Record<string, EducationInformation>;
