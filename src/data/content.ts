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
  {
    number: '01',
    name: 'FULL-STACK ECOSYSTEMS',
    note: 'MERN project work · MEAN in development',
    featured: true,
    skills: ['MERN Stack', 'MEAN Stack'],
  },
  {
    number: '02',
    name: 'FRONTEND ENGINEERING',
    skills: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    number: '03',
    name: 'CREATIVE FRONTEND & UI ENGINEERING',
    note: 'Design-minded implementation · engineering-led practice',
    featured: true,
    skills: [
      'Creative Web Development', 'UI Engineering', 'Responsive Web Design',
      'Interactive Interfaces', 'Motion & Animation', 'Micro-interactions',
      'Design Systems', 'Visual Hierarchy', 'Modern UI Implementation',
      'Scroll-based Experiences', 'Frontend Performance Optimization',
    ],
  },
  {
    number: '04',
    name: 'BACKEND & DATABASES',
    skills: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    number: '05',
    name: 'AI & EMERGING TECHNOLOGIES',
    note: 'Exploring · growing capabilities',
    emerging: true,
    skills: [
      'Generative AI Fundamentals', 'Large Language Models (LLMs)', 'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)', 'AI API Integration',
      'AI-assisted Development', 'AI Workflow Automation',
    ],
  },
  {
    number: '06',
    name: 'TOOLS & WORKFLOW',
    skills: ['Git', 'GitHub', 'SEO', 'Vercel'],
  },
]
