import { Link, Project, SectionId, SkillGroup, TimelineEntry } from '../models/portfolio.model';

export const SECTIONS: SectionId[] = ['about', 'experience', 'education', 'projects', 'skills','contact'];

export const SECTION_TITLES: Record<SectionId, string> = {
  about: 'Sobre mim',
  experience: 'Experiência',
  education: 'Educação',
  skills: 'Tecnologias',
  projects: 'Projetos',
  contact: 'Contato',
};

export const PROFILE = {
  name: 'Matheus Rocha Martins de Souza',
  role: 'Desenvolvedor Fullstack',
  about: [
    'Sou bacharel em Ciência da Computação e pós-graduando em Engenharia de Software pela PUC-Rio.',
    'Tenho experiência no desenvolvimento e na sustentação de aplicações multi-tenant, com APIs REST em C# e .NET, interfaces em Angular e Ionic e bancos de dados relacionais.',
    'Comecei a estudar programação aos 14 anos pois tinha interesse em criar jogos e acabei me apegando à área de desenvolvimento de software.',
  ],
};

export const EXPERIENCES: TimelineEntry[] = [
  {
    title: 'Estágio Desenvolvedor Fullstack',
    organization: 'ASC Solutions',
    location: 'Rio de Janeiro, RJ',
    period: 'Março/2024 - Fevereiro/2025',
    details: ['C#, .NET, ASP.NET, APIs REST, Angular, Ionic, Bootstrap, Azure SQL, Azure DevOps, CI/CD, Scrum'],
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
    title: 'Engenharia de Software',
    organization: 'Pontifícia Universidade Católica do Rio de Janeiro',
    period: '2026 - Atualmente',
    details: [],
  },
  {
    title: 'Ciência da Computação',
    organization: 'Centro Universitário UniCarioca',
    period: '2022 - 2025',
    details: [],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'Ionic', 'Bootstrap'] },
  { title: 'Backend', items: ['C#', 'ASP.NET Core', '.NET', 'Entity Framework Core', 'Python', 'Flask', 'Java', 'SpringBoot'] },
  { title: 'Dados e Ferramentas', items: ['SQL Server', 'SQLite', 'PostgreSQL', 'Docker', 'Git', 'GitHub Actions', 'Azure DevOps', 'Claude Code'] },
];

export const PROJECTS: Project[] = [
  {
    name: 'AgendaaS',
    description: 'Sistema de agendamento no modelo SaaS, com frontend em Angular e API em .NET.',
    technologies: ['C#', 'ASP.NET Core 8', 'SQL Server', 'Angular', 'Docker'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/AgendaaS' }],
  },
  {
    name: 'Classificação de Insuficiência Cardíaca',
    description: 'Trabalho facultativo da PUC-RIo sobre modelo de machine learning treinado com scikit-learn e usado em uma aplicação web com testes.',
    technologies: ['Python', 'scikit-learn', 'Flask', 'PyTest', 'Jupyter Notebook', 'UCI Dataset'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/heart-failure-mvp' }],
  },
  {
    name: 'Validador de Bandeiras de Cartão de Crédito',
    description: 'Validador simples em Python que identifica tipos de cartão pelo prefixo do número usando padrões regex.',
    technologies: ['Python', 'Algoritmos'],
    links: [{ label: 'Ver código', url: 'https://github.com/matheus-rmds/credit-card-validator' }],
  },
  {
    name: 'DocOrienta - KairoLab',
    description: 'DocOrienta é um chatbot do Telegram que guia profissionais de saúde e estudantes por meio de uma suspeita de reação adversa a medicamento (RAM).',
    technologies: ['TypeScript', 'HTML', 'CSS', 'Telegram Bot API'],
    links: [{ label: 'Ver projeto', url: 'https://lessufrj.netlify.app/' },],
  },
  {
    name: 'TechFlow',
    description: 'Contribuidor em um projeto API REST para gerenciamento de projetos e tarefas, desenvolvida com Java, Spring Boot, PostgreSQL, Redis e Kafka.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka'],
    links: [{ label: 'Ver código', url: 'https://github.com/andrefelipebarros/techflow-api' },],
  },
];

export const CONTACT_LINKS: Link[] = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/matheus-rmds/' },
  { label: 'GitHub', url: 'https://github.com/matheus-rmds' },
  { label: 'E-mail', url: 'mailto:matheusrmds2023@gmail.com' },
];
