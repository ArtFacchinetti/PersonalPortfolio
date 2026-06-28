import heroImage from './assets/hero.png'
import type { PortfolioData } from './data-types'

export const portfolioEn = {
  owner: {
    name: 'Arthur Facchinetti',
    role: 'Full Stack Developer',
    email: 'arthurfacchinetti10@gmail.com',
    languages: 'Portuguese, English',
    headline: 'Building my path in the tech world.',
    summary: 'A portfolio of my web development projects.',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ArtFacchinetti' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Email', href: 'mailto:arthurfacchinetti10@gmail.com' },
  ],
  about: [
    'I am a full stack developer focused on UX/UI, responsiveness, and loading performance. I build reliable, secure, and well-documented APIs. I also plan, configure, and manage relational and non-relational databases.',
    'I enjoy understanding how things work and creating from that knowledge as I grow into a skilled technology professional.',
  ],
  skills: ['React', 'TypeScript', 'UX/UI', 'PostgreSQL', 'MongoDB'],
  projects: [
    {
      title: 'Product Dashboard',
      description:
        'A responsive interface for tracking metrics, statuses, and important actions in one seamless flow.',
      stack: ['React', 'TypeScript', 'Tailwind'],
      href: '#',
      repo: '#',
      image: heroImage,
      year: '2026',
    },
    {
      title: 'SaaS Landing Page',
      description:
        'A focused page designed to present the value proposition, pricing plans, and conversion call to action.',
      stack: ['React', 'Tailwind', 'Vite'],
      href: '#',
      repo: '#',
      year: '2026',
    },
    {
      title: 'Component Library',
      description:
        'A set of reusable components with consistent visual patterns, states, and variants.',
      stack: ['TypeScript', 'CSS', 'A11y'],
      href: '#',
      repo: '#',
      year: '2025',
    },
  ],
  labels: {
    navAria: 'Main navigation',
    languageToggle: 'Change language to Portuguese',
    languageCode: 'PT',
    lightModeToggle: 'Switch to light mode',
    darkModeToggle: 'Switch to dark mode',
    contactCta: 'Get in touch',
    projectsCta: 'View projects',
    languages: 'Languages',
    aboutEyebrow: 'About',
    aboutTitle: 'Who I am and how I can help.',
    skillsAria: 'Technologies and areas of expertise',
    projectsEyebrow: 'Projects',
    projectsTitle: 'See what I have built, independently and with teams.',
    projectStackAria: 'Technologies used in',
    preview: 'Preview',
    repository: 'Repository',
    contactEyebrow: 'Contact',
    contactTitle: 'Get in touch — I will reply as soon as possible!',
  },
} satisfies PortfolioData
