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
    location: 'Brasil',
    headline: 'Construo interfaces React claras, responsivas e focadas em produto.',
    summary:
      'Portfolio minimalista para apresentar projetos, stack e formas de contato com leitura rapida.',
  },
  navLinks: [
    { label: 'Sobre', href: '#about' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Contato', href: '#contact' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Email', href: 'mailto:email@exemplo.com' },
  ],
  about: [
    'Sou uma pessoa desenvolvedora frontend com foco em criar experiencias web simples de usar, bem estruturadas e faceis de manter.',
    'Gosto de transformar requisitos em telas objetivas, com componentes reutilizaveis, boa responsividade e atencao aos detalhes de interacao.',
  ],
  current: 'Disponivel para oportunidades frontend, freelas e colaboracoes em produtos digitais.',
  skills: [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Vite',
    'Design Systems',
    'Acessibilidade',
    'Responsive UI',
    'Git',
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
