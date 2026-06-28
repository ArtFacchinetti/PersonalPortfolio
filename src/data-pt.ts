import heroImage from './assets/hero.png'
import type { PortfolioData } from './data-types'

export const portfolioPt = {
  owner: {
    name: 'Arthur Facchinetti',
    role: 'Desenvolvedor Full Stack',
    email: 'arthurfacchinetti10@gmail.com',
    languages: 'Português, Inglês',
    headline: 'Traçando meu caminho no mundo tech.',
    summary: 'Portfólio dos meus projetos de desenvolvimento web.',
  },
  navLinks: [
    { label: 'Sobre', href: '#about' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Contato', href: '#contact' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ArtFacchinetti' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'E-mail', href: 'mailto:arthurfacchinetti10@gmail.com' },
  ],
  about: [
    'Sou desenvolvedor full stack, com foco em UX/UI, responsividade e velocidade de carregamento. Desenvolvo APIs confiáveis, seguras e bem documentadas. Faço o planejamento, a configuração e o controle de bancos de dados relacionais e não relacionais.',
    'Gosto de entender como as coisas funcionam e criar a partir disso, buscando me consolidar como um profissional competente na área de tecnologia.',
  ],
  skills: ['React', 'TypeScript', 'UX/UI', 'PostgreSQL', 'MongoDB'],
  projects: [
    {
      title: 'Dashboard de Produto',
      description:
        'Interface responsiva para acompanhar métricas, status e ações importantes em um único fluxo.',
      stack: ['React', 'TypeScript', 'Tailwind'],
      href: '#',
      repo: '#',
      image: heroImage,
      year: '2026',
    },
    {
      title: 'Landing Page SaaS',
      description:
        'Página objetiva para apresentar proposta de valor, planos e chamada para conversão.',
      stack: ['React', 'Tailwind', 'Vite'],
      href: '#',
      repo: '#',
      year: '2026',
    },
    {
      title: 'Biblioteca de Componentes',
      description:
        'Conjunto de componentes reutilizáveis com padrões visuais, estados e variantes consistentes.',
      stack: ['TypeScript', 'CSS', 'A11y'],
      href: '#',
      repo: '#',
      year: '2025',
    },
  ],
  labels: {
    navAria: 'Navegação principal',
    languageToggle: 'Alterar idioma para inglês',
    languageCode: 'EN',
    lightModeToggle: 'Ativar modo claro',
    darkModeToggle: 'Ativar modo escuro',
    contactCta: 'Entrar em contato',
    projectsCta: 'Ver projetos',
    languages: 'Idiomas',
    aboutEyebrow: 'Sobre',
    aboutTitle: 'Quem sou eu e como posso te ajudar.',
    skillsAria: 'Tecnologias e áreas de atuação',
    projectsEyebrow: 'Projetos',
    projectsTitle: 'Veja o que já fiz, sozinho e em equipe.',
    projectStackAria: 'Tecnologias usadas em',
    preview: 'Preview',
    repository: 'Repositório',
    contactEyebrow: 'Contato',
    contactTitle: 'Entre em contato, respondo assim que possível!',
  },
} satisfies PortfolioData
