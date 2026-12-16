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

function Loader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('kapish-loader-seen'))
  const [progress, setProgress] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!visible) return
    if (reduceMotion) {
      setProgress(100)
      setVisible(false)
      sessionStorage.setItem('kapish-loader-seen', 'true')
      return
    }

    sessionStorage.setItem('kapish-loader-seen', 'true')
    const started = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const next = Math.min(100, Math.floor(((now - started) / 900) * 100))
      setProgress(next)
      if (next < 100) frame = requestAnimationFrame(tick)
      else setTimeout(() => setVisible(false), 180)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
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
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-label="Loading portfolio"
        >
          <button className="loader-skip" type="button" onClick={() => setVisible(false)}>SKIP [ESC]</button>
          <div className="loader-mark">KAPISH<span>.</span></div>
          <div className="loader-meta">
            <span>CREATIVE DEVELOPER</span>
            <strong>{String(progress).padStart(3, '0')}%</strong>
          </div>
          <div className="loader-track"><motion.i animate={{ scaleX: progress / 100 }} /></div>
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
      <motion.a
        className="project-browser"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${project.title}`}
        initial={reduceMotion ? false : { clipPath: isEven ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
        whileInView={{ clipPath: 'inset(0 0 0 0)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="browser-bar"><i /><i /><i /><span>{project.href.replace('https://', '')}</span></div>
        <img src={project.image} alt={`${project.title} website preview`} width="1108" height="660" loading="lazy" />
        <b>VIEW LIVE ↗</b>
      </motion.a>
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
