import heroImage from './assets/hero.png'

export type SocialLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  description: string
  stack: string[]
  href: string
  repo: string
  image?: string
  year: string
}

export const portfolio = {
  owner: {
    name: 'Arthur Facchinetti',
    role: 'Fullstack Developer',
    email: 'arthurfacchinetti10@gmail.com',
    languages: 'Português, Inglês',
    headline: 'Traçando meu caminho no mundo tech.',
    summary:
      'Portfólio dos meus projetos de desenvovimento web.',
  },
  navLinks: [
    { label: 'Sobre', href: '#about' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Contato', href: '#contact' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ArtFacchinetti' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Email', href: 'mailto:email@exemplo.com' },
  ],
  about: [
    'Sou desenvolvedor fullstack, com foco em UX/UI, responsividade e velocidade de carregamento. Desenvolvimento de APIs confiáveis, seguras e bem documentadas. Faço planejamento, configuração e controle de bancos de dados relacionais e não-relacionais.',
    'Gosto de entender como as coisas funcionam e criar a partir disso, buscando me consolidar como um profissional competente na área tech.',
  ],
  current: 'Disponível para oportunidades na área do desenvolviemnto web.',
  skills: [
    'React',
    'TypeScript',
    'UX,UI',
    'PostgreSQL',
    'MongoDb'
  ],
  projects: [
    {
      title: 'Dashboard de Produto',
      description:
        'Interface responsiva para acompanhar metricas, status e acoes importantes em um unico fluxo.',
      stack: ['React', 'TypeScript', 'Tailwind'],
      href: '#',
      repo: '#',
      image: heroImage,
      year: '2026',
    },
    {
      title: 'Landing Page SaaS',
      description:
        'Pagina objetiva para apresentar proposta de valor, planos e chamada para conversao.',
      stack: ['React', 'Tailwind', 'Vite'],
      href: '#',
      repo: '#',
      year: '2026',
    },
    {
      title: 'Biblioteca de Componentes',
      description:
        'Conjunto de componentes reutilizaveis com padroes visuais, estados e variantes consistentes.',
      stack: ['TypeScript', 'CSS', 'A11y'],
      href: '#',
      repo: '#',
      year: '2025',
    },
  ] satisfies Project[],
}
