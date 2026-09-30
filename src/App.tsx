import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { entries, experiments, projects, systems, type Project } from './data/content'

const nav = [
  ['01', 'CORE', 'core'], ['02', 'WORK', 'work'], ['03', 'LAB', 'lab'],
  ['04', 'CRAFT', 'craft'], ['05', 'SYSTEM', 'system'], ['06', 'LOG', 'log'], ['07', 'ARCHIVE', 'archive'], ['08', 'PROFILE', 'profile'],
]

function Mark({ className = '' }: { className?: string }) {
  return <span className={`brand ${className}`}>BUILD<span>//</span></span>
}

const heroFrames = [
  { first: 'BUILD', second: 'THINGS.' },
  { first: 'BREAK', second: 'THEM.' },
  { first: 'UNDERSTAND', second: 'THEM.' },
  { first: 'BUILD//', second: '' },
]

function ContextCursor() {
  const pointX = useMotionValue(-100)
  const pointY = useMotionValue(-100)
  const x = useSpring(pointX, { stiffness: 380, damping: 34, mass: .28 })
  const y = useSpring(pointY, { stiffness: 380, damping: 34, mass: .28 })
  const [label, setLabel] = useState('')
  useEffect(() => {
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (touch) return
    const move = (event: PointerEvent) => { pointX.set(event.clientX); pointY.set(event.clientY) }
    const over = (event: PointerEvent) => { const target = (event.target as HTMLElement).closest<HTMLElement>('[data-cursor]'); setLabel(target?.dataset.cursor ?? '') }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerover', over) }
  }, [pointX, pointY])
  return <motion.div className={`context-cursor ${label ? 'is-visible' : ''}`} style={{ x, y }} aria-hidden="true"><span>{label}</span></motion.div>
}

