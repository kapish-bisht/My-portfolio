import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { portfolio, projects, systems } from './data/content'

const navigation = [
  { id: 'about', label: 'Summary' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'playground', label: 'Playground' },
  { id: 'contact', label: 'Contact' },
]

function Loader() {
  const skipButton = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(
    () => !sessionStorage.getItem('portfolio-loader-seen'),
  )
  const [progress, setProgress] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!visible) return

    sessionStorage.setItem('portfolio-loader-seen', 'true')
    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const nextProgress = Math.min(100, Math.floor(((Date.now() - startedAt) / 2900) * 100))
      setProgress(nextProgress)
      if (nextProgress === 100) {
        window.clearInterval(timer)
        setVisible(false)
      }
    }, 25)

    return () => window.clearInterval(timer)
  }, [visible])

  useEffect(() => {
    if (visible) skipButton.current?.focus()
  }, [visible])

  const skip = () => {
    sessionStorage.setItem('portfolio-loader-seen', 'true')
    setVisible(false)
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') skip()
    if (event.key === 'Tab') {
      event.preventDefault()
      skipButton.current?.focus()
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          role="dialog"
          aria-modal="true"
          aria-label="Loading Kapish Bisht's portfolio"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.1 }}
        >
          <div className="loader-top">
            <a className="wordmark" href="#top" aria-label="Kapish Bisht, home">
              KB<span>.</span>
            </a>
            <button ref={skipButton} className="button button-outline loader-skip" onClick={skip}>
              Skip
            </button>
          </div>
          <div className="loader-content">
            <p className="eyebrow">PORTFOLIO / {portfolio.name.toUpperCase()}</p>
            <p className="loader-name">{portfolio.name}</p>
            <div
              className="loader-track"
              role="progressbar"
              aria-label="Loading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <motion.span
                animate={{ width: `${progress}%` }}
                transition={{ duration: reduceMotion ? 0 : 0.04, ease: 'linear' }}
              />
            </div>
            <p className="loader-progress">
              LOADING <span>{String(progress).padStart(3, '0')}%</span>
            </p>
          </div>
          <span className="loader-caption">WEB DEVELOPMENT / INDIA</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <motion.h2
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  external?: boolean
}) {
  return (
    <a
      className={`button button-${variant}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>
}

function SiteHeader({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Kapish Bisht, home">
        KB<span>.</span>
      </a>
      <nav
        className={`primary-nav${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-contact" href="#contact">
        Get in touch <span aria-hidden="true">↗</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
    >
      <a
        className="project-image-link"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${project.title} live website`}
      >
        <img
          className="project-image"
          src={project.image}
          alt={`${project.title} website preview`}
          width="1108"
          height="660"
          loading="lazy"
          decoding="async"
        />
        <span className="image-link-label">VIEW LIVE <span aria-hidden="true">↗</span></span>
      </a>
      <div className="project-card-content">
        <p className="project-kicker">
          <span>0{index + 1}</span> / {project.category}
        </p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-list" aria-label={`${project.title} technologies`}>
          {project.stack.map((item) => <Tag key={item}>{item}</Tag>)}
        </div>
        <p className="project-contribution">
          <strong>Contribution</strong>
          {project.contribution}
        </p>
        {project.achievement && (
          <p className="project-achievement">
            <strong>Featured</strong>
            {project.achievement}
          </p>
        )}
        <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
          Visit live website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </motion.article>
  )
}

function PortfolioPage() {
  const [activeSection, setActiveSection] = useState('top')
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.36
      let current = 'top'
      for (const section of [{ id: 'top' }, ...navigation]) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= marker) current = section.id
      }
      setActiveSection(current)
    }

    const updateFromHash = () => {
      const id = window.location.hash.slice(1)
      if (id === 'top' || navigation.some((item) => item.id === id)) setActiveSection(id)
      else updateActiveSection()
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('hashchange', updateFromHash)
    updateActiveSection()

    if (window.location.hash) requestAnimationFrame(updateFromHash)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('hashchange', updateFromHash)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
        aria-hidden="true"
      />
      <SiteHeader activeSection={activeSection} />
      <main>
        <section className="hero section" id="top">
          <div className="hero-inner content-width">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              <p className="eyebrow hero-eyebrow">
                {portfolio.location} <span aria-hidden="true">/</span> {portfolio.availability}
              </p>
              <h1>{portfolio.name}<span>.</span></h1>
              <p className="hero-role">{portfolio.role}</p>
              <p className="hero-summary">{portfolio.summary}</p>
              <div className="button-row">
                <ButtonLink href="#work">View projects <span aria-hidden="true">↗</span></ButtonLink>
                <ButtonLink href="#contact" variant="outline">Contact me <span aria-hidden="true">↗</span></ButtonLink>
              </div>
            </motion.div>
            <motion.div
              className="hero-aside"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              aria-hidden="true"
            >
              <span className="hero-monogram">K<span>B</span></span>
              <span className="hero-aside-caption">WEB / FULL-STACK</span>
              <span className="hero-aside-index">01 — 09</span>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </section>

        <section className="section section-tint" id="about">
          <div className="content-width">
            <SectionHeading eyebrow="01 / SUMMARY" title="A little about me." />
            <div className="summary-grid">
              <div className="summary-copy">
                {portfolio.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <dl className="facts-list">
                {portfolio.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="content-width">
            <SectionHeading
              eyebrow="02 / SKILLS"
              title="Tools for the work."
              description={portfolio.skillsIntro}
            />
            <div className="skills-grid">
              {systems.map((group, index) => (
                <motion.article
                  className="skill-card"
                  key={group.number}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.07 }}
                >
                  <p className="skill-card-index">{group.number}</p>
                  <h3>{group.name}</h3>
                  {group.note && <p className="skill-note">{group.note}</p>}
                  <div className="tag-list">
                    {group.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tint" id="experience">
          <div className="content-width">
            <SectionHeading eyebrow="03 / EXPERIENCE" title="Work in practice." />
            <div className="experience-layout">
              <div className="timeline" aria-hidden="true">
                <svg viewBox="0 0 24 420" preserveAspectRatio="none">
                  <motion.path
                    d="M 12 0 V 420"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduceMotion ? 0 : 1.2, ease: 'easeInOut' }}
                  />
                </svg>
                <span className="timeline-marker" />
              </div>
              <article className="experience-card">
                <div className="experience-heading">
                  <div>
                    <p className="eyebrow">{portfolio.experience.period}</p>
                    <h3>{portfolio.experience.role}</h3>
                    <p className="experience-company">{portfolio.experience.company}</p>
                  </div>
                  <span className="current-badge">Current role</span>
                </div>
                <p className="experience-summary">{portfolio.experience.summary}</p>
                <ul className="responsibility-list">
                  {portfolio.experience.responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="achievement-callout">
                  <p className="eyebrow">FEATURED ACHIEVEMENT</p>
                  <p>{portfolio.experience.achievement}</p>
                  <a href={portfolio.experience.link} target="_blank" rel="noreferrer">
                    View company website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="content-width">
            <SectionHeading
              eyebrow="04 / SELECTED PROJECTS"
              title="Work worth sharing."
              description="A selection of websites and web applications, with each project's scope and contribution clearly described."
            />
            <div className="projects-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tint" id="education">
          <div className="content-width">
            <SectionHeading eyebrow="05 / EDUCATION" title="Learning continues." />
            <article className="education-card">
              <span className="education-year">{portfolio.education.period}</span>
              <div>
                <p className="eyebrow">{portfolio.education.mode}</p>
                <h3>{portfolio.education.degree}</h3>
                <p>{portfolio.education.institution}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="achievements">
          <div className="content-width">
            <SectionHeading eyebrow="06 / ACHIEVEMENTS" title="Built from the ground up." />
            <article className="achievement-card">
              <span className="achievement-index">01</span>
              <div>
                <p className="eyebrow">{portfolio.achievement.label}</p>
                <h3>{portfolio.achievement.title}</h3>
                <p>{portfolio.achievement.description}</p>
                <a className="text-link" href={portfolio.achievement.link} target="_blank" rel="noreferrer">
                  Visit NAM Software Solutions <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section section-tint" id="playground">
          <div className="content-width">
            <SectionHeading
              eyebrow="07 / PLAYGROUND"
              title="Where curiosity meets interface."
              description="Small experiments in interaction and typography."
            />
            <div className="playground-grid">
              {portfolio.experiments.map((experiment, index) => (
                <article className={`playground-card playground-card-${index + 1}`} key={experiment.title}>
                  <div className="experiment-art" aria-hidden="true">
                    {index === 0 ? <span className="ink-orb" /> : <span className="type-specimen">Aa</span>}
                  </div>
                  <p className="eyebrow">0{index + 1} / EXPERIMENT</p>
                  <h3>{experiment.title}</h3>
                  <p>{experiment.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="content-width">
            <SectionHeading eyebrow="08 / CONTACT" title="Let's build something useful." />
            <div className="contact-layout">
              <p>{portfolio.contact.intro}</p>
              <div className="contact-links">
                <a className="contact-email" href={`mailto:${portfolio.contact.email}`}>
                  <span>Email</span>
                  <strong>{portfolio.contact.email}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="contact-social" href={portfolio.contact.github} target="_blank" rel="noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="content-width">
          <a className="wordmark" href="#top" aria-label="Back to top">KB<span>.</span></a>
          <p>{portfolio.name} <span>/</span> {portfolio.role}</p>
          <a href="#top" className="back-to-top">Back to top ↑</a>
        </div>
      </footer>
      <Loader />
    </MotionConfig>
  )
}

export default function CreativePortfolio() {
  return <PortfolioPage />
}
