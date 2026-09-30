import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { entries, experiments, projects, systems, type Project } from './data/content'

const nav = [
  ['01', 'CORE', 'core'], ['02', 'WORK', 'work'], ['03', 'LAB', 'lab'],
  ['04', 'SYSTEM', 'system'], ['05', 'LOG', 'log'], ['06', 'ARCHIVE', 'archive'], ['07', 'PROFILE', 'profile'],
]

function Mark({ className = '' }: { className?: string }) {
  return <span className={`brand ${className}`}>BUILD<span>//</span></span>
}

function Header({ active, onNavigate, onPalette }: { active: string; onNavigate: (id: string) => void; onPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (id: string) => { onNavigate(id); setMenuOpen(false) }
  return <>
    <header className="mobile-header"><button className="brand-button" onClick={() => navigate('core')} aria-label="BUILD home"><Mark /></button><span className="online"><i /> ONLINE</span><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>MENU <span>{menuOpen ? '×' : '+'}</span></button></header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
      {nav.map(([n, label, id]) => <button key={id} onClick={() => navigate(id)}><small>{n}</small>{label}<span>↗</span></button>)}
      <button onClick={() => navigate('transmission')}><small>08</small>TRANSMISSION<span>↗</span></button>
    </motion.div>}</AnimatePresence>
    <aside className="rail">
      <button className="brand-button rail-brand" onClick={() => navigate('core')}><Mark /></button>
      <div className="rail-rule" />
      <nav aria-label="System index">{nav.map(([n, label, id]) => <button key={id} className={`rail-link ${active === id ? 'is-active' : ''}`} onClick={() => navigate(id)}><span className="rail-number">{n}</span><span>{label}</span><i /></button>)}</nav>
      <div className="rail-bottom"><button className="palette-hint" onClick={onPalette}><span>⌕</span> FIND A BUILD <kbd>⌘ K</kbd></button><div className="online"><i /> ONLINE</div><span className="version">INTERFACE 01.0<br />LAST UPDATED / 2026</span></div>
    </aside>
  </>
}

function ArchitectureDiagram() {
  return <div className="architecture" aria-label="Architecture overview: input, interface, service and data layers">
    <div className="diagram-head"><span>FIG. 01</span><span>FIELDNOTES / APPLICATION MAP</span><span>v.01</span></div>
    <svg viewBox="0 0 780 290" role="img" aria-labelledby="diagram-title">
      <title id="diagram-title">Four connected layers from input to local store</title>
      <path className="diagram-line" d="M178 145H250M355 145H427M532 145H604" />
      <path className="diagram-line dashed" d="M302 188V239H480V188" />
      <path className="diagram-line" d="M215 137l8 8-8 8M392 137l8 8-8 8M569 137l8 8-8 8" />
      {[{x:45,label:'CAPTURE',sub:'INPUT'},{x:250,label:'FIELDNOTES',sub:'INTERFACE'},{x:427,label:'COLLECTIONS',sub:'SERVICE'},{x:604,label:'LOCAL STORE',sub:'DATA'}].map((node) => <g key={node.label}>
        <rect className="diagram-node" x={node.x} y="104" width="130" height="82" />
        <text className="diagram-kicker" x={node.x + 14} y="128">{node.sub}</text><text className="diagram-label" x={node.x + 14} y="155">{node.label}</text>
        <circle className="diagram-dot" cx={node.x + 115} cy="116" r="3" />
      </g>)}
      <text className="diagram-note" x="390" y="262" textAnchor="middle">INDEX UPDATE / ON SAVE</text>
      <text className="diagram-note" x="390" y="72" textAnchor="middle">A SMALL, LOCAL FIRST SYSTEM</text>
    </svg>
    <div className="diagram-foot"><span>DATA FLOW / SEQUENTIAL</span><span>LOCAL FIRST · NO REMOTE DEPENDENCY</span></div>
  </div>
}

