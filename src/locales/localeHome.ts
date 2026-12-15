import type { Home } from '@/domain/entities/Translations';

export const localeHome = {
  pt: {
    role: 'Desenvolvedor Full Stack Sênior',
    stack: {
      whatWork: 'COM O QUE TRABALHO',
      mayStack: 'Tecnologia com expertise',
      technologiesAndTools: `Tecnologias e ferramentas que fazem parte da minha 
        trajetória e que utilizo para criar experiências digitais.`,
    },
  },
  en: {
    role: 'Senior Full Stack Developer',
    stack: {
      whatWork: 'WHAT I WORK WITH',
      mayStack: 'Tech with expertise',
      technologiesAndTools: `Technologies and tools that are part of my professional 
        journey and that I use to create digital experiences.`,
    },
  },
} satisfies Record<string, Home>;
