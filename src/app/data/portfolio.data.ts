import { Link, Project, SectionId, SkillGroup, TimelineEntry } from '../models/portfolio.model';

export const SECTIONS: SectionId[] = [
  'about',
  'highlights',
  'experience',
  'education',
  'projects',
  'skills',
  'contact',
];

export const SECTION_TITLES: Record<SectionId, string> = {
  about: 'Sobre mim',
  highlights: 'Destaques',
  experience: 'Experiência',
  education: 'Educação',
  projects: 'Projetos',
  skills: 'Tecnologias',
  contact: 'Contato',
};

export const PROFILE = {
  name: 'Matheus Rocha Martins de Souza',
  role: 'Desenvolvedor Fullstack',
  about: [
    'Sou bacharel em Ciência da Computação e pós-graduando em Engenharia de Software pela PUC-Rio.',
    'Tenho experiência no desenvolvimento e na sustentação de aplicações multi-tenant, com APIs REST em C# e .NET, interfaces em Angular e Ionic e bancos de dados relacionais.',
    'Comecei a estudar programação aos 14 anos, pois tinha interesse em criar jogos, e acabei me apegando à área de desenvolvimento de software.',
  ],
};

export const EXPERIENCES: TimelineEntry[] = [
  {
    title: 'Estágio Desenvolvedor Fullstack',
    organization: 'ASC Solutions',
    location: 'Rio de Janeiro, RJ',
    period: 'Março/2024 - Fevereiro/2025',
    logo: 'logos/ascsolutions_logo.jpg',
    details: [],
    stack: [
      { title: 'Frontend', items: ['Angular', 'Ionic', 'Bootstrap'] },
      { title: 'Backend', items: ['C#', '.NET', 'ASP.NET', 'APIs REST'] },
      { title: 'Dados', items: ['Azure SQL'] },
      { title: 'DevOps', items: ['Azure DevOps', 'CI/CD', 'Scrum'] },
    ],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    title: 'Pós-graduação em Engenharia de Software',
    organization: 'Pontifícia Universidade Católica do Rio de Janeiro',
    period: '2026 - Atual',
    logo: 'logos/ccec_puc_rio_logo.jpg',
    details: [],
  },
  {
    title: 'Bacharelado em Ciência da Computação',
    organization: 'Centro Universitário UniCarioca',
    period: '2022 - 2025',
    logo: 'logos/centro_universitrio_carioca_logo.jpg',
    details: [],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'AgendaaS',
    featured: true,
    image: 'projects/agendaas.gif',
    description: 'Plataforma SaaS multi-tenant de agendamento, com portal público, autenticação JWT, gestão de profissionais e serviços, testes de isolamento entre empresas e de conflito de horários e CI no GitHub Actions.',
    technologies: ['C#', 'ASP.NET Core 8', 'SQL Server', 'Angular', 'Docker'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/AgendaaS' }],
  },
  {
    name: 'DocOrienta - KairoLab',
    featured: true,
    image: 'projects/docorienta.gif',
    description: 'DocOrienta é um chatbot do Telegram que guia profissionais de saúde e estudantes por meio de uma suspeita de reação adversa a medicamento (RAM).',
    technologies: ['TypeScript', 'HTML', 'CSS', 'Telegram Bot API'],
    links: [{ label: 'Ver projeto', url: 'https://lessufrj.netlify.app/' }],
  },
  {
    name: 'Classificação de Insuficiência Cardíaca',
    description: 'Projeto acadêmico que prevê risco de óbito em pacientes com insuficiência cardíaca: comparei KNN, Árvore de Decisão, Naive Bayes e SVM e levei o modelo para uma API Flask com testes em PyTest.',
    technologies: ['Python', 'scikit-learn', 'Flask', 'PyTest', 'Jupyter Notebook', 'UCI Dataset'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/heart-failure-mvp' }],
  },
  {
    name: 'Validador de Bandeiras de Cartão de Crédito',
    description: 'Validador simples em Python que identifica tipos de cartão pelo prefixo do número usando padrões regex.',
    technologies: ['Python', 'Regex'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/credit-card-validator' }],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'Ionic', 'Bootstrap'] },
  { title: 'Backend', items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'Java', 'Spring Boot', 'Python', 'Flask'] },
  { title: 'Dados e Ferramentas', items: ['SQL Server', 'PostgreSQL', 'SQLite', 'Docker', 'Git', 'GitHub Actions', 'Azure DevOps', 'Claude Code'] },
];

export const CONTACT_LINKS: Link[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/matheus-rmds/' },
  { label: 'GitHub', url: 'https://github.com/matheus-rmds' },
  { label: 'E-mail', url: 'mailto:matheusrmds2023@gmail.com' },
];