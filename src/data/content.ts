export type Project = {
  id: string
  title: string
  category: string
  description: string
  stack: string[]
  contribution: string
  achievement?: string
  href: string
  image: string
}

export const portfolio = {
  name: 'Kapish Bisht',
  role: 'Junior Web Developer · Full-Stack Developer',
  location: 'India',
  availability: 'Available for opportunities',
  summary: 'Building responsive interfaces and dependable full-stack experiences.',
  bio: [
    'I’m a web developer focused on building responsive interfaces and maintaining useful, consistent websites. My work spans frontend development and full-stack projects, with a practical approach to improving existing experiences.',
    'At NAM Software Solutions, I develop and maintain web experiences from frontend implementation through deployment considerations. I enjoy taking a project from its interface through to the underlying application, and paying attention to the details that keep a website clear and dependable.',
  ],
  facts: [
    { label: 'Role', value: 'Junior Web Developer · Full-Stack Developer' },
    { label: 'Experience', value: '2+ years' },
    { label: 'Company', value: 'NAM Software Solutions' },
    { label: 'Since', value: 'April 2024' },
  ],
  skillsIntro: 'I build across the application, then refine the interface: clear hierarchy, responsive behavior, and thoughtful details. I’m also expanding into AI and intelligent application workflows.',
  experience: {
    role: 'Junior Web Developer',
    company: 'NAM Software Solutions',
    period: 'April 2024 — Present',
    summary: 'Professional experience in frontend development and website maintenance.',
    responsibilities: [
      'Develop frontend websites and responsive interfaces.',
      'Maintain websites and improve existing functionality.',
      'Fix website issues and help maintain quality and consistency.',
    ],
    achievement: 'Independently developed the NAM Software Solutions website, including its SEO implementation.',
    link: 'https://www.namsoftwares.in/',
  },
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Lovely Professional University',
    mode: 'Distance education',
    period: '2024 — 2027 (Expected)',
  },
  achievement: {
    label: 'NAM SOFTWARE SOLUTIONS',
    title: 'Independently developed the company website.',
    description: 'Built the NAM Software Solutions website, including its SEO implementation.',
    link: 'https://www.namsoftwares.in/',
  },
  experiments: [
    {
      title: 'Liquid signal',
      description: 'An interactive mark that bends gently around your presence.',
    },
    {
      title: 'Variable type',
      description: 'A typography experiment: hover the letterform to explore its movement.',
    },
  ],
  contact: {
    intro: 'Open to a conversation about web development.',
    email: 'kapishhexe@gmail.com',
    github: 'https://github.com/kapish-bisht',
    linkedin: 'https://www.linkedin.com/in/kapish-bisht-6678a3342/',
  },
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Four Clover',
    category: 'Full-Stack E-Commerce Platform',
    description: 'A multi-vendor marketplace concept shaped around independent labels, editorial presentation, and a premium fashion-commerce experience.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript'],
    contribution: 'Developed the frontend and backend, with a focus on the marketplace experience.',
    href: 'https://fourclover-sigma.vercel.app/',
    image: '/previews/four-clover.jpg',
  },
  {
    id: '02',
    title: 'NAM Software Solutions',
    category: 'Business Website / Digital Engineering Studio',
    description: 'A business website presenting software development, digital products, and AI automation services.',
    stack: ['Angular', 'TypeScript', 'SCSS'],
    contribution: 'Independently developed the project and implemented its frontend, technical SEO, metadata, canonical URLs, robots.txt, and sitemap.',
    achievement: 'Independently developed the NAM Software Solutions website, including its SEO implementation.',
    href: 'https://www.namsoftwares.in/',
    image: '/previews/nam-software.jpg',
  },
  {
    id: '03',
    title: 'Coffee & Bites',
    category: 'Restaurant / Food Business Website',
    description: 'A website for a restaurant and food business.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    contribution: 'Independently developed the complete website.',
    href: 'https://coffeandbites.vercel.app/',
    image: '/previews/coffee-bites.jpg',
  },
]

export const systems = [
  {
    number: '01',
    name: 'Full-Stack Ecosystems',
    note: 'MERN project work · MEAN in development',
    skills: ['MERN Stack', 'MEAN Stack'],
  },
  {
    number: '02',
    name: 'Frontend Engineering',
    skills: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    number: '03',
    name: 'Creative Frontend & UI Engineering',
    note: 'Design-minded implementation · engineering-led practice',
    skills: [
      'Creative Web Development',
      'UI Engineering',
      'Responsive Web Design',
      'Interactive Interfaces',
      'Motion & Animation',
      'Micro-interactions',
      'Design Systems',
      'Visual Hierarchy',
      'Modern UI Implementation',
      'Scroll-based Experiences',
      'Frontend Performance Optimization',
    ],
  },
  {
    number: '04',
    name: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    number: '05',
    name: 'AI & Emerging Technologies',
    note: 'Exploring · growing capabilities',
    skills: [
      'Generative AI Fundamentals',
      'Large Language Models (LLMs)',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
      'AI API Integration',
      'AI-assisted Development',
      'AI Workflow Automation',
    ],
  },
  {
    number: '06',
    name: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'SEO', 'Vercel'],
  },
]
