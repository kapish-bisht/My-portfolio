import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { projects, systems, type Project } from './data/content'

const nav = [
  ['01', 'INTRO', 'core'], ['02', 'ABOUT', 'about'], ['03', 'EXPERIENCE', 'experience'],
  ['04', 'SKILLS', 'skills'], ['05', 'PROJECTS', 'work'], ['06', 'EDUCATION', 'education'], ['07', 'CONTACT', 'contact'],
]

function Mark({ className = '' }: { className?: string }) {
  return <span className={`brand ${className}`}>BUILD<span>//</span></span>
}

function ProjectPreview({ project }: { project: Project }) {
  const previewText = project.id === '01' ? 'FOUR / CLOVER' : project.id === '02' ? 'NAM / DIGITAL' : 'COFFEE & BITES'
  const previewNote = project.id === '01' ? 'INDEPENDENT LABELS' : project.id === '02' ? 'SOFTWARE / STUDIO' : 'A PLACE TO GATHER'
  return <div className={`project-preview preview-${project.id}`} aria-hidden="true">
    <div className="preview-chrome"><span /><span /><span /><i>{project.href.replace('https://', '').replace('www.', '').replace(/\/$/, '')}</i></div>
    <div className="preview-composition"><span className="preview-kicker">{project.category}</span><strong>{previewText}</strong><div className="preview-art"><i /><i /><i /><b>{project.id}</b></div><span className="preview-note">{previewNote}<i>↗</i></span></div>
    <div className="preview-edge"><span>WEB / {project.id}</span><span>BUILD//</span></div>
  </div>
}

function Header({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (id: string) => { onNavigate(id); setMenuOpen(false) }
  return <>
    <header className="mobile-header"><button className="brand-button" onClick={() => navigate('core')} aria-label="BUILD home"><Mark /></button><span className="online"><i /> AVAILABLE</span><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>MENU <span>{menuOpen ? '×' : '+'}</span></button></header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
      {nav.map(([n, label, id]) => <button key={id} onClick={() => navigate(id)} aria-current={active === id ? 'location' : undefined}><small>{n}</small>{label}<span>↗</span></button>)}
    </motion.div>}</AnimatePresence>
    <aside className="rail">
      <button className="brand-button rail-brand" onClick={() => navigate('core')}><Mark /></button><div className="rail-rule" />
      <nav aria-label="Portfolio sections">{nav.map(([n, label, id]) => <button key={id} className={`rail-link ${active === id ? 'is-active' : ''}`} onClick={() => navigate(id)} aria-current={active === id ? 'location' : undefined}><span className="rail-number">{n}</span><span className="rail-label">{label}</span><span className="rail-arrow">↗</span><i /></button>)}</nav>
      <div className="rail-bottom"><div className="online"><i /> AVAILABLE</div><span className="version">KAPISH BISHT<br />DEVELOPER PORTFOLIO</span></div>
    </aside>
  </>
}

function ProjectDetail({ project, close }: { project: Project; close: () => void }) {
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', keydown); document.body.classList.add('has-overlay')
    return () => { window.removeEventListener('keydown', keydown); document.body.classList.remove('has-overlay') }
  }, [close])
  return <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
    <motion.article className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" initial={{ x: '8%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '8%', opacity: 0 }} transition={{ duration: .38 }}>
      <div className="detail-top"><span>BUILD// / PROJECT / {project.id}</span><button className="close-button" onClick={close} aria-label="Close project detail">CLOSE <b>×</b></button></div>
      <div className="detail-heading"><span className="eyebrow">{project.category}</span><h2 id="detail-title">{project.title}</h2><p>{project.description}</p><a className="project-live-link" href={project.href} target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <span>↗</span></a></div>
      <div className="detail-sections">
        <section className="detail-block"><div className="detail-label"><span>01</span>CONTRIBUTION</div><p>{project.contribution}</p></section>
        <section className="detail-block"><div className="detail-label"><span>02</span>TECHNOLOGY</div><p>{project.stack.join(' · ')}</p></section>
        {project.achievement && <section className="detail-block"><div className="detail-label"><span>03</span>FEATURED WORK</div><p>{project.achievement}</p></section>}
      </div>
      <div className="detail-footer"><span>SELECTED PROJECT / KAPISH BISHT</span><button onClick={close}>RETURN TO PROJECTS <span>↗</span></button></div>
    </motion.article>
  </motion.div>
}

