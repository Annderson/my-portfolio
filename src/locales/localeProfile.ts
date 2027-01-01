import type { ProfileTranslation } from '@/domain/entities/Translations';

export const localeProfile = {
  pt: {
    role: 'Desenvolvedor Full Stack Sênior',
    presentation: {
      welcome: 'Olá, seja bem-vindo!',
      introduction: 'Mais de 8 anos experiência criando soluções escaláveis e de alto desempenho para web, mobile e servidores.',
    },
    stack: {
      whatWork: 'COM O QUE TRABALHO',
      mayStack: 'Tecnologia com expertise',
      technologiesAndTools: `Tecnologias e ferramentas que fazem parte da minha 
        trajetória e que utilizo para criar experiências digitais.`,
      categories: {
        frontend: 'Front-end',
        backend: 'Back-end',
        languages: 'Linguagens',
        testing: 'Testes',
        infrastructure: 'Cloud e infraestrutura',
        stateManagement: 'Estado e dados',
        tools: 'Ferramentas',
      },
      experienceLevels: {
        high: 'Avançado',
        medium: 'Intermediário',
        low: 'Básico',
      },
    },
    softSkills: {
      eyebrow: 'ALÉM DA TECNOLOGIA',
      title: 'Soft Skills',
      description: 'Habilidades que ajudam a transformar desafios em entregas melhores, em conjunto.',
      aboutLabel: 'Conheça mais sobre mim',
      items: [
        { title: 'Comunicação', description: 'Alinho expectativas e compartilho ideias com clareza.' },
        { title: 'Pensamento lógico', description: 'Analiso problemas e estruturo soluções claras para desafios de desenvolvimento.' },
        { title: 'Liderança', description: 'Apoio o desenvolvimento do time com orientação e troca.' },
        { title: 'Resolução de problemas', description: 'Investigo causas e busco soluções práticas e sustentáveis.' },
        { title: 'Adaptabilidade', description: 'Me adapto bem a novos contextos e diferentes tipos de equipes/pessoas.' },
        { title: 'Senso de responsabilidade', description: 'Assumo compromissos e acompanho o trabalho até a entrega.' },
      ],
    },
  },
  en: {
    role: 'Senior Full Stack Developer',
    presentation: {
      welcome: 'Hello, welcome!',
      introduction: 'Over 8 years of experience building scalable, high-performance solutions for web, mobile, and server platforms.',
    },
    stack: {
      whatWork: 'WHAT I WORK WITH',
      mayStack: 'Tech with expertise',
      technologiesAndTools: `Technologies and tools that are part of my professional 
        journey and that I use to create digital experiences.`,
      categories: {
        frontend: 'Front-end',
        backend: 'Back-end',
        languages: 'Languages',
        testing: 'Testing',
        infrastructure: 'Cloud and infrastructure',
        stateManagement: 'State and data',
        tools: 'Tools',
      },
      experienceLevels: {
        high: 'Advanced',
        medium: 'Intermediate',
        low: 'Basic',
      },
    },
    softSkills: {
      eyebrow: 'BEYOND TECHNOLOGY',
      title: 'Soft Skills',
      description: 'People skills that help turn challenges into better outcomes, together.',
      aboutLabel: 'Learn more about me',
      items: [
        { title: 'Communication', description: 'I align expectations and share ideas with clarity.' },
        { title: 'Logical thinking', description: 'I break down problems and shape clear solutions to development challenges.' },
        { title: 'Leadership', description: 'I support team growth through guidance and open exchange.' },
        { title: 'Problem solving', description: 'I investigate root causes and find practical, lasting solutions.' },
        { title: 'Adaptability', description: 'I adapt well to new contexts and different kinds of teams and people.' },
        { title: 'Ownership', description: 'I take responsibility and follow work through to delivery.' },
      ],
    },
  },
} satisfies Record<string, ProfileTranslation>;
