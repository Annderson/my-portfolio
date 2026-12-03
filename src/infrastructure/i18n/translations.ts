import type { Language } from '@/application/useCases/GetProfile';
import type { Translations } from '@/domain/entities/Translations';

export const translations: Record<Language, Translations> = {
  pt: {
    common: { switchLabel: 'EN' },
    home: {
      role: 'Desenvolvedor Full Stack',
      stack: {
        whatWork: 'COM O QUE TRABALHO',
        mayStack: 'Tecnologia com expertise',
        technologiesAndTools: `Tecnologias e ferramentas que fazem parte da minha 
          trajetória e que utilizo para criar experiências digitais.`
      }
    },
    about: {
      title: 'Sobre mim',
      bio: [`Já são mais de 8 anos como desenvolvedor de software. 
        Mas minha relação com TI é mais antiga: comecei no suporte e na manutenção de  computadores, 
        então já vi de tudo — do hardware queimado ao bug que ninguém achava. Somando tudo, são mais de 10 anos na área de TI.`,
        `Sou graduado em Sistemas de Informação (Análise de Sistemas) pela Universidade PUC-Campinas.`,
        `Tenho ampla experiência em desenvolvimento, tanto em front-end quanto em back-end. 
        Já atuei em projetos de crédito financeiro, banco digital, e-commerces e seguros, 
        com soluções web, mobile e microsserviços. O que me prepara para lidar com diferentes tipos de contextos.`,
        `Gosto de trabalhar em equipe: ajudar, orientar, somar. 
        Já liderei times de desenvolvimento e aprendi que um time bom se constrói no dia a dia — 
        e é isso que permite superar obstáculos juntos. 
        Acredito que tenho um perfil de desenvolvedor com boa capacidade de análise e lógica de programação.`
      ],
    },
    nav: {
      home: 'Início',
      contact: 'Contato',
      about: 'Sobre',
      experiences: 'Experiências',
    },
  },
  en: {
    common: { switchLabel: 'PT' },
    home: {
      role: 'Full Stack Developer',
      stack: {
        whatWork: 'WHAT I WORK WITH',
        mayStack: 'Tech with expertise',
        technologiesAndTools: `Technologies and tools that are part of my professional 
          journey and that I use to create digital experiences.`
      }
    },
    about: {
      title: 'About me',
      bio: [`I have been a software developer for over 8 years. 
        But my connection to IT goes back even further: I started out in computer support and maintenance, 
        so I’ve seen it all—from burnt-out hardware to bugs that no one could track down. 
        All in all, I have more than 10 years of experience in the IT field.`,
        `I hold a degree in Information Systems (Systems Analysis) from PUC-Campinas University.`,
        `I have extensive development experience, covering both front-end and back-end. 
        I have worked on projects in areas such as financial credit, digital banking, e-commerce, and insurance, 
        involving web, mobile, and microservices solutions—which prepares me to handle a wide variety of contexts.`,
        `I enjoy working in a team: helping, mentoring, and contributing. 
        I have led development teams and learned that a strong team is built day by day—which is what enables us to overcome obstacles together. 
        I believe my profile as a developer is characterized by strong analytical skills and a solid grasp of programming logic.`
      ]
    },
    nav: {
      home: 'Home',
      contact: 'Contact',
      about: 'About',
      experiences: 'Experiences',
    },
  },
};