function ProjectDetail({ project, close }: { project: Project; close: () => void }) {
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', keydown)
    document.body.classList.add('has-overlay')
    return () => { window.removeEventListener('keydown', keydown); document.body.classList.remove('has-overlay') }
  }, [close])
  return <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
    <motion.article className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ duration: .35 }}>
      <div className="detail-top"><span>BUILD// / WORK / {project.id}</span><button className="close-button" onClick={close} aria-label="Close project detail">CLOSE <b>×</b></button></div>
      <div className="detail-heading"><span className="eyebrow">{project.year} &nbsp;·&nbsp; {project.status}</span><h2 id="detail-title">{project.title}</h2><p>{project.description}</p></div>
      <div className="detail-sections">
        <DetailSection number="01" title="THE PROBLEM" text={project.problem} />
        <DetailSection number="02" title="THE IDEA" text={project.idea} />
        <section className="detail-block architecture-block"><div className="detail-label"><span>03</span>THE SYSTEM</div><ArchitectureDiagram /></section>
        <DetailSection number="04" title="THE HARD PART" text={project.hardPart} />
        <DetailSection number="05" title="THE BUILD" text={project.build} />
        <DetailSection number="06" title="THE RESULT" text={project.result} />
      </div>
      <div className="detail-footer"><span>LINKS ARE NOT PUBLISHED FOR THIS STUDY</span><button onClick={close}>RETURN TO WORK <span>↗</span></button></div>
    </motion.article>
  </motion.div>
}
function DetailSection({ number, title, text }: { number: string; title: string; text: string }) {
  return <section className="detail-block"><div className="detail-label"><span>{number}</span>{title}</div><p>{text}</p></section>
}

function CommandPalette({ close, navigate, openProject }: { close: () => void; navigate: (id: string) => void; openProject: (project: Project) => void }) {
  const [query, setQuery] = useState('')
  const [highlighted, setHighlighted] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => { inputRef.current?.focus(); const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [close])
  const actions = useMemo(() => [
    ...nav.map(([, label, id]) => ({ label, meta: 'SECTION', action: () => { navigate(id); close() } })),
    { label: 'TRANSMISSION', meta: 'SECTION', action: () => { navigate('transmission'); close() } },
    ...projects.map((project) => ({ label: project.title, meta: `WORK / ${project.id}`, action: () => { close(); openProject(project) } })),
  ].filter((item) => `${item.label} ${item.meta}`.toLowerCase().includes(query.toLowerCase())), [query, navigate, close, openProject])
  useEffect(() => setHighlighted(0), [query])
  const handleSearchKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setHighlighted((index) => actions.length ? (index + 1) % actions.length : 0) }
    if (event.key === 'ArrowUp') { event.preventDefault(); setHighlighted((index) => actions.length ? (index - 1 + actions.length) % actions.length : 0) }
    if (event.key === 'Enter' && actions[highlighted]) { event.preventDefault(); actions[highlighted].action() }
  }
  return <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
    <motion.div className="palette" role="dialog" aria-modal="true" aria-label="Search BUILD" initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
      <div className="palette-title"><span>SEARCH BUILD//</span><button onClick={close} aria-label="Close search">ESC</button></div>
      <label className="search-field"><span>⌕</span><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleSearchKey} placeholder="Find a section or build…" /><kbd>↵</kbd></label>
      <div className="palette-list" role="listbox">{actions.length ? actions.map((item, index) => <button key={`${item.meta}-${item.label}`} className={highlighted === index ? 'highlighted' : ''} role="option" aria-selected={highlighted === index} onMouseEnter={() => setHighlighted(index)} onClick={item.action}><span>{item.label}</span><small>{item.meta}</small><b>↗</b></button>) : <p className="no-results">NO MATCHES IN THIS SYSTEM</p>}</div>
      <div className="palette-foot"><span>↑ ↓ TO MOVE</span><span>ENTER TO OPEN</span><span>ESC TO CLOSE</span></div>
    </motion.div>
  </motion.div>
}

