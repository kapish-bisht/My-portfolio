import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { portfolio, projects, systems } from './data/content'

const navigation = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const MIN_LOADER_DURATION_MS = 3000

const loaderWordVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
}

function Loader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!visible) return
    if (reduceMotion) {
      setProgress(100)
      const timeout = window.setTimeout(() => setVisible(false), MIN_LOADER_DURATION_MS)
      return () => window.clearTimeout(timeout)
    }

    const started = performance.now()
    let frame = 0
    let timeout = 0
    const tick = (now: number) => {
      const next = Math.min(100, Math.floor(((now - started) / MIN_LOADER_DURATION_MS) * 100))
      setProgress(next)
      if (next < 100) frame = requestAnimationFrame(tick)
      else timeout = window.setTimeout(() => setVisible(false), 180)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }
  }, [visible, reduceMotion])

  useEffect(() => {
    const skip = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && visible) setVisible(false)
    }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          initial={false}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio opening sequence"
        >
          <div className="loader-topline">
            <span>PORTFOLIO / {new Date().getFullYear()}</span>
            <span>FULL-STACK × CREATIVE DEVELOPMENT</span>
            <button className="loader-skip" type="button" onClick={() => setVisible(false)}>SKIP <kbd>ESC</kbd></button>
          </div>
          <div className="loader-marquee" aria-hidden="true">
            <div><span>DESIGN / BUILD / REPEAT ✳ </span><span>DESIGN / BUILD / REPEAT ✳ </span></div>
          </div>
          <div className="loader-stage">
            <div className="loader-copy">
              <p className="loader-kicker"><span>01</span> DIGITAL THINGS, BUILT WITH INTENT</p>
              <motion.h1
                className="loader-name"
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                variants={{ visible: { transition: { delayChildren: 0.12, staggerChildren: 0.1 } } }}
                aria-label="Kapish Bisht"
              >
                <motion.span variants={loaderWordVariants}>KAPISH</motion.span>
                <motion.span className="loader-name-outline" variants={loaderWordVariants}>BISHT<span>.</span></motion.span>
              </motion.h1>
              <motion.p
                className="loader-statement"
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                variants={{ visible: { transition: { delayChildren: 0.65, staggerChildren: 0.075 } } }}
                aria-label="PEOPLE KNOWS IM A JACK OF ALL TRADES."
              >
                <span className="loader-statement-line" aria-hidden="true">
                  {['PEOPLE', 'KNOWS', 'IM', 'A'].map((word) => <motion.span key={word} variants={loaderWordVariants}>{word}</motion.span>)}
                </span>
                <span className="loader-statement-line loader-statement-highlight" aria-hidden="true">
                  {['JACK', 'OF', 'ALL', 'TRADES.'].map((word) => <motion.span key={word} variants={loaderWordVariants}>{word}</motion.span>)}
                </span>
              </motion.p>
            </div>
            <motion.div
              className="loader-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.78, rotate: -9 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 420 265" fill="none">
                <path d="M210 8 232 38 269 19 275 56 314 55 304 91 341 108 316 136 341 164 304 181 314 218 275 217 269 254 232 235 210 265 188 235 151 254 145 217 106 218 116 181 79 164 104 136 79 108 116 91 106 55 145 56 151 19 188 38 210 8Z" fill="#FFE616" stroke="#0D0A08" strokeWidth="6"/>
                <path d="M120 63H298V179H120z" fill="#FBF8F0" stroke="#0D0A08" strokeWidth="7"/>
                <path d="M132 76H286V161H132z" fill="#DC1E14" stroke="#0D0A08" strokeWidth="4"/>
                <path d="m169 101-17 17 17 17m52-34 17 17-17 17m-12-43-15 52" stroke="#FFE616" strokeWidth="8" strokeLinecap="square" strokeLinejoin="miter"/>
                <path d="M104 185h210l-19 27H123z" fill="#FBF8F0" stroke="#0D0A08" strokeWidth="6" strokeLinejoin="round"/>
                <path d="M63 93 47 157l21-10 13 22 12-7-13-22 22-4-39-43Z" fill="#DC1E14" stroke="#0D0A08" strokeWidth="5" strokeLinejoin="round"/>
                <path d="m340 58 8 15 16 2-12 11 3 16-15-8-14 8 3-16-12-11 16-2 7-15Z" fill="#FBF8F0" stroke="#0D0A08" strokeWidth="4"/>
                <circle cx="353" cy="188" r="15" fill="#DC1E14" stroke="#0D0A08" strokeWidth="5"/>
                <path d="M344 188h18m-9-9v18" stroke="#FFE616" strokeWidth="4"/>
              </svg>
              <span className="loader-art-label">IDEA → INTERFACE → IMPACT</span>
            </motion.div>
          </div>
          <div className="loader-footer">
            <div className="loader-meta">
              <span>OPENING SEQUENCE</span>
              <strong>{String(progress).padStart(3, '0')}%</strong>
            </div>
            <div
              className="loader-track"
              role="progressbar"
              aria-label="Opening sequence progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <motion.i animate={{ scaleX: progress / 100 }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="header-mark" href="#top" aria-label="Back to top">
        <b>KB</b><i>.</i>
      </a>
      <nav className={`primary-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
        {navigation.slice(1).map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">LET'S TALK <span>↗</span></a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span />
      </button>
    </header>
  )
}

function Ticker({ reverse = false }: { reverse?: boolean }) {
  const text = 'CREATIVE DEVELOPMENT ✦ FULL-STACK ENGINEERING ✦ DESIGN MEETS TECHNOLOGY ✦ PIXELS TO PRODUCTION ✦ '
  return (
    <div className={`ticker ${reverse ? 'ticker-reverse' : ''}`} aria-label="Services ticker">
      <div className="ticker-track">
        <span>{text}</span><span aria-hidden="true">{text}</span>
      </div>
    </div>
  )
}

function ProjectShowcase({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const reduceMotion = useReducedMotion()
  const isEven = index % 2 === 1
  return (
    <motion.article
      className={`project-showcase ${isEven ? 'project-reverse' : ''}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.5 }}
    >
      <div className="project-number">0{index + 1}</div>
      <a
        className="project-browser"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${project.title}`}
      >
        <div className="browser-bar"><i /><i /><i /><span>{project.href.replace('https://', '')}</span></div>
        <img src={project.image} alt={`${project.title} website preview`} width="1108" height="660" loading="lazy" />
        <b>VIEW LIVE ↗</b>
      </a>
      <div className="project-info">
        <p className="meta-label">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags" aria-label="Technology stack">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-actions">
          <a href={project.href} target="_blank" rel="noreferrer">LAUNCH PROJECT <span>↗</span></a>
        </div>
      </div>
    </motion.article>
  )
}

export default function CreativePortfolio() {
  const [active, setActive] = useState('top')
  const reduceMotion = useReducedMotion()
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const statementX = useTransform(scrollYProgress, [0.5, 0.75], ['8%', '-15%'])

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.38
      let current = 'top'
      for (const item of navigation) {
        const element = document.getElementById(item.id)
        const rect = element?.getBoundingClientRect()
        if (rect && rect.top <= marker) current = item.id
      }
      setActive(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return
    let frame = 0
    let x = -100
    let y = -100
    const move = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        if (cursorDotRef.current) cursorDotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        frame = 0
      })
    }
    const enter = () => cursorRef.current?.classList.add('active')
    const leave = () => cursorRef.current?.classList.remove('active')
    window.addEventListener('mousemove', move, { passive: true })
    const controls = document.querySelectorAll('a, button')
    controls.forEach((element) => {
      element.addEventListener('mouseenter', enter)
      element.addEventListener('mouseleave', leave)
    })
    return () => {
      window.removeEventListener('mousemove', move)
      controls.forEach((element) => {
        element.removeEventListener('mouseenter', enter)
        element.removeEventListener('mouseleave', leave)
      })
      cancelAnimationFrame(frame)
    }
  }, [reduceMotion])

  const orderedProjects = [
    projects.find((project) => project.id === '02')!,
    projects.find((project) => project.id === '03')!,
    projects.find((project) => project.id === '01')!,
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span>OPEN</span></div>
      <div ref={cursorDotRef} className="cursor-dot" aria-hidden="true" />
      <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
      <Header active={active} />
      <main>
        <section className="hero" id="top">
          <div className="hero-grid">
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
              FULL-STACK DEVELOPER / CREATIVE DEVELOPER
            </motion.p>
            <motion.h1
              initial={reduceMotion ? false : { y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>KAPISH</span>
              <em>BISHT</em>
            </motion.h1>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-sun"><span>KB</span></div>
              <div className="hero-sticker">FRONTEND<br />× FULL-STACK</div>
              <div className="hero-code">{'{ CODE }'}<b>→</b>{'< CREATE />'}</div>
            </div>
            <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
              <p>BUILDING DIGITAL THINGS THAT<br /><strong>REFUSE TO LOOK ORDINARY.</strong></p>
              <div className="hero-actions">
                <a href="#work">EXPLORE MY WORK <span>↓</span></a>
                <a href="#contact" className="outline">LET'S CONNECT <span>↗</span></a>
              </div>
            </motion.div>
          </div>
        </section>

        <Ticker />

        <section className="about section-cream" id="about">
          <div className="section-shell">
            <p className="section-index">01 / ABOUT</p>
            <Reveal>
              <h2>I BUILD DIGITAL PRODUCTS THAT FEEL <mark>CLEAR</mark>, HUMAN &amp; MEMORABLE.</h2>
            </Reveal>
            <div className="about-grid">
              <div className="about-copy">
                {portfolio.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="about-profile">
                <div className="profile-art" aria-hidden="true">
                  <span className="profile-monogram">KB</span>
                  <span className="profile-badge">OPEN TO<br />OPPORTUNITIES</span>
                </div>
                <dl>
                  {portfolio.facts.map((fact) => (
                    <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="education-line">
              <span>{portfolio.education.period}</span>
              <strong>{portfolio.education.degree}</strong>
              <span>{portfolio.education.institution}</span>
            </div>
          </div>
        </section>

        <section className="skills section-red" id="skills">
          <div className="section-shell">
            <p className="section-index">02 / TECHNICAL SKILLS</p>
            <div className="skills-heading">
              <h2>MY DIGITAL<br />TOOLKIT.</h2>
              <p>{portfolio.skillsIntro}</p>
            </div>
            <div className="skills-grid">
              {systems.map((group, index) => (
                <Reveal className="skill-panel" key={group.number}>
                  <div className="skill-panel-top"><span>0{index + 1}</span><i>+</i></div>
                  <h3>{group.name}</h3>
                  {group.note && <p className="skill-note">{group.note}</p>}
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="work-heading">
            <p className="section-index">03 / SELECTED PROJECTS</p>
            <h2>WORK WITH<br /><span>A POINT OF VIEW.</span></h2>
          </div>
          <div className="projects-list">
            {orderedProjects.map((project, index) => <ProjectShowcase key={project.id} project={project} index={index} />)}
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="section-shell">
            <p className="section-index">04 / EXPERIENCE</p>
            <div className="experience-layout">
              <div className="experience-date">
                <span>START</span>
                <strong>2024</strong>
                <i />
                <span>{portfolio.experience.period.split('—')[1]}</span>
              </div>
              <Reveal className="experience-copy">
                <p className="meta-label">NAM SOFTWARE SOLUTIONS</p>
                <h2>{portfolio.experience.role}</h2>
                <p className="experience-summary">{portfolio.experience.summary}</p>
                <ul>
                  {portfolio.experience.responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a href={portfolio.experience.link} target="_blank" rel="noreferrer">VIEW COMPANY SITE <span>↗</span></a>
              </Reveal>
            </div>
          </div>
        </section>

        <Ticker reverse />

        <section className="statement">
          <motion.div className="statement-word" style={{ x: reduceMotion ? 0 : statementX }} aria-hidden="true">
            MATTER MATTER MATTER
          </motion.div>
          <div className="statement-copy">
            <div className="statement-shape" aria-hidden="true"><span>GOOD</span></div>
            <Reveal>
              <p>GOOD DEVELOPMENT ISN'T JUST ABOUT MAKING IT WORK.</p>
              <h2>IT'S ABOUT MAKING IT <em>MATTER.</em></h2>
            </Reveal>
          </div>
        </section>

        <section className="approach">
          <div className="section-shell">
            <p className="section-index">05 / HOW I WORK</p>
            <h2 className="approach-title">FROM IDEA<br />TO <span>INTERFACE.</span></h2>
            <div className="approach-grid">
              {[
                ['01', 'DESIGN-CONSCIOUS', 'Thoughtful hierarchy, visual clarity, and interfaces with a distinct point of view.'],
                ['02', 'FULL-STACK THINKING', 'Understanding the complete product from responsive frontend to application backend.'],
                ['03', 'PERFORMANCE', 'Lean implementation, optimized assets, and attention to loading and interaction quality.'],
                ['04', 'CONTINUOUSLY LEARNING', 'Experimenting with modern technologies, AI workflows, and better ways to build.'],
              ].map(([number, title, copy]) => (
                <Reveal className="approach-item" key={number}>
                  <span>{number}</span><h3>{title}</h3><p>{copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-shell">
            <p className="section-index">06 / CONTACT</p>
            <h2>HAVE SOMETHING<br /><span>INTERESTING</span> TO BUILD?</h2>
            <a className="contact-email" href={`mailto:${portfolio.contact.email}`}>
              <span>EMAIL ME</span>
              <strong>{portfolio.contact.email}</strong>
              <i>↗</i>
            </a>
            <div className="contact-socials">
              <a href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a>
              <a href={portfolio.contact.github} target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <p>CREATIVE DEVELOPMENT<br />&amp; FULL-STACK ENGINEERING</p>
          <a href="#top" className="back-top">BACK TO TOP ↑</a>
        </div>
        <div className="footer-name" aria-label="Kapish Bisht">KAPISH BISHT</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} KAPISH BISHT</span>
          <span>DESIGNED WITH INTENT / BUILT WITH CODE</span>
        </div>
      </footer>
      <Loader />
    </MotionConfig>
  )
}
