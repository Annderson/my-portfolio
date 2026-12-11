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
    experiences: {
      title: 'Experiências',
      subtitle: 'Minha trajetória profissional',
      impactLabel: 'Impacto: ',
      items: [
        {
          id: 'act-digital',
          role: 'Senior Software Developer',
          company: 'Act Digital',
          period: 'Fev/2024 - Dez/2026',
          location: 'São Paulo, Brasil',
          highlights: [
            {
              description: `Atuei como Desenvolvedor Fullstack para um cliente, uma grande empresa do setor de bebidas no Brasil, com milhões de clientes. Trabalhei no desenvolvimento mobile com React Native (principalmente), na web com React e no backend com NestJS, sendo responsável pela criação de novas funcionalidades, pela refatoração de componentes legados e pela evolução da estrutura de layout. Implementação de testes unitários que garantem estabilidade e qualidade do código, reduzindo riscos de regressão e aumentando a confiabilidade das entregas.`,
              impact: `A atuação fullstack acelera a transformação digital do processo de pedidos de bebidas, reduzindo atritos operacionais e ampliando a autonomia dos lojistas, enquanto a melhoria contínua de performance e usabilidade fortalece a fidelização dos clientes varejistas e impulsiona o volume de pedidos. Para os usuários, a experiência se torna mais fluida, segura e intuitiva, com pagamento pelo app ou na entrega, o que reduz o tempo gasto nas compras.`,
              technologies: [
                'React Native',
                'React',
                'Nest',
                'Redux',
                'Zustand',
                'TypeScript',
                'JavaScript',
                'Jest',
                'React Testing Library',
                'Git',
              ],
            },
            {
              description: `Atuei no desenvolvimento de um aplicativo multiplataforma para compra de passagens de trem, voltado a um cliente que é uma grande empresa do setor de mineração e controla ferrovias no Brasil. Fui responsável pela implementação de funcionalidades principais em React e React Native, pela autenticação via Azure Active Directory (AAD) e pela criação de testes unitários com o Jest. Atuei de forma integrada com equipes de backend e design para garantir uma experiência escalável e centrada no usuário.`,
              impact: `O aplicativo moderniza a jornada de compra de passagens ferroviárias, ampliando o alcance dos serviços do cliente e reduzindo custos de manutenção com a arquitetura multiplataforma, enquanto a autenticação via AAD reforça segurança e confiabilidade. Para os passageiros, a experiência se torna mais ágil, segura e intuitiva, com acesso facilitado em diferentes dispositivos.`,
              technologies: [
                'React',
                'React Native',
                'Vite',
                'TypeScript',
                'JavaScript',
                'Jest',
                'React Testing Library',
                'Azure Active Directory',
                'Git',
              ],
            },
            {
              description: `Atuei como líder e desenvolvedor da equipe de desenvolvimento frontend no desenvolvimento de uma aplicação web para agendamento de visitas presenciais em agências físicas, para um cliente que é uma instituição financeira de crédito com milhões de usuários. Fui responsável pela construção da interface utilizando React e Vite, garantindo desempenho e acessibilidade, além de realizar testes unitários com Vitest em um ambiente ágil com equipes multidisciplinares.`,
              impact: `A liderança frontend impulsionou a eficiência do atendimento nas agências, digitalizando o agendamento de visitas e reduzindo filas, além de acelerar entregas e elevar a qualidade técnica do produto. Para os usuários, a experiência se torna mais ágil, acessível e intuitiva, com menos tempo de espera e maior previsibilidade no atendimento.`,
              technologies: [
                'React',
                'Vite',
                'TypeScript',
                'JavaScript',
                'Vitest',
                'React Testing Library',
                'Git',
              ],
            },
          ],
        },
        {
          id: 'invillia',
          role: 'Pleno Software Developer',
          company: 'Invillia',
          period: 'Jul/2021 - Fev/2024',
          location: 'Araraquara, Brasil',
          highlights: [
            {
              description: `Atuei como Desenvolvedor Frontend com JavaScript (Next e React) na manutenção de sistemas legados e na construção de novos sistemas para um cliente da área de seguros (auto, saúde e vida), cuja aplicação atendia usuários da América do Sul. Contribui na evolução e sustentação das aplicações, garantindo a continuidade dos serviços e modernização gradual das plataformas. Realizei testes unitários com Jest e React Testing Library, assegurando qualidade e estabilidade das entregas em um ambiente ágil.`,
              impact: `A atuação na modernização de sistemas legados e construção de novas soluções elevou a qualidade técnica das plataformas do cliente, reduzindo riscos operacionais e garantindo continuidade dos serviços. Para os usuários da América do Sul, a experiência se torna mais estável, segura e confiável no acesso aos serviços de seguros.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'React',
                'Next',
                'Jest',
                'React Testing Library',
                'Git',
              ],
            },
            {
              description: `Atuei como Desenvolvedor Frontend com JavaScript (React e React Native), com integração de APIs, desenvolvimento de validações e melhorias de segurança do usuário, incluindo proteção de dados, prevenção de fraudes e orientações sobre ações suspeitas na conta. Também atuei pontualmente no backend, na criação de microsserviços e consumidores de filas. O projeto é da área comercial, com um aplicativo que recebe milhões de acessos diários, onde usuários anunciam produtos para venda, compram e pesquisam itens de seu interesse.`,
              impact: `As melhorias de segurança e validações reduziram riscos de fraude e fortaleceram a proteção dos dados dos usuários em uma plataforma de grande escala, enquanto a atuação fullstack contribuiu para a escalabilidade e resiliência do sistema. Para os usuários, a experiência se torna mais segura e confiável ao anunciar e comprar produtos, com maior proteção da conta e das transações em um ambiente de milhões de acessos diários.`,
              technologies: [
                'JavaScript',
                'React',
                'React Native',
                'Testes unitários',
                'Git',
                'AWS',
                'Java',
                'Kotlin',
                'Spring Boot',
                'RabbitMQ',
              ],
            },
          ],
        },
        {
          id: 'devires-tecnologia',
          role: 'Pleno Frontend Developer',
          company: 'Devires Tecnologia',
          period: 'Mar/2021 - Jul/2021',
          location: 'São Paulo, Brasil',
          highlights: [
            {
              description: `Atuei como Desenvolvedor Frontend com JavaScript (React) em um projeto de contratação de plano de saúde que possuía duas aplicações: uma legada com GraphQL e outra com Redux, que substituiria a aplicação legada. Contribui no desenvolvimento da nova interface e na migração gradual da plataforma, trabalhando em sprints dinâmicas de uma semana. Utilizamos JavaScript, TypeScript, React, Redux, GraphQL e Node.`,
              impact: `A construção da nova aplicação em Redux viabilizou a substituição gradual do sistema legado, modernizando a plataforma de contratação de planos de saúde e reduzindo riscos técnicos durante a transição. Para os usuários, a experiência se torna mais moderna, estável e intuitiva no processo de contratação do plano de saúde.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'React',
                'Redux',
                'GraphQL',
                'Node',
              ],
            },
          ],
        },
        {
          id: 'dextra-cit',
          role: 'Frontend Developer',
          company: 'Dextra/CI&T',
          period: 'Fev/2020 - Mar/2021',
          location: 'Campinas, São Paulo, Brasil',
          highlights: [
            {
              description: `Atuei como desenvolvedor frontend com JavaScript (React e React Native) na manutenção de projetos legados, no desenvolvimento de novos projetos e na definição de arquitetura e estrutura de projetos futuros com Micro-Frontends. O cliente era do setor de crédito financeiro e estava em processo de migração para se tornar um banco digital. A metodologia era inicialmente Kanban, em transição para desenvolvimento ágil.`,
              impact: `A atuação na arquitetura de Micro-Frontends e na estruturação de novos projetos apoiou a transição do cliente para o modelo de banco digital, modernizando a base tecnológica e preparando a plataforma para escalar com mais autonomia entre equipes. Para os usuários, a experiência se torna mais moderna, estável e integrada na jornada de serviços financeiros digitais.`,
              technologies: [
                'React',
                'React Native',
                'Single SPA',
                'JavaScript',
                'TypeScript',
              ],
            },
            {
              description: `Atuei como Desenvolvedor Frontend com Angular 6/7 na manutenção e no desenvolvimento de novas funcionalidades de uma aplicação legada, além da atualização da versão do Angular de 6 para 7. O cliente atua na área de negociação de dívidas de consumidores no Brasil.`,
              impact: `A atualização do Angular e a evolução da aplicação legada modernizaram a plataforma de negociação de dívidas, reduzindo riscos técnicos e garantindo a continuidade e a evolução do serviço. Para os consumidores, a experiência se torna mais estável, segura e eficiente na negociação de suas dívidas.`,
              technologies: ['Angular', 'JavaScript', 'TypeScript'],
            },
          ],
        },
        {
          id: 'profusion',
          role: 'FullStack Developer',
          company: 'ProFUSION',
          period: 'Abr/2019 - Fev/2020',
          location: 'Campinas, Brasil',
          highlights: [
            {
              description: `Atuei como Desenvolvedor Mobile com React Native em um aplicativo fitness para um cliente internacional dos EUA, disponível para Android e iOS, com vídeos de instrução de exercícios. Contribui para o desenvolvimento das funcionalidades do aplicativo e para a integração com a API via GraphQL, seguindo metodologia ágil e com foco em qualidade de código e estrutura de projeto.`,
              impact: `O aplicativo entregou uma experiência mobile multiplataforma para usuários dos EUA, ampliando o alcance do produto do cliente e viabilizando o acesso a conteúdos de exercícios em vídeo diretamente no celular. Para os usuários, a experiência se torna mais prática, fluida e acessível para acompanhar treinos e instruções de exercícios em qualquer lugar.`,
              technologies: ['React Native', 'GraphQL', 'JavaScript', 'TypeScript'],
            },
            {
              description: `Atuei como Desenvolvedor Frontend com React em um aplicativo de e-commerce que rodava em uma Smart Touch Screen TV, permitindo que clientes interagissem com a aplicação nas lojas físicas do cliente. O projeto foi desenvolvido em conjunto com uma empresa de design.`,
              impact: `O aplicativo transformou a experiência de compra na loja física, levando o e-commerce para uma tela interativa e ampliando as formas de interação dos clientes com os produtos. Para os usuários, a experiência se torna mais imersiva, intuitiva e moderna ao explorar e comprar produtos diretamente na Smart TV.`,
              technologies: ['React', 'JavaScript', 'TypeScript'],
            },
            {
              description: `Atuei como Desenvolvedor Fullstack com React, React Native e Python, no desenvolvimento de funcionalidades de listagem, registro e configuração de dispositivos, incluindo níveis de acesso para diferentes tipos de usuários. Na aplicação mobile, contribui para o desenvolvimento com React Native no registro e na listagem da configuração de fechaduras inteligentes, que podiam ser abertas por senhas registradas no app ou por comando via Bluetooth.`,
              impact: `A solução integrou web e mobile para o gerenciamento de dispositivos e fechaduras inteligentes, ampliando o controle e a segurança no acesso aos ambientes e modernizando a operação dos usuários. Para os usuários, a experiência se torna mais prática, segura e conectada, permitindo configurar dispositivos e abrir fechaduras por senha ou Bluetooth diretamente pelo aplicativo.`,
              technologies: [
                'React',
                'React Native',
                'Redux',
                'Python',
                'JavaScript',
                'TypeScript',
              ],
            },
          ],
        },
        {
          id: 'venturus',
          role: 'Estágio Frontend Developer',
          company: 'Venturus',
          period: 'Mai/2018 - Abr/2019',
          location: 'Campinas, Brasil',
          highlights: [
            {
              description: `Atuei como Desenvolvedor Frontend com React no desenvolvimento de uma aplicação de controle interno de horas de trabalho dos funcionários, que permitia registrar em quais projetos estavam alocados e o percentual de dedicação quando atuavam em mais de um projeto.`,
              impact: `A aplicação trouxe mais visibilidade e organização sobre a alocação das equipes, apoiando a gestão interna e a tomada de decisão sobre distribuição de trabalho. Para os usuários, a experiência se torna mais prática e confiável no registro de horas e no acompanhamento da própria alocação.`,
              technologies: ['JavaScript', 'TypeScript', 'React'],
            },
            {
              description: `Atuei como Desenvolvedor Frontend com Angular em uma aplicação para um cliente da área industrial, que calculava a perda de material, além de contribuir pontualmente no backend com ASP.NET Core.`,
              impact: `A aplicação apoiou a otimização de processos industriais ao tornar o cálculo de perda de material mais preciso e acessível, contribuindo para a redução de desperdícios e para a eficiência operacional do cliente. Para os usuários, a experiência se torna mais eficiente e confiável no acompanhamento de indicadores de perda.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'Angular',
                'ASP.NET Core',
              ],
            },
          ],
        },
        {
          id: 'prefeitura-campinas',
          role: 'Estágio em TI',
          company: 'Prefeitura Municipal de Campinas',
          period: 'Abr/2016 - Mar/2018',
          location: 'Campinas, Brasil',
          highlights: [
            {
              description: `Atuei com suporte e manutenção de computadores em escolas municipais de Campinas, realizando manutenção de software e hardware (computadores e notebooks). Também contribuí com o desenvolvimento web em PHP e bancos de dados MySQL para o controle de entrada e saída de material.`,
              impact: `O suporte técnico garantiu a continuidade das atividades nas escolas municipais, mantendo os equipamentos em funcionamento e reduzindo interrupções no dia a dia. O sistema de controle de material trouxe mais organização e rastreabilidade para a gestão de entrada e saída de itens. Para os usuários, a experiência se torna mais confiável e eficiente no uso dos recursos tecnológicos e no acompanhamento do material.`,
              technologies: ['PHP', 'MySQL'],
            },
          ],
        },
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
    experiences: {
      title: 'Experiences',
      subtitle: 'My professional journey',
      impactLabel: 'Impact: ',
      items: [
        {
          id: 'act-digital',
          role: 'Senior Software Developer',
          company: 'Act Digital',
          period: 'Feb/2024 - Dec/2026',
          location: 'São Paulo, Brazil',
          highlights: [
            {
              description: `I worked as a Fullstack Developer for a client, a major beverage company in Brazil with millions of customers. I worked on mobile development with React Native (mainly), on the web with React, and on the backend with NestJS, being responsible for creating new features, refactoring legacy components, and evolving the layout structure. I implemented unit tests that ensure code stability and quality, reducing regression risks and increasing delivery reliability.`,
              impact: `The fullstack work accelerates the digital transformation of the beverage ordering process, reducing operational friction and increasing retailers' autonomy, while continuous performance and usability improvements strengthen retailer loyalty and boost order volume. For users, the experience becomes more fluid, secure, and intuitive, with payment through the app or on delivery, reducing time spent shopping.`,
              technologies: [
                'React Native',
                'React',
                'Nest',
                'Redux',
                'Zustand',
                'TypeScript',
                'JavaScript',
                'Jest',
                'React Testing Library',
                'Azure Active Directory',
                'Git',
              ],
            },
            {
              description: `I worked on a cross-platform app for buying train tickets for a client that is a major company in the mining sector and operates railways in Brazil. I was responsible for implementing core features in React and React Native, for authentication via Azure Active Directory (AAD), and for writing unit tests with Jest. I worked closely with backend and design teams to ensure a scalable, user-centered experience.`,
              impact: `The app modernizes the train ticket purchase journey, expanding the reach of the client's services and reducing maintenance costs through the cross-platform architecture, while AAD authentication strengthens security and reliability. For passengers, the experience becomes more agile, secure, and intuitive, with easier access across different devices.`,
              technologies: [
                'React',
                'React Native',
                'Vite',
                'TypeScript',
                'JavaScript',
                'Jest',
                'React Testing Library',
                'Azure Active Directory',
                'Git',
              ],
            },
            {
              description: `I led and developed the frontend development team on a web application for scheduling in-person visits at physical branches, for a client that is a credit financial institution with millions of users. I was responsible for building the interface using React and Vite, ensuring performance and accessibility, and for writing unit tests with Vitest in an agile environment with multidisciplinary teams.`,
              impact: `Frontend leadership boosted branch service efficiency by digitalizing visit scheduling and reducing queues, while also accelerating deliveries and raising the product's technical quality. For users, the experience becomes more agile, accessible, and intuitive, with less waiting time and greater predictability in service.`,
              technologies: [
                'React',
                'Vite',
                'TypeScript',
                'JavaScript',
                'Vitest',
                'React Testing Library',
                'Git',
              ],
            },
          ],
        },
        {
          id: 'invillia',
          role: 'Pleno Software Developer',
          company: 'Invillia',
          period: 'Jul/2021 - Feb/2024',
          location: 'Araraquara, Brazil',
          highlights: [
            {
              description: `I worked as a Frontend Developer with JavaScript (Next and React) maintaining legacy systems and building new systems for a client in the insurance sector (auto, health, and life), whose application served users across South America. I helped evolve and sustain the applications, ensuring service continuity and gradual modernization of the platforms. I wrote unit tests with Jest and React Testing Library, ensuring delivery quality and stability in an agile environment.`,
              impact: `The work on modernizing legacy systems and building new solutions raised the technical quality of the client's platforms, reducing operational risks and ensuring service continuity. For South American users, the experience becomes more stable, secure, and reliable when accessing insurance services.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'React',
                'Next',
                'Jest',
                'React Testing Library',
                'Git',
              ],
            },
            {
              description: `I worked as a Frontend Developer with JavaScript (React and React Native), integrating APIs, developing validations, and improving user security, including data protection, fraud prevention, and guidance on suspicious account activity. I also occasionally worked on the backend, creating microservices and queue consumers. The project is in the commercial area, with an app that receives millions of daily visits, where users list products for sale, buy, and search for items of interest.`,
              impact: `The security and validation improvements reduced fraud risks and strengthened user data protection on a large-scale platform, while the fullstack work contributed to the system's scalability and resilience. For users, the experience becomes safer and more reliable when listing and buying products, with greater protection of the account and transactions in an environment with millions of daily visits.`,
              technologies: [
                'JavaScript',
                'React',
                'React Native',
                'Unit tests',
                'Git',
                'AWS',
                'Java',
                'Kotlin',
                'Spring Boot',
                'RabbitMQ',
              ],
            },
          ],
        },
        {
          id: 'devires-tecnologia',
          role: 'Pleno Frontend Developer',
          company: 'Devires Tecnologia',
          period: 'Mar/2021 - Jul/2021',
          location: 'São Paulo, Brazil',
          highlights: [
            {
              description: `I worked as a Frontend Developer with JavaScript (React) on a health insurance subscription project that had two applications: a legacy one with GraphQL and another with Redux that would replace the legacy application. I contributed to developing the new interface and to the platform's gradual migration, working in dynamic one-week sprints. We used JavaScript, TypeScript, React, Redux, GraphQL, and Node.`,
              impact: `Building the new Redux application enabled the gradual replacement of the legacy system, modernizing the health insurance subscription platform and reducing technical risks during the transition. For users, the experience becomes more modern, stable, and intuitive in the health insurance subscription process.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'React',
                'Redux',
                'GraphQL',
                'Node',
              ],
            },
          ],
        },
        {
          id: 'dextra-cit',
          role: 'Frontend Developer',
          company: 'Dextra/CI&T',
          period: 'Feb/2020 - Mar/2021',
          location: 'Campinas, São Paulo, Brazil',
          highlights: [
            {
              description: `I worked as a frontend developer with JavaScript (React and React Native) maintaining legacy projects, developing new projects, and defining the architecture and structure for future projects with Micro-Frontends. The client was in the financial credit sector and was migrating to become a digital bank. The methodology was initially Kanban, transitioning to agile development.`,
              impact: `The work on Micro-Frontends architecture and on structuring new projects supported the client's transition to a digital bank model, modernizing the technology base and preparing the platform to scale with more autonomy across teams. For users, the experience becomes more modern, stable, and integrated in the digital financial services journey.`,
              technologies: [
                'React',
                'React Native',
                'Single SPA',
                'JavaScript',
                'TypeScript',
              ],
            },
            {
              description: `I worked as a Frontend Developer with Angular 6/7 maintaining and developing new features for a legacy application, as well as upgrading the Angular version from 6 to 7. The client operates in the consumer debt negotiation area in Brazil.`,
              impact: `The Angular upgrade and the evolution of the legacy application modernized the debt negotiation platform, reducing technical risks and ensuring the continuity and evolution of the service. For consumers, the experience becomes more stable, secure, and efficient when negotiating their debts.`,
              technologies: ['Angular', 'JavaScript', 'TypeScript'],
            },
          ],
        },
        {
          id: 'profusion',
          role: 'FullStack Developer',
          company: 'ProFUSION',
          period: 'Apr/2019 - Feb/2020',
          location: 'Campinas, Brazil',
          highlights: [
            {
              description: `I worked as a Mobile Developer with React Native on a fitness app for an international US client, available for Android and iOS, with exercise instruction videos. I contributed to developing the app's features and to integrating with the API via GraphQL, following an agile methodology with a focus on code quality and project structure.`,
              impact: `The app delivered a cross-platform mobile experience for US users, expanding the reach of the client's product and enabling access to exercise video content directly on the phone. For users, the experience becomes more practical, fluid, and accessible for following workouts and exercise instructions anywhere.`,
              technologies: ['React Native', 'GraphQL', 'JavaScript', 'TypeScript'],
            },
            {
              description: `I worked as a Frontend Developer with React on an e-commerce application that ran on a Smart Touch Screen TV, allowing customers to interact with the application in the client's physical stores. The project was developed together with a design company.`,
              impact: `The application transformed the in-store shopping experience, bringing e-commerce to an interactive screen and expanding the ways customers interact with products. For users, the experience becomes more immersive, intuitive, and modern when exploring and buying products directly on the Smart TV.`,
              technologies: ['React', 'JavaScript', 'TypeScript'],
            },
            {
              description: `I worked as a Fullstack Developer with React, React Native, and Python, developing features for listing, registering, and configuring devices, including access levels for different types of users. On the mobile application, I contributed with React Native to registering and listing smart lock configurations, which could be unlocked with passwords registered in the app or via Bluetooth.`,
              impact: `The solution integrated web and mobile for managing devices and smart locks, expanding control and security in access to environments and modernizing user operations. For users, the experience becomes more practical, secure, and connected, allowing them to configure devices and unlock doors by password or Bluetooth directly from the app.`,
              technologies: [
                'React',
                'React Native',
                'Redux',
                'Python',
                'JavaScript',
                'TypeScript',
              ],
            },
          ],
        },
        {
          id: 'venturus',
          role: 'Frontend Developer Intern',
          company: 'Venturus',
          period: 'May/2018 - Apr/2019',
          location: 'Campinas, Brazil',
          highlights: [
            {
              description: `I worked as a Frontend Developer with React on an internal application to track employees' work hours, which allowed recording which projects they were allocated to and their dedication percentage when working on more than one project.`,
              impact: `The application brought more visibility and organization to team allocation, supporting internal management and decision-making about work distribution. For users, the experience becomes more practical and reliable when logging hours and tracking their own allocation.`,
              technologies: ['JavaScript', 'TypeScript', 'React'],
            },
            {
              description: `I worked as a Frontend Developer with Angular on an application for an industrial client that calculated material loss, and also occasionally contributed to the backend with ASP.NET Core.`,
              impact: `The application supported the optimization of industrial processes by making material loss calculation more accurate and accessible, contributing to waste reduction and the client's operational efficiency. For users, the experience becomes more efficient and reliable when tracking loss indicators.`,
              technologies: [
                'JavaScript',
                'TypeScript',
                'Angular',
                'ASP.NET Core',
              ],
            },
          ],
        },
        {
          id: 'prefeitura-campinas',
          role: 'IT Intern',
          company: 'Campinas City Hall',
          period: 'Apr/2016 - Mar/2018',
          location: 'Campinas, Brazil',
          highlights: [
            {
              description: `I worked with computer support and maintenance in municipal schools in Campinas, performing software and hardware maintenance (desktops and laptops). I also contributed to web development in PHP and MySQL databases for material check-in and check-out control.`,
              impact: `Technical support ensured the continuity of activities in municipal schools, keeping equipment running and reducing daily interruptions. The material control system brought more organization and traceability to managing item check-ins and check-outs. For users, the experience becomes more reliable and efficient in using technology resources and tracking materials.`,
              technologies: ['PHP', 'MySQL'],
            },
          ],
        },
      ],
    },
    nav: {
      home: 'Home',
      contact: 'Contact',
      about: 'About',
      experiences: 'Experiences',
    },
  },
};
