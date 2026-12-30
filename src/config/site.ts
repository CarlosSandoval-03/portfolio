export const site = {
  name: 'Carlos Sandoval',
  role: 'Desarrollador de software',
  location: 'Bogotá, Colombia',
  description:
    'Carlos Sandoval, desarrollador de software en Bogotá. Ingeniero de calidad en Electronic Arts y desarrollador backend de BetterCampus.',
  locale: 'es',
  repositoryUrl: 'https://github.com/CarlosSandoval-03/portfolio',
} as const;

export const navigation = [
  { label: 'Proyectos', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Sobre mí', href: '/about' },
] as const;

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/CarlosSandoval-03' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/csandovalc/' },
] as const;
