export type Project = {
  id: string
  title: string
  category: string
  description: string
  stack: string[]
  contribution: string
  achievement?: string
  href: string
}

export const projects: Project[] = [
  {
    id: '01', title: 'Four Clover', category: 'Full-Stack E-Commerce Platform',
    description: 'A multi-vendor marketplace concept shaped around independent labels, editorial presentation, and a premium fashion-commerce experience.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript'],
    contribution: 'Developed the frontend and backend, with a focus on the marketplace experience.',
    href: 'https://fourclover-sigma.vercel.app/',
  },
  {
    id: '02', title: 'NAM Software Solutions', category: 'Business Website / Digital Engineering Studio',
    description: 'A business website presenting software development, digital products, and AI automation services.',
    stack: ['Angular', 'TypeScript', 'SCSS'],
    contribution: 'Independently developed the project and implemented its frontend, technical SEO, metadata, canonical URLs, robots.txt, and sitemap.',
    achievement: 'Independently developed the NAM Software Solutions website, including its SEO implementation.',
    href: 'https://www.namsoftwares.in/',
  },
  {
    id: '03', title: 'Coffee & Bites', category: 'Restaurant / Food Business Website',
    description: 'A website for a restaurant and food business.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    contribution: 'Independently developed the complete website.',
    href: 'https://coffeandbites.vercel.app/',
  },
]

export const systems = [
  { name: 'JavaScript', group: 'LANGUAGES' },
  { name: 'TypeScript', group: 'LANGUAGES' },
  { name: 'HTML5', group: 'FRONTEND' },
  { name: 'CSS3', group: 'FRONTEND' },
  { name: 'SCSS', group: 'FRONTEND' },
  { name: 'React', group: 'FRONTEND' },
  { name: 'Angular', group: 'FRONTEND' },
  { name: 'Node.js', group: 'BACKEND' },
  { name: 'Express.js', group: 'BACKEND' },
  { name: 'MongoDB', group: 'BACKEND' },
  { name: 'Git', group: 'TOOLS' },
  { name: 'GitHub', group: 'TOOLS' },
  { name: 'SEO', group: 'TOOLS' },
]