function App() {
  const reduceMotion = useReducedMotion()
  const [booted, setBooted] = useState(false)
  const [bootVisible, setBootVisible] = useState(true)
  const [active, setActive] = useState('core')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [openEntry, setOpenEntry] = useState<number | null>(null)
  const [openYear, setOpenYear] = useState<string | null>('2026')
  const [hoverTech, setHoverTech] = useState(systems[0])
  const navigate = (id: string) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }) }
  const openProject = (project: Project) => setSelectedProject(project)
  useEffect(() => { const timer = window.setTimeout(() => { setBooted(true); window.setTimeout(() => setBootVisible(false), reduceMotion ? 0 : 500) }, reduceMotion ? 0 : 850); return () => window.clearTimeout(timer) }, [reduceMotion])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen((open) => !open) } }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    const sections = nav.map(([, , id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver((items) => { const current = items.filter((item) => item.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (current) setActive(current.target.id) }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .15, .5] })
    sections.forEach((section) => observer.observe(section)); return () => observer.disconnect()
  }, [])

  return <>
    <AnimatePresence>{bootVisible && <motion.div className="boot-screen" initial={{ opacity: 1 }} animate={{ opacity: booted ? 0 : 1 }} transition={{ duration: .48 }}><div className="boot-mark"><Mark /><span>01.0</span></div><div className="boot-content"><p>INITIALIZING PROFILE<span>…</span></p>{['CORE', 'WORK', 'LAB', 'SYSTEM'].map((label, i) => <div className="boot-row" key={label}><span>{label}</span><div className="boot-track"><motion.i initial={{ width: '0%' }} animate={{ width: booted ? '100%' : `${[100, 86, 64, 74][i]}%` }} transition={{ duration: .55, delay: .08 * i }} /></div></div>)}<strong>{booted ? 'READY' : 'LOADING'}</strong></div><span className="boot-coordinate">BUILD INTERFACE / 01</span></motion.div>}</AnimatePresence>
    <Header active={active} onNavigate={navigate} onPalette={() => setPaletteOpen(true)} />
    <main>
      <section className="core section-wrap" id="core">
        <div className="section-topline"><span>01 — CORE</span><span>PERSONAL BUILD ENVIRONMENT</span><span>32°43′ N / 53°00′ E</span></div>
        <div className="hero-layout"><div className="hero-copy"><p className="eyebrow">A DEVELOPER, IN SYSTEM <span>↘</span></p><h1>I BUILD<br />DIGITAL<br /><span>SYSTEMS.</span></h1><div className="hero-bottom"><p>Software takes shape through decisions.<br />This is a record of how they get made.</p><button className="text-link" onClick={() => navigate('work')}>EXPLORE THE BUILDS <span>↓</span></button></div></div>
          <aside className="hero-aside"><div className="system-stamp"><div className="stamp-top"><span>BUILD// INDEX</span><span>NO. 001—026</span></div><div className="stamp-mark"><span>B</span><i /><span>01</span></div><div className="stamp-bottom"><span>HUMAN INPUT</span><span>→</span><span>SYSTEM OUTPUT</span></div></div><div className="status-block"><div className="status-title"><span>SYSTEM STATUS</span><span className="online"><i /> ONLINE</span></div><div className="status-item"><span>FOCUS</span><strong>FULL STACK / AI</strong></div><div className="status-item"><span>MODE</span><strong>BUILDING</strong></div></div><p className="hero-aside-note">A WORKING INDEX OF<br />THOUGHT, CODE &amp; ITERATION.</p></aside></div>
        <div className="core-footer"><span>WEB <b>·</b> SOFTWARE <b>·</b> EXPERIMENTS</span><span>SCROLL TO INSPECT <i>↓</i></span></div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-topline"><span>02 — WORK</span><span>SELECTED BUILD RECORDS</span><span>03 ENTRIES</span></div>
        <div className="section-intro"><p className="eyebrow">OUTPUT / 2024—26</p><h2>Things made<br />to <em>make sense.</em></h2><p className="intro-note">Each build starts with a question. The useful part is what happens between the question and the shipped thing.</p></div>
        <div className="project-list">{projects.map((project) => <button className="project-row" key={project.id} onClick={() => openProject(project)}><span className="project-index">{project.id}<i>↗</i></span><div className="project-main"><div className="project-heading"><h3>{project.title}</h3><span className="project-year">{project.year}</span></div><p>{project.description}</p><div className="project-meta"><span>{project.stack.join(' · ')}</span><b>STATUS / {project.status}</b></div></div><span className="project-open">OPEN BUILD <i>↗</i></span><span className="row-end">↗</span></button>)}</div>
        <div className="work-note"><span>INDEX / 001—003</span><p>WORK IS SHOWN AS IT WAS THOUGHT THROUGH.<br />SOME BUILDS ARE STUDIES. ALL ARE IN PROGRESS.</p></div>
      </section>

      <section className="lab section-wrap" id="lab">
        <div className="section-topline"><span>03 — LAB</span><span>OPEN QUESTIONS / ACTIVE</span><span>R&amp;D / 03</span></div>
        <div className="lab-heading"><div><p className="eyebrow">NOT EVERYTHING SHIPS</p><h2>Room to<br /><em>find out.</em></h2></div><p>Small bets, interface questions and half-built things. The work that keeps the work moving.</p></div>
        <div className="experiment-list">{experiments.map((exp) => <article className="experiment" key={exp.id}><span className="exp-index">{exp.id}</span><div className="exp-copy"><span className="eyebrow">{exp.type}</span><h3>{exp.title}</h3><p>{exp.detail}</p></div><span className="exp-status"><i />{exp.status}</span></article>)}</div>
        <div className="lab-foot"><span>LAB NOTE / ITEMS MAY CHANGE WITHOUT NOTICE</span><span>OPEN ENDED BY DESIGN ↗</span></div>
      </section>

      <section className="system section-wrap" id="system">
        <div className="section-topline"><span>04 — SYSTEM</span><span>CAPABILITIES / CURRENT TOOLSET</span><span>NO SCORES. JUST CONTEXT.</span></div>
        <div className="system-layout"><div className="system-intro"><p className="eyebrow">TOOLS ARE A MEANS</p><h2>Built across<br /><em>the stack.</em></h2><p>Technologies are useful in context. Here’s the kind of work each one helps make possible.</p><div className="tech-context"><span className="eyebrow">IN FOCUS</span><strong>{hoverTech.name}</strong><span>{hoverTech.note}</span><small>{hoverTech.group} / WORKING KNOWLEDGE</small></div></div>
          <div className="system-groups">{['INTERFACE', 'APPLICATION', 'DATA', 'RESEARCH'].map((group) => <div className="system-group" key={group}><span className="group-label">{group}</span><div className="tech-list">{systems.filter((item) => item.group === group).map((item) => <button key={item.name} className={hoverTech.name === item.name ? 'selected' : ''} onMouseEnter={() => setHoverTech(item)} onFocus={() => setHoverTech(item)} onClick={() => setHoverTech(item)}>{item.name}<span>↗</span></button>)}</div></div>)}</div></div>
        <p className="system-foot">A TOOLSET IS A SNAPSHOT, NOT A SCORECARD. <span>LAST REVIEWED / 2026</span></p>
      </section>

      <section className="log section-wrap" id="log">
        <div className="section-topline"><span>05 — LOG</span><span>DEVELOPMENT JOURNAL</span><span>RECENT ACTIVITY</span></div>
        <div className="log-layout"><div className="log-intro"><p className="eyebrow">A RECORD OF CHANGE</p><h2>Notes from<br /><em>the process.</em></h2><p>Not a changelog of features. A short record of why the system shifted.</p></div><div className="log-list">{entries.map((entry, i) => <article className={`log-entry ${openEntry === i ? 'expanded' : ''}`} key={entry.date}><button onClick={() => setOpenEntry(openEntry === i ? null : i)} aria-expanded={openEntry === i}><span className="log-date">{entry.date}</span><strong>{entry.title}</strong><span className="log-plus">{openEntry === i ? '−' : '+'}</span></button><AnimatePresence initial={false}>{openEntry === i && <motion.div className="log-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div><span>WHY</span><p>{entry.why}</p></div><div><span>WHAT CHANGED</span><p>{entry.changed}</p></div><div><span>RESULT</span><p>A clearer path through the work.</p></div></motion.div>}</AnimatePresence></article>)}</div></div>
      </section>

      <section className="archive section-wrap" id="archive">
        <div className="section-topline"><span>06 — ARCHIVE</span><span>OLDER ITERATIONS</span><span>2024—2026</span></div>
        <div className="archive-layout"><div><p className="eyebrow">NOTHING DISAPPEARS</p><h2>Earlier<br /><em>versions.</em></h2><p className="archive-desc">A record of work that led somewhere, even when the destination changed.</p></div><div className="archive-years">{['2026', '2025', '2024'].map((year, i) => <div className={`archive-year ${openYear === year ? 'open' : ''}`} key={year}><button onClick={() => setOpenYear(openYear === year ? null : year)} aria-expanded={openYear === year}><span className="archive-year-number">{year}</span><span>{i === 0 ? 'CURRENT INDEX' : i === 1 ? 'FIELD STUDIES' : 'FIRST ITERATIONS'}</span><b>{openYear === year ? '−' : '+'}</b></button><AnimatePresence initial={false}>{openYear === year && <motion.div className="archive-items" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{projects.filter((project) => project.year === year).map((project) => <button key={project.id} onClick={() => openProject(project)}><span>{project.title}</span><small>{project.status}</small><i>↗</i></button>)}{projects.filter((project) => project.year === year).length === 0 && <p>NO RECORDS IN THIS INDEX.</p>}</motion.div>}</AnimatePresence></div>)}</div></div>
      </section>

      <section className="profile section-wrap" id="profile">
        <div className="section-topline"><span>07 — PROFILE</span><span>OPERATOR DETAILS</span><span>IDENTITY / 01</span></div>
        <div className="profile-layout"><div className="profile-title"><p className="eyebrow">THE PERSON BEHIND THE PROCESS</p><h2>Made by<br /><em>a person.</em></h2><div className="profile-index">IDENTITY / RECORD 01</div></div><div className="profile-content"><div className="identity-table"><div><span>NAME</span><strong>YOUR NAME</strong></div><div><span>ROLE</span><strong>DEVELOPER</strong></div><div><span>BASED IN</span><strong>YOUR CITY</strong></div><div><span>CURRENT OBJECTIVE</span><strong>BUILD USEFUL THINGS, WITH CARE.</strong></div></div><p className="profile-story">I work across interface, application logic and the seams between them. I’m interested in software that makes a complicated thing feel understandable—and in the small decisions that make it hold together.</p><p className="profile-story secondary">BUILD// is the working record: finished projects, open questions and notes on what changed. It’s a better picture of the work than a list of titles ever could be.</p><button className="text-link" onClick={() => navigate('transmission')}>START A CONVERSATION <span>↘</span></button></div></div>
      </section>

      <section className="transmission section-wrap" id="transmission"><div className="section-topline"><span>08 — TRANSMISSION</span><span>CHANNEL OPEN</span><span>END OF INDEX / BEGINNING OF A THREAD</span></div><div className="transmission-layout"><p className="eyebrow">HAVE SOMETHING<br />WORTH BUILDING?</p><div><h2>Let’s make<br /><em>it make sense.</em></h2><a className="transmission-link" href="mailto:hello@example.com"><span>SEND A MESSAGE</span><b>hello@example.com</b><i>↗</i></a><div className="social-links"><a href="https://github.com" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a></div></div></div><footer className="site-footer"><Mark /><span>BUILT WITH INTENTION / 2026</span><button onClick={() => navigate('core')}>BACK TO CORE ↑</button></footer></section>
    </main>
    <button className="floating-search" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">⌕ <span>FIND</span><kbd>⌘ K</kbd></button>
    <AnimatePresence>{selectedProject && <ProjectDetail project={selectedProject} close={() => setSelectedProject(null)} />}{paletteOpen && <CommandPalette close={() => setPaletteOpen(false)} navigate={navigate} openProject={openProject} />}</AnimatePresence>
  </>
}

export default App