function App() {
  const reduceMotion = useReducedMotion()
  const [booted, setBooted] = useState(false)
  const [bootVisible, setBootVisible] = useState(true)
  const [active, setActive] = useState('core')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const navigate = (id: string) => {
    const section = document.getElementById(id)
    if (!section) return
    setActive(id)
    if (window.location.hash !== `#${id}`) window.history.pushState({ section: id }, '', `#${id}`)
    const destination = section.querySelector('.section-topline') ?? section
    destination.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }
  useEffect(() => {
    const readyDelay = reduceMotion ? 0 : 1000
    const loaderDuration = reduceMotion ? 0 : 1500
    const timer = window.setTimeout(() => setBooted(true), readyDelay)
    const exitTimer = window.setTimeout(() => setBootVisible(false), loaderDuration)
    return () => { window.clearTimeout(timer); window.clearTimeout(exitTimer) }
  }, [reduceMotion])
  useEffect(() => {
    const sections = nav.map(([, , id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const updateFromHash = () => {
      const id = window.location.hash.slice(1)
      const target = sections.find((section) => section.id === id)
      if (!target) return
      setActive(id)
      const destination = target.querySelector('.section-topline') ?? target
      destination.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver((items) => {
      items.filter((item) => item.isIntersecting).forEach((item) => item.target.classList.add('entered'))
      const focusLine = window.innerHeight * .38
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top <= focusLine && rect.bottom > focusLine
      })
      if (current) setActive(current.id)
    }, { rootMargin: '-37% 0px -55% 0px', threshold: 0 }) : null
    sections.forEach((section) => observer ? observer.observe(section) : section.classList.add('entered'))
    window.addEventListener('hashchange', updateFromHash)
    window.addEventListener('popstate', updateFromHash)
    if (window.location.hash) requestAnimationFrame(updateFromHash)
    return () => { observer?.disconnect(); window.removeEventListener('hashchange', updateFromHash); window.removeEventListener('popstate', updateFromHash) }
  }, [])

  return <MotionConfig reducedMotion="user"><>
    <AnimatePresence>{bootVisible && <motion.div className="boot-screen" initial={{ opacity: 1 }} animate={{ opacity: booted ? 0 : 1 }} transition={{ duration: .35 }}><div className="boot-mark"><Mark /><span>01.0</span></div><div className="boot-content"><p>BUILD// / PORTFOLIO</p>{[['PROFILE', 'READY'], ['EXPERIENCE', 'READY'], ['PROJECTS', booted ? 'READY' : 'LOADING']].map(([label, status], i) => <motion.div className="boot-row" key={label} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: .3, delay: .08 + i * .07 }}><span>{label}</span><div className="boot-track"><motion.i initial={{ width: '0%' }} animate={{ width: booted ? '100%' : `${[100, 100, 68][i]}%` }} transition={{ duration: .4, delay: .08 + i * .07 }} /></div><span className="boot-state">{status}</span></motion.div>)}<button className="boot-enter" onClick={() => { setBooted(true); setBootVisible(false) }}>ENTER BUILD// <span>↗</span></button></div><span className="boot-coordinate">KAPISH BISHT / 01</span></motion.div>}</AnimatePresence>
    <Header active={active} onNavigate={navigate} />
    <main>
      <section className="core section-wrap" id="core">
        <div className="section-topline"><span>01 — INTRODUCTION</span><span>JUNIOR WEB DEVELOPER</span><span>INDIA</span></div>
        <div className="hero-layout"><div className="hero-copy"><p className="eyebrow">KAPISH BISHT <span>·</span> DEVELOPER PORTFOLIO</p><h1 className="hero-kinetic hero-name"><span className="hero-line">Kapish</span><span className="hero-line is-accent">Bisht.</span></h1><p className="hero-statement">JUNIOR WEB DEVELOPER <span>·</span> FULL-STACK DEVELOPER</p><div className="hero-bottom"><p>I build and maintain responsive web experiences, with care for the details that make them work.</p><button className="text-link" onClick={() => navigate('work')}>EXPLORE SELECTED WORK <span>↓</span></button></div></div>
          <aside className="hero-aside"><div className="system-stamp"><div className="stamp-top"><span>BUILD// PROFILE</span><span>RECORD / 01</span></div><div className="stamp-mark"><span>K</span><i /><span>01</span></div><div className="stamp-bottom"><span>FRONTEND</span><span>→</span><span>FULL-STACK</span></div></div><div className="status-block"><div className="status-title"><span>PROFILE STATUS</span><span className="online"><i /> AVAILABLE</span></div><div className="status-item"><span>CURRENT ROLE</span><strong>JUNIOR WEB DEVELOPER</strong></div><div className="status-item"><span>EXPERIENCE</span><strong>2+ YEARS</strong></div></div><p className="hero-aside-note">BUILD IT.<br />REFINE IT. SHIP IT.</p></aside></div>
        <div className="core-footer"><span>FRONTEND <b>·</b> FULL-STACK <b>·</b> WEB</span><span>SCROLL TO EXPLORE <i>↓</i></span></div>
      </section>

      <section className="profile section-wrap" id="about">
        <div className="section-topline"><span>02 — ABOUT</span><span>PROFILE / KAPISH BISHT</span><span>DEVELOPER</span></div>
        <div className="profile-layout"><div className="profile-title"><p className="eyebrow">WEB DEVELOPMENT / IN PRACTICE</p><h2>Building<br /><em>for the web.</em></h2><div className="profile-index">JUNIOR WEB DEVELOPER / FULL-STACK</div></div><div className="profile-content"><div className="identity-table"><div><span>NAME</span><strong>KAPISH BISHT</strong></div><div><span>ROLE</span><strong>JUNIOR WEB DEVELOPER · FULL-STACK DEVELOPER</strong></div><div><span>EXPERIENCE</span><strong>2+ YEARS</strong></div><div><span>COMPANY</span><strong>NAM SOFTWARE SOLUTIONS</strong></div></div><p className="profile-story">I’m a web developer focused on building responsive interfaces and maintaining useful, consistent websites. My work spans frontend development and full-stack projects, with a practical approach to improving existing experiences.</p><p className="profile-story secondary">I enjoy taking a project from its interface through to the underlying application, and paying attention to the details that keep a website clear and dependable.</p><button className="text-link" onClick={() => navigate('contact')}>GET IN TOUCH <span>↘</span></button></div></div>
      </section>

      <section className="log section-wrap" id="experience">
        <div className="section-topline"><span>03 — EXPERIENCE</span><span>PROFESSIONAL EXPERIENCE</span><span>APRIL 2024 — PRESENT</span></div>
        <div className="log-layout"><div className="log-intro"><p className="eyebrow">NAM SOFTWARE SOLUTIONS</p><h2>Work in<br /><em>practice.</em></h2><p>Professional experience in frontend development and website maintenance.</p></div><div className="experience-content"><div className="experience-heading"><div><span className="eyebrow">JUNIOR WEB DEVELOPER</span><h3>NAM Software Solutions</h3></div><span className="experience-dates">APR 2024 — PRESENT</span></div><ul className="responsibility-list"><li>Develop frontend websites and responsive interfaces.</li><li>Maintain websites and improve existing functionality.</li><li>Fix website issues and help maintain quality and consistency.</li></ul><div className="featured-achievement"><span className="eyebrow">FEATURED ACHIEVEMENT</span><p>Independently developed the NAM Software Solutions website, including its SEO implementation.</p><a href="https://www.namsoftwares.in/" target="_blank" rel="noreferrer">VIEW COMPANY WEBSITE <span>↗</span></a></div></div></div>
      </section>

      <section className="system section-wrap" id="skills">
        <div className="section-topline"><span>04 — TECHNICAL SKILLS</span><span>TOOLS / TECHNOLOGIES</span><span>NO SCORES</span></div>
        <div className="system-layout"><div className="system-intro"><p className="eyebrow">PRACTICE / IN PROGRESS</p><h2>Beyond<br /><em>the stack.</em></h2><p>I build across the application, then refine the interface: clear hierarchy, responsive behavior, and thoughtful details. I’m also expanding into AI and intelligent application workflows.</p></div><div className="system-groups">{systems.map((group) => <div className={`system-group${group.featured ? ' is-featured' : ''}${group.emerging ? ' is-emerging' : ''}`} key={group.number}><div className="group-heading"><span className="group-index">{group.number}</span><span className="group-label">{group.name}</span>{group.note && <span className="group-note">{group.note}</span>}</div><ul className="tech-list" aria-label={group.name}>{group.skills.map((skill) => <li className="skill-tag" key={skill}>{skill}</li>)}</ul></div>)}</div></div>
        <p className="system-foot">PROJECTS &amp; PRACTICE <span>AI TOPICS MARKED AS EMERGING</span></p>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-topline"><span>05 — SELECTED PROJECTS</span><span>INDEPENDENT &amp; PROFESSIONAL WORK</span><span>03 PROJECTS</span></div>
        <div className="section-intro"><p className="eyebrow">PROJECT INDEX / 01—03</p><h2>Selected<br /><em>work.</em></h2><p className="intro-note">A selection of websites and web applications, with each project’s scope and contribution clearly described.</p></div>
        <div className="project-list">{projects.map((project) => <article className={`project-row project-row-${project.id}`} key={project.id}>
          <span className="project-index">{project.id}<i>↗</i></span><div className="project-main"><div className="project-heading"><h3>{project.title}</h3></div><p className="project-category">{project.category}</p><p>{project.description}</p><div className="project-meta"><span>{project.stack.join(' · ')}</span></div><p className="project-contribution"><b>CONTRIBUTION / </b>{project.contribution}</p>{project.achievement && <p className="project-achievement"><b>FEATURED / </b>{project.achievement}</p>}</div><ProjectPreview project={project} /><div className="project-actions"><button className="project-open" onClick={() => setSelectedProject(project)}>PROJECT DETAILS <i>↗</i></button><a href={project.href} target="_blank" rel="noreferrer" className="project-live-link">VISIT WEBSITE <span>↗</span></a></div>
        </article>)}</div>
        <div className="work-note"><span>PROJECTS / 01—03</span><p>LIVE LINKS OPEN IN A NEW TAB.<br />PROJECT SCOPE IS DESCRIBED AS PROVIDED.</p></div>
      </section>

      <section className="archive section-wrap" id="education">
        <div className="section-topline"><span>06 — EDUCATION</span><span>ACADEMIC BACKGROUND</span><span>DETAILS TO COMPLETE</span></div>
        <div className="archive-layout"><div><p className="eyebrow">EDUCATION</p><h2>Learning<br /><em>continues.</em></h2><p className="archive-desc">Bachelor of Computer Applications through distance education at Lovely Professional University.</p></div><div className="education-record"><div><span>DEGREE / PROGRAM</span><strong>BACHELOR OF COMPUTER APPLICATIONS (BCA)</strong></div><div><span>INSTITUTION</span><strong>LOVELY PROFESSIONAL UNIVERSITY</strong></div><div><span>STUDY MODE</span><strong>DISTANCE EDUCATION</strong></div><div><span>DATES</span><strong>2024 — 2027 (EXPECTED)</strong></div></div></div>
      </section>

      <section className="transmission section-wrap" id="contact"><div className="section-topline"><span>07 — CONTACT</span><span>LET’S CONNECT</span><span>KAPISH BISHT</span></div><div className="transmission-layout"><p className="eyebrow">OPEN TO A CONVERSATION<br />ABOUT WEB DEVELOPMENT</p><div><h2>Let’s build<br /><em>something useful.</em></h2><a className="transmission-link" data-magnetic data-cursor="OPEN ↗" href="mailto:retroo.incognito@gmail.com"><span>SEND A MESSAGE</span><b>retroo.incognito@gmail.com</b><i>↗</i></a><div className="social-links"><a data-cursor="OPEN ↗" href="https://github.com/kapish-bisht" target="_blank" rel="noreferrer" aria-label="Kapish Bisht on GitHub">GITHUB <span>↗</span></a></div></div></div><footer className="site-footer"><Mark /><span>KAPISH BISHT / DEVELOPER</span><button onClick={() => navigate('core')}>BACK TO INTRO ↑</button></footer></section>
    </main>
    {selectedProject && <ProjectDetail project={selectedProject} close={() => setSelectedProject(null)} />}
  </></MotionConfig>
}

export default App