function ProjectArtifact({ project, detail = false }: { project: Project; detail?: boolean }) {
  return <motion.div layoutId={`artifact-${project.id}`} className={`project-artifact artifact-${project.id} ${detail ? 'detail-artifact' : ''}`} data-cursor="EXPLORE" aria-hidden="true">
    <svg viewBox="0 0 420 250" preserveAspectRatio="xMidYMid slice">
      <rect className="artifact-ground" width="420" height="250" />
      {project.id === '001' && <g className="artifact-fieldnotes"><path d="M34 38H252M34 52H224M34 91H180M34 105H210M34 144H253M34 158H198M34 197H234" /><rect x="50" y="30" width="260" height="40" /><rect x="136" y="84" width="230" height="42" /><rect x="69" y="138" width="252" height="43" /><rect x="105" y="193" width="228" height="32" /><circle cx="345" cy="50" r="4" /><circle cx="88" cy="105" r="4" /><circle cx="289" cy="158" r="4" /></g>}
      {project.id === '002' && <g className="artifact-groundstudy">{Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M0 ${31 + i * 27}H420`} />)}{Array.from({ length: 12 }, (_, i) => <path key={`v${i}`} d={`M${25 + i * 34} 0V250`} />)}<path className="artifact-route" d="M28 218L104 194 135 143 210 158 254 99 329 75 391 22" /><circle cx="254" cy="99" r="6" /><circle cx="104" cy="194" r="4" /></g>}
      {project.id === '003' && <g className="artifact-loop"><path d="M0 125H420M210 0V250" /><path className="artifact-route" d="M56 166C56 89 123 60 210 60S364 91 364 125 298 190 210 190 56 164 56 125 119 60 210 60" /><circle cx="56" cy="125" r="5" /><circle cx="364" cy="125" r="5" /><circle cx="210" cy="60" r="5" /></g>}
      <path className="artifact-cross" d="M16 16h14M16 16v14M404 234h-14M404 234v-14" />
      <text className="artifact-label" x="20" y="238">BUILD / {project.id} · {project.year}</text>
    </svg>
    {!detail && <span className="artifact-caption">INTERFACE STUDY <i>↗</i></span>}
  </motion.div>
}

function Header({ active, onNavigate, onPalette }: { active: string; onNavigate: (id: string) => void; onPalette: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (id: string) => { onNavigate(id); setMenuOpen(false) }
  return <>
    <header className="mobile-header"><button className="brand-button" onClick={() => navigate('core')} aria-label="BUILD home"><Mark /></button><span className="online"><i /> ONLINE</span><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>MENU <span>{menuOpen ? '×' : '+'}</span></button></header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
      {nav.map(([n, label, id]) => <button key={id} onClick={() => navigate(id)}><small>{n}</small>{label}<span>↗</span></button>)}
      <button onClick={() => navigate('transmission')}><small>09</small>TRANSMISSION<span>↗</span></button>
    </motion.div>}</AnimatePresence>
    <aside className="rail">
      <button className="brand-button rail-brand" onClick={() => navigate('core')}><Mark /></button>
      <div className="rail-rule" />
      <nav aria-label="System index">{nav.map(([n, label, id]) => <button key={id} className={`rail-link ${active === id ? 'is-active' : ''}`} data-magnetic onClick={() => navigate(id)}><span className="rail-number">{n}</span><span className="rail-label">{label}</span><span className="rail-arrow">↗</span><i /></button>)}</nav>
      <div className="rail-bottom"><button className="palette-hint" onClick={onPalette}><span>⌕</span> FIND A BUILD <kbd>⌘ K</kbd></button><div className="online"><i /> ONLINE</div><span className="version">INTERFACE 01.0<br />LAST UPDATED / 2026</span></div>
    </aside>
  </>
}

function ArchitectureDiagram() {
  const [focused, setFocused] = useState('')
  const nodes = [{ x: 45, label: 'CAPTURE', sub: 'INPUT' }, { x: 250, label: 'FIELDNOTES', sub: 'INTERFACE' }, { x: 427, label: 'COLLECTIONS', sub: 'SERVICE' }, { x: 604, label: 'LOCAL STORE', sub: 'DATA' }]
  return <div className="architecture" aria-label="Architecture overview: input, interface, service and data layers">
    <div className="diagram-head"><span>FIG. 01</span><span>FIELDNOTES / APPLICATION MAP</span><span>v.01</span></div>
    <svg viewBox="0 0 780 290" role="img" aria-labelledby="diagram-title">
      <title id="diagram-title">Four connected layers from input to local store</title>
      <path className={`diagram-line ${['CAPTURE', 'FIELDNOTES'].includes(focused) ? 'is-lit' : ''}`} d="M178 145H250" />
      <path className={`diagram-line ${['FIELDNOTES', 'COLLECTIONS'].includes(focused) ? 'is-lit' : ''}`} d="M355 145H427" />
      <path className={`diagram-line ${['COLLECTIONS', 'LOCAL STORE'].includes(focused) ? 'is-lit' : ''}`} d="M532 145H604" />
      <path className="diagram-line dashed feedback-flow" d="M302 188V239H480V188" />
      <path className="diagram-line" d="M215 137l8 8-8 8M392 137l8 8-8 8M569 137l8 8-8 8" />
      {nodes.map((node) => <g key={node.label} className={`diagram-node-group ${focused && focused !== node.label ? 'is-dimmed' : ''} ${focused === node.label ? 'is-focused' : ''}`} onMouseEnter={() => setFocused(node.label)} onMouseLeave={() => setFocused('')} onFocus={() => setFocused(node.label)} onBlur={() => setFocused('')} onClick={() => setFocused(focused === node.label ? '' : node.label)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setFocused(focused === node.label ? '' : node.label) } }} tabIndex={0} role="button" aria-pressed={focused === node.label} aria-label={`${node.label}, ${node.sub}`}>
        <rect className="diagram-node" x={node.x} y="104" width="130" height="82" />
        <text className="diagram-kicker" x={node.x + 14} y="128">{node.sub}</text><text className="diagram-label" x={node.x + 14} y="155">{node.label}</text>
        <circle className="diagram-dot" cx={node.x + 115} cy="116" r="3" />
      </g>)}
      <text className="diagram-note" x="390" y="262" textAnchor="middle">{focused ? `${focused} / DATA FLOW ACTIVE` : 'INDEX UPDATE / ON SAVE'}</text>
      <text className="diagram-note" x="390" y="72" textAnchor="middle">{focused ? ({ CAPTURE: 'INPUT / SOURCE FRAGMENTS', FIELDNOTES: 'INTERFACE / TYPED RECORDS', COLLECTIONS: 'SERVICE / INDEX UPDATES', 'LOCAL STORE': 'DATA / DEVICE STORAGE' } as Record<string, string>)[focused] : 'A SMALL, LOCAL FIRST SYSTEM'}</text>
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
    <motion.article className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ clipPath: 'inset(0 0 0 100%)' }} transition={{ duration: .62, ease: [.22, 1, .36, 1] }}>
      <div className="detail-top"><span>BUILD// / WORK / {project.id}</span><button className="close-button" onClick={close} aria-label="Close project detail">CLOSE <b>×</b></button></div>
      <div className="detail-heading"><span className="eyebrow">{project.year} &nbsp;·&nbsp; {project.status}</span><motion.h2 layoutId={`project-title-${project.id}`} id="detail-title">{project.title}</motion.h2><p>{project.description}</p><ProjectArtifact project={project} detail /></div>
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
  useEffect(() => { inputRef.current?.focus(); document.body.classList.add('has-overlay'); const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }; window.addEventListener('keydown', key); return () => { window.removeEventListener('keydown', key); document.body.classList.remove('has-overlay') } }, [close])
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
    <motion.div className="palette" role="dialog" aria-modal="true" aria-label="Search BUILD" initial={{ clipPath: 'inset(42% 35% 42% 35%)', scale: .96 }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }} exit={{ clipPath: 'inset(42% 35% 42% 35%)', scale: .96 }} transition={{ type: 'spring', stiffness: 280, damping: 28 }}>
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
  const [heroFrame, setHeroFrame] = useState(0)
  const coreRef = useRef<HTMLElement>(null)
  const workRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProgress } = useScroll({ target: coreRef, offset: ['start start', 'end start'] })
  const { scrollYProgress: workProgress } = useScroll({ target: workRef, offset: ['start end', 'end start'] })
  const heroY = useTransform(heroProgress, [0, .7], [0, -28])
  const heroTracking = useTransform(heroProgress, [0, .65], ['-.105em', '-.145em'])
  const workRailProgress = useTransform(workProgress, [0, 1], [.12, 1])
  const workRailShift = useTransform(workProgress, [0, 1], [25, -25])
  const navigate = (id: string) => { setActive(id); document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }) }
  const openProject = (project: Project) => setSelectedProject(project)
  useEffect(() => { const timer = window.setTimeout(() => { setBooted(true); window.setTimeout(() => setBootVisible(false), reduceMotion ? 0 : 440) }, reduceMotion ? 0 : 820); return () => window.clearTimeout(timer) }, [reduceMotion])
  useEffect(() => {
    if (bootVisible || reduceMotion) { if (reduceMotion) setHeroFrame(heroFrames.length - 1); return }
    const timers = [700, 1600, 2500].map((delay, index) => window.setTimeout(() => setHeroFrame(index + 1), delay))
    return () => timers.forEach(window.clearTimeout)
  }, [bootVisible, reduceMotion])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen((open) => !open) } }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    const sections = [...nav.map(([, , id]) => document.getElementById(id)), document.getElementById('transmission')].filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver((items) => { const visible = items.filter((item) => item.isIntersecting); visible.forEach((item) => item.target.classList.add('entered')); const current = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (current && current.target.id !== 'transmission') setActive(current.target.id) }, { rootMargin: '-18% 0px -48% 0px', threshold: [0, .12, .32, .6] })
    sections.forEach((section) => observer.observe(section)); return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reduceMotion || window.matchMedia('(hover: none), (pointer: coarse)').matches) return
    const move = (event: PointerEvent) => {
      const node = (event.target as HTMLElement).closest<HTMLElement>('[data-magnetic]')
      if (!node) return
      const bounds = node.getBoundingClientRect()
      const x = Math.max(-8, Math.min(8, (event.clientX - bounds.left - bounds.width / 2) * .08))
      const y = Math.max(-8, Math.min(8, (event.clientY - bounds.top - bounds.height / 2) * .08))
      node.style.translate = `${x}px ${y}px`
    }
    const reset = (event: PointerEvent) => { const node = (event.target as HTMLElement).closest<HTMLElement>('[data-magnetic]'); if (node && !node.contains(event.relatedTarget as Node | null)) node.style.translate = '0px 0px' }
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerout', reset)
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', reset) }
  }, [reduceMotion])

  return <MotionConfig reducedMotion="user"><>
    <AnimatePresence>{bootVisible && <motion.div className="boot-screen" initial={{ opacity: 1 }} animate={{ opacity: booted ? 0 : 1 }} transition={{ duration: .52 }}><div className="boot-mark"><Mark /><span>01.0</span></div><div className="boot-content"><p>BUILD// / STARTUP SEQUENCE</p>{[['CORE', 'READY'], ['INTERFACE', 'READY'], ['WORK', 'READY'], ['LAB', booted ? 'READY' : 'INITIALIZING'], ['SYSTEM', 'READY']].map(([label, status], i) => <motion.div className="boot-row" key={label} initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: .42, delay: .1 + i * .09 }}><span>{label}</span><div className="boot-track"><motion.i initial={{ width: '0%' }} animate={{ width: booted ? '100%' : `${[100, 100, 100, 66, 100][i]}%` }} transition={{ duration: .7, delay: .1 + i * .09, ease: [.22, 1, .36, 1] }} /></div><span className="boot-state">{status}</span></motion.div>)}<div className="boot-progress"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: booted ? 1 : .84 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }} /><span>{booted ? '100%' : '84%'}</span></div><button className="boot-enter" onClick={() => { setBooted(true); setBootVisible(false) }}>ENTER BUILD// <span>↗</span></button></div><span className="boot-coordinate">BUILD INTERFACE / 01</span></motion.div>}</AnimatePresence>
    <Header active={active} onNavigate={navigate} onPalette={() => setPaletteOpen(true)} />
    <main>
      <section className="core section-wrap" id="core" ref={coreRef}>
        <div className="section-topline"><span>01 — CORE</span><span>PERSONAL BUILD ENVIRONMENT</span><span>KAPISH / 19</span></div>
        <div className="hero-layout"><div className="hero-copy"><p className="eyebrow">BUILD// 01.0 <span>·</span> A DEVELOPER, IN SYSTEM</p><motion.h1 className="hero-kinetic" style={{ y: heroY, letterSpacing: heroTracking }} aria-label="I build digital systems"><AnimatePresence initial={false}><motion.span className={`hero-frame ${heroFrame === 2 ? 'is-wide' : ''} ${heroFrame === 3 ? 'is-final' : ''}`} key={heroFrame} initial={{ clipPath: 'inset(100% 0 0 0)', y: 35, opacity: 0, scale: .985 }} animate={{ clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, scale: 1 }} exit={{ clipPath: 'inset(0 0 100% 0)', y: -22, opacity: 0, scale: 1.015 }} transition={{ duration: .56, ease: [.22, 1, .36, 1] }}><span>{heroFrames[heroFrame].first}</span>{heroFrames[heroFrame].second && <span>{heroFrames[heroFrame].second}</span>}</motion.span></AnimatePresence></motion.h1><p className="hero-statement">I BUILD DIGITAL SYSTEMS<span>.</span></p><div className="hero-bottom"><p>Software takes shape through decisions.<br />This is a record of how they get made.</p><button className="text-link" data-magnetic data-cursor="OPEN ↗" onClick={() => navigate('work')}>EXPLORE THE BUILDS <span>↓</span></button></div></div>
          <aside className="hero-aside"><div className="system-stamp"><div className="stamp-top"><span>BUILD// INDEX</span><span>RECORD / OPEN</span></div><div className="stamp-mark"><span>B</span><i /><span>01</span></div><div className="stamp-bottom"><span>HUMAN INPUT</span><span>→</span><span>SYSTEM OUTPUT</span></div></div><div className="status-block"><div className="status-title"><span>SYSTEM STATUS</span><span className="online"><i /> ONLINE</span></div><div className="status-item"><span>DEFAULT MODE</span><strong>DETAIL OBSESSED</strong></div><div className="status-item"><span>CURRENT STATE</span><strong>ITERATING...</strong></div></div><p className="hero-aside-note">BUILD IT. BREAK IT.<br />REFINE IT. REPEAT.</p></aside></div>
        <div className="core-footer"><span>BUILD IT <b>·</b> BREAK IT <b>·</b> REFINE IT <b>·</b> REPEAT</span><span>SCROLL TO INSPECT <i>↓</i></span></div>
      </section>

      <section className="work section-wrap" id="work" ref={workRef}>
        <div className="section-topline"><span>02 — WORK</span><span>SELECTED BUILD RECORDS</span><span>03 ENTRIES</span></div>
        <div className="section-intro"><p className="eyebrow">OUTPUT / 2024—26</p><h2>Things made<br />to <em>make sense.</em></h2><p className="intro-note">Each build starts with a question. The useful part is what happens between the question and the shipped thing.</p></div>
        <div className="work-sequence" aria-hidden="true"><motion.div className="work-sequence-line" style={{ x: workRailShift }}><span>001</span><i /><span>002</span><i /><span>003</span><i /><span>END / ?</span></motion.div><motion.div className="work-sequence-track" style={{ scaleX: workRailProgress }} /></div>
        <div className="project-list">{projects.map((project, index) => <article className={`project-row project-row-${index + 1}`} data-cursor="VIEW ↗" key={project.id}><button className="project-row-trigger" onClick={() => openProject(project)} aria-label={`Open build ${project.id}: ${project.title}`} /><span className="project-index">{project.id}<i>↗</i></span><div className="project-main"><div className="project-heading"><motion.h3 layoutId={`project-title-${project.id}`}>{project.title}</motion.h3><span className="project-year">{project.year}</span></div><p>{project.description}</p><div className="project-meta"><span>{project.stack.join(' · ')}</span><b>STATUS / {project.status}</b></div></div><ProjectArtifact project={project} /><span className="project-open">OPEN BUILD <i>↗</i></span><span className="row-end">↗</span></article>)}</div>
        <div className="work-note"><span>INDEX / 001—003</span><p>WORK IS SHOWN AS IT WAS THOUGHT THROUGH.<br />SOME BUILDS ARE STUDIES. ALL ARE IN PROGRESS.</p></div>
      </section>

      <section className="lab section-wrap" id="lab">
        <div className="section-topline"><span>03 — LAB</span><span>OPEN QUESTIONS / ACTIVE</span><span>R&amp;D / 03</span></div>
        <div className="lab-heading"><div><p className="eyebrow">NOT EVERYTHING SHIPS</p><h2>Room to<br /><em>find out.</em></h2></div><p>Small bets, interface questions and half-built things. The work that keeps the work moving.</p></div>
        <div className="experiment-list">{experiments.map((exp) => <article className="experiment" key={exp.id}><span className="exp-index">{exp.id}</span><div className="exp-copy"><span className="eyebrow">{exp.type}</span><h3>{exp.title}</h3><p>{exp.detail}</p></div><span className="exp-status"><i />{exp.status}</span></article>)}</div>
        <div className="lab-foot"><span>LAB NOTE / ITEMS MAY CHANGE WITHOUT NOTICE</span><span>OPEN ENDED BY DESIGN ↗</span></div>
      </section>

      <section className="craft section-wrap" id="craft">
        <div className="section-topline"><span>04 — CRAFT / 02</span><span>WORKING PHILOSOPHY</span><span>ITERATION / ACTIVE</span></div>
        <div className="craft-statement">
          <p className="eyebrow">A STANDARD I RETURN TO</p>
          <h2>I DON’T STOP<br />WHEN IT WORKS.<br /><span className="craft-quiet">I STOP WHEN IT</span><strong>FEELS RIGHT.</strong></h2>
          <p className="craft-repeat">BUILD IT. BREAK IT. REFINE IT. REPEAT.</p>
        </div>
        <div className="craft-principle">
          <div className="craft-principle-index"><span>CRAFT / 02</span><i>↘</i></div>
          <h3>FUNCTION<br />IS THE START.<br /><span>DETAIL IS THE<br />DIFFERENCE.</span></h3>
          <div className="craft-copy"><p>I enjoy the part most people don’t see: the small adjustments that turn something functional into something considered.</p><p>Typography, spacing, motion, interaction, hierarchy. I keep refining until the experience feels complete.</p></div>
        </div>
        <div className="iteration">
          <div className="iteration-heading"><span className="eyebrow">A PROCESS, NOT A STRAIGHT LINE</span><span className="iteration-caption">THE BUILD LOOP / 07 STEPS</span></div>
          <ol className="iteration-steps">{['IDEA', 'BUILD', 'TEST', 'BREAK', 'REFINE', 'POLISH', 'SHIP'].map((step, index) => <li key={step} className={step === 'REFINE' ? 'iteration-emphasis' : ''}><small>0{index + 1}</small><span>{step}</span></li>)}</ol>
          <p className="iteration-end"><span>NOT PERFECT.</span><strong>BETTER.</strong></p>
        </div>
      </section>

      <section className="system section-wrap" id="system">
        <div className="section-topline"><span>05 — SYSTEM</span><span>CAPABILITIES / CURRENT TOOLSET</span><span>NO SCORES. JUST CONTEXT.</span></div>
        <div className="system-layout"><div className="system-intro"><p className="eyebrow">TOOLS ARE A MEANS</p><h2>Built across<br /><em>the stack.</em></h2><p>Technologies are useful in context. Here’s the kind of work each one helps make possible.</p><div className="tech-context"><span className="eyebrow">IN FOCUS</span><strong>{hoverTech.name}</strong><span>{hoverTech.note}</span><small>{hoverTech.group} / WORKING KNOWLEDGE</small></div></div>
          <div className="system-groups">{['INTERFACE', 'APPLICATION', 'DATA', 'RESEARCH'].map((group) => <div className="system-group" key={group}><span className="group-label">{group}</span><div className="tech-list">{systems.filter((item) => item.group === group).map((item) => <button key={item.name} className={hoverTech.name === item.name ? 'selected' : ''} onMouseEnter={() => setHoverTech(item)} onFocus={() => setHoverTech(item)} onClick={() => setHoverTech(item)}>{item.name}<span>↗</span></button>)}</div></div>)}</div></div>
        <p className="system-foot">A TOOLSET IS A SNAPSHOT, NOT A SCORECARD. <span>LAST REVIEWED / 2026</span></p>
      </section>

      <section className="log section-wrap" id="log">
        <div className="section-topline"><span>06 — LOG</span><span>DEVELOPMENT JOURNAL</span><span>RECENT ACTIVITY</span></div>
        <div className="log-layout"><div className="log-intro"><p className="eyebrow">A RECORD OF CHANGE</p><h2>Notes from<br /><em>the process.</em></h2><p>Not a changelog of features. A short record of why the system shifted.</p></div><div className="log-list">{entries.map((entry, i) => <article className={`log-entry ${openEntry === i ? 'expanded' : ''}`} key={entry.date}><button onClick={() => setOpenEntry(openEntry === i ? null : i)} aria-expanded={openEntry === i}><span className="log-date">{entry.date}</span><strong>{entry.title}</strong><span className="log-plus">{openEntry === i ? '−' : '+'}</span></button><AnimatePresence initial={false}>{openEntry === i && <motion.div className="log-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div><span>WHY</span><p>{entry.why}</p></div><div><span>WHAT CHANGED</span><p>{entry.changed}</p></div><div><span>RESULT</span><p>A clearer path through the work.</p></div></motion.div>}</AnimatePresence></article>)}</div></div>
      </section>

      <section className="archive section-wrap" id="archive">
        <div className="section-topline"><span>07 — ARCHIVE</span><span>OLDER ITERATIONS</span><span>2024—2026</span></div>
        <div className="archive-layout"><div><p className="eyebrow">NOTHING DISAPPEARS</p><h2>Earlier<br /><em>versions.</em></h2><p className="archive-desc">A record of work that led somewhere, even when the destination changed.</p></div><div className="archive-years">{['2026', '2025', '2024'].map((year, i) => <div className={`archive-year ${openYear === year ? 'open' : ''}`} key={year}><button onClick={() => setOpenYear(openYear === year ? null : year)} aria-expanded={openYear === year}><span className="archive-year-number">{year}</span><span>{i === 0 ? 'CURRENT INDEX' : i === 1 ? 'FIELD STUDIES' : 'FIRST ITERATIONS'}</span><b>{openYear === year ? '−' : '+'}</b></button><AnimatePresence initial={false}>{openYear === year && <motion.div className="archive-items" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{projects.filter((project) => project.year === year).map((project) => <button key={project.id} onClick={() => openProject(project)}><span>{project.title}</span><small>{project.status}</small><i>↗</i></button>)}{projects.filter((project) => project.year === year).length === 0 && <p>NO RECORDS IN THIS INDEX.</p>}</motion.div>}</AnimatePresence></div>)}</div></div>
      </section>

      <section className="profile section-wrap" id="profile">
        <div className="section-topline"><span>08 — PROFILE</span><span>OPERATOR DETAILS</span><span>IDENTITY / 01</span></div>
        <div className="profile-layout"><div className="profile-title"><p className="eyebrow">COMPUTER SCIENCE / JACK OF ALL TRADES</p><h2>I BUILD<br /><span>+</span><br /><em>I DESIGN.</em></h2><div className="profile-index">KAPISH BISHT / 19</div></div><div className="profile-content"><div className="identity-table"><div><span>NAME</span><strong>KAPISH BISHT</strong></div><div><span>ROLE</span><strong>DEVELOPER</strong></div><div><span>BASED IN</span><strong>LUDHIANA</strong></div><div><span>CURRENT OBJECTIVE</span><strong>BUILD USEFUL THINGS, WITH CARE</strong></div><div><span>STUDY</span><strong>COMPUTER SCIENCE</strong></div></div><p className="profile-story">I’m Kapish Bisht, a 19-year-old Computer Science student and developer from Ludhiana. A jack of all trades by curiosity, I move between code, systems, visual design, and interaction. I keep refining an idea long after it works — adjusting the details until it feels right.</p><div className="practice-list"><div><span>01 / BUILD</span><p>CODE<br />SYSTEMS<br />INTERACTIONS</p></div><div><span>02 / DESIGN</span><p>TYPOGRAPHY<br />MOTION<br />DETAIL</p></div></div><button className="text-link" data-magnetic data-cursor="OPEN ↗" onClick={() => navigate('transmission')}>START A CONVERSATION <span>↘</span></button></div></div>
      </section>

      <section className="signature-strip section-wrap" aria-label="Kapish Bisht signature"><span className="eyebrow">PROCESS / CONTINUES</span><p>STILL ITERATING.</p><span className="signature-name">— KAPISH BISHT</span><span className="signature-meta">19 / COMPUTER SCIENCE / BUILDING</span></section>

        <section className="transmission section-wrap" id="transmission"><div className="section-topline"><span>09 — TRANSMISSION</span><span>CHANNEL OPEN</span><span>END OF INDEX / BEGINNING OF A THREAD</span></div><div className="transmission-layout"><p className="eyebrow">HAVE SOMETHING<br />WORTH BUILDING?</p><div><h2>Let’s make<br /><em>it make sense.</em></h2><a className="transmission-link" data-magnetic data-cursor="OPEN ↗" href="mailto:retroo.incognito@gmail.com"><span>SEND A MESSAGE</span><b>retroo.incognito@gmail.com</b><i>↗</i></a><div className="social-links"><a data-cursor="OPEN ↗" href="https://github.com/retroo-incognito" target="_blank" rel="noreferrer" aria-label="Kapish Bisht on GitHub">GITHUB <span>↗</span></a><a data-cursor="OPEN ↗" href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a></div></div></div><footer className="site-footer"><Mark /><span>BUILT WITH INTENTION / 2026</span><button data-magnetic onClick={() => navigate('core')}>BACK TO CORE ↑</button></footer></section>
    </main>
    <button className="floating-search" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">⌕ <span>FIND</span><kbd>⌘ K</kbd></button>
    <AnimatePresence>{selectedProject && <ProjectDetail project={selectedProject} close={() => setSelectedProject(null)} />}{paletteOpen && <CommandPalette close={() => setPaletteOpen(false)} navigate={navigate} openProject={openProject} />}</AnimatePresence>
    <ContextCursor />
  </></MotionConfig>
}

export default App
