import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import InkCanvas from './components/InkCanvas'
import { projects, systems } from './data/content'

const nav = [
  ['01','About','about'], ['02','Experience','experience'], ['03','Skills','skills'],
  ['04','Work','work'], ['05','Playground','playground'], ['06','Contact','contact'],
]

const orderedProjects = [
  projects.find(project => project.title === 'NAM Software Solutions')!,
  projects.find(project => project.title === 'Four Clover')!,
  projects.find(project => project.title === 'Coffee & Bites')!,
]

function SectionTitle({ index, label, title, aside }: { index:string; label:string; title:string; aside?:string }) {
  return <header className="section-title"><div className="directional-label"><span>{index}</span><p>{label}</p></div><KineticHeading lines={splitTitle(title)} />{aside && <small className="directional-support">{aside}</small>}</header>
}

export default function CreativePortfolio() {
  const reduceMotion = useReducedMotion()
  const [menuOpen,setMenuOpen] = useState(false)
  const [active,setActive] = useState('about')
  const [playgroundMode,setPlaygroundMode] = useState<'ink'|'type'>('ink')
  const [cursor,setCursor] = useState({x:-100,y:-100,angle:0,stretch:0})

  const previousPointer = useRef({x:-100,y:-100})

  useEffect(() => {
    document.body.classList.add('kinetic-ready')

    const sections = nav.map(([, , id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible') })
      const current = sections.find(section => { const r=section.getBoundingClientRect(); return r.top <= innerHeight*.38 && r.bottom > innerHeight*.38 })
      if (scrollY > 40 && current) setActive(current.id)
      else if (scrollY <= 40) setActive('')
    }, { threshold:.12, rootMargin:'-10% 0px -45% 0px' })
    sections.forEach(section => observer.observe(section))

    const onPointer = (event:PointerEvent) => {
      const dx = event.clientX - previousPointer.current.x
      const dy = event.clientY - previousPointer.current.y
      const speed = Math.min(Math.hypot(dx, dy), 32)
      const angle = Math.abs(dx) + Math.abs(dy) > 1 ? Math.atan2(dy, dx) * 180 / Math.PI : 0
      previousPointer.current = {x:event.clientX,y:event.clientY}
      setCursor({x:event.clientX,y:event.clientY,angle,stretch:speed})
      document.body.classList.add('cursor-active')
    }
    const onPointerLeaveWindow = () => document.body.classList.remove('cursor-active')
    const onPointerOver = (event:PointerEvent) => {
      const target = event.target as HTMLElement
      if (target.closest('a,button,[role="button"],[data-magnetic],.project-image')) document.body.classList.add('cursor-hover')
      else document.body.classList.remove('cursor-hover')
    }
    const onPointerOut = (event:PointerEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('a,button,[role="button"],[data-magnetic],.project-image')) document.body.classList.remove('cursor-hover')
    }
    const onPointerDown = () => document.body.classList.add('cursor-pressed')
    const onPointerUp = () => document.body.classList.remove('cursor-pressed')
    const onScroll = () => {
      sections.forEach(section => {
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight * .78 && rect.bottom > 0) section.classList.add('is-visible')
      })
      const max = document.documentElement.scrollHeight - innerHeight
      const progress = max > 0 ? scrollY / max : 0
      document.documentElement.style.setProperty('--scroll-progress', `${progress * 100}%`)
    }
    const magneticElements = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const magneticMove = (event: PointerEvent) => {
      if (reduceMotion) return
      const element = event.currentTarget as HTMLElement
      const rect = element.getBoundingClientRect()
      const x = (event.clientX - rect.left - rect.width / 2) * .08
      const y = (event.clientY - rect.top - rect.height / 2) * .08
      element.style.transform = `translate3d(${x}px,${y}px,0)`
    }
    const magneticLeave = (event: PointerEvent) => {
      ;(event.currentTarget as HTMLElement).style.transform = 'translate3d(0,0,0)'
    }
    magneticElements.forEach(element => {
      element.addEventListener('pointermove', magneticMove)
      element.addEventListener('pointerleave', magneticLeave)
    })

    window.addEventListener('pointermove',onPointer)
    window.addEventListener('pointerleave',onPointerLeaveWindow)
    window.addEventListener('pointerover',onPointerOver)
    window.addEventListener('pointerout',onPointerOut)
    window.addEventListener('pointerdown',onPointerDown)
    window.addEventListener('pointerup',onPointerUp)
    window.addEventListener('scroll',onScroll,{passive:true})
    onScroll()

    const applyHash = () => {
      const hash = window.location.hash.slice(1)
      if (!hash || hash.startsWith('app/')) {
        if (!hash) return
        if (hash.startsWith('app/')) requestAnimationFrame(() => scrollTo({top:0,behavior:'auto'}))
        return
      }
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({behavior:'auto'}))
      requestAnimationFrame(onScroll)
    }
    window.addEventListener('popstate',applyHash)
    applyHash()

    return () => {
      observer.disconnect()

      window.removeEventListener('pointermove',onPointer)
      window.removeEventListener('pointerleave',onPointerLeaveWindow)
      window.removeEventListener('pointerover',onPointerOver)
      window.removeEventListener('pointerout',onPointerOut)
      window.removeEventListener('pointerdown',onPointerDown)
      window.removeEventListener('pointerup',onPointerUp)
      window.removeEventListener('scroll',onScroll)
      window.removeEventListener('popstate',applyHash)
      magneticElements.forEach(element => {
        element.removeEventListener('pointermove', magneticMove)
        element.removeEventListener('pointerleave', magneticLeave)
      })
    }
  }, [reduceMotion])

  const cursorStyle = { transform: `translate3d(${cursor.x}px,${cursor.y}px,0)`, '--cursor-angle': `${cursor.angle}deg`, '--cursor-stretch': `${cursor.stretch}px` } as CSSProperties

  const navigate = (id:string) => {
    setMenuOpen(false)
    setActive(id)
    window.history.pushState({section:id},'',`#${id}`)
    document.getElementById(id)?.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'})
  }

  return <MotionConfig reducedMotion="user">
    {!reduceMotion && <div className="creative-cursor" style={cursorStyle} aria-hidden="true"><i/><b/><span/></div>}
    <div className="scroll-progress" aria-hidden="true"><i/></div>
    <header className="creative-nav" aria-label="Primary navigation"><button className="name-lockup" onClick={() => navigate('top')}><strong>KAPISH</strong><span>BISHT</span></button><nav>{nav.map(([,label,id]) => <button key={id} className={active===id?'active':''} onClick={()=>navigate(id)}><span>{label}</span><i/></button>)}</nav><button className="menu-button" onClick={()=>setMenuOpen(open=>!open)} aria-expanded={menuOpen}><span>{menuOpen?'Close':'Menu'}</span><i/></button></header>
    {menuOpen && <div className="mobile-navigation">{nav.map(([,label,id],index)=><button key={id} onClick={()=>navigate(id)}><span>0{index+1}</span>{label}<i>↗</i></button>)}</div>}

    <main>
      <section className="hero-section" id="top">
        <div className="hero-meta"><span>CREATIVE FRONTEND</span><span>FULL-STACK</span><span>2024—NOW</span></div>
        <div className="hero-identity"><p>Kapish Bisht presents</p><KineticHeading tag="h1" lines={['Creative','developer.']} /></div>
        <InkCanvas />
        <div className="hero-foot"><p>I shape expressive interfaces and dependable full-stack experiences.</p><button data-magnetic onClick={()=>navigate('work')}>Explore selected work <span>↓</span></button></div>
        <div className="hero-index"><span>PORTFOLIO / 2026</span><b>INDIA <i/></b></div>
      </section>

      <section className="about-section editorial-section" id="about">
        <SectionTitle index="01" label="About" title="Design-minded code." aside="PROFILE / KAPISH BISHT" />
        <div className="about-layout"><p className="about-lead">I’m a <strong>Junior Web Developer</strong> and Full-Stack Developer focused on building useful, responsive interfaces with the same care as the systems behind them.</p><div className="about-details"><p>At NAM Software Solutions, I develop and maintain web experiences from frontend implementation through deployment considerations.</p><dl><div><dt>Experience</dt><dd>2+ years</dd></div><div><dt>Current role</dt><dd>Junior Web Developer</dd></div><div><dt>Since</dt><dd>April 2024</dd></div></dl></div></div>
      </section>

      <section className="experience-section editorial-section" id="experience">
        <SectionTitle index="02" label="Experience" title="Work in practice." aside="APRIL 2024 — PRESENT" />
        <div className="experience-layout"><aside><span>2024</span><i/><b>NOW</b></aside><div className="experience-copy"><p className="role-label">NAM SOFTWARE SOLUTIONS</p><KineticHeading tag="h3" lines={['Junior Web','Developer']} /><div className="experience-note"><span>RESPONSIBILITY</span><ul><li>Frontend development</li><li>Website maintenance and improvements</li><li>Responsive interface development</li><li>Independent development of the NAM website, including SEO</li></ul></div><a href="https://www.namsoftwares.in/" target="_blank" rel="noreferrer" className="support-transition">Visit company website <span>↗</span></a></div></div>
      </section>

      <section className="skills-section editorial-section" id="skills">
        <SectionTitle index="03" label="Capabilities" title="A practical stack." aside="PROJECTS / PRACTICE / EMERGING" />
        <div className="skills-layout">{systems.map(group=><article key={group.number} className={group.emerging?'is-emerging':''}><header><span>{group.number}</span><KineticHeading lines={[group.name]} />{group.emerging&&<b>Exploring</b>}</header><div>{group.skills.map(skill=><span key={skill}>{skill}<i>↗</i></span>)}</div></article>)}</div>
      </section>

      <section className="projects-section editorial-section" id="work">
        <SectionTitle index="04" label="Selected work" title="Built with intent." aside="03 PROJECTS / LIVE LINKS" />
        <div className="project-list">{orderedProjects.map((project,index)=><article className={`project project-${index + 1}`} key={project.id}>
          <a className="project-image" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live website`}>
            <img src={`/previews/${project.title==='Four Clover'?'four-clover':project.title==='NAM Software Solutions'?'nam-software':'coffee-bites'}.jpg`} alt={`${project.title} website preview`} loading="lazy"/>
            <div className="project-image-caption"><span>{project.category}</span><b>VIEW LIVE ↗</b></div>
          </a>
          <div className="project-copy"><span className="project-number">/0{index + 1}</span><KineticHeading lines={splitTitle(project.title)} /><p>{project.description}</p><dl><div><dt>Contribution</dt><dd>{project.contribution}</dd></div><div><dt>Technology</dt><dd>{project.stack.join(' · ')}</dd></div></dl><a href={project.href} target="_blank" rel="noreferrer">Open live website <span>↗</span></a></div>
        </article>)}</div>
      </section>

      <section className="playground-section editorial-section" id="playground">
        <SectionTitle index="05" label="Playground" title="Where curiosity becomes interface." aside="LIVE EXPERIMENTS / 02" />
        <div className="playground-switcher"><button className={playgroundMode==='ink'?'active':''} onClick={()=>setPlaygroundMode('ink')}>01 / Digital ink</button><button className={playgroundMode==='type'?'active':''} onClick={()=>setPlaygroundMode('type')}>02 / Variable type</button></div>
        {playgroundMode==='ink'?<div className="experiment-canvas"><InkCanvas compact/><div className="experiment-caption"><span>MOVE / TOUCH / CLICK</span><strong>Liquid signal</strong><p>An interactive orange mark that bends gently around your presence.</p></div></div>:<TypeExperiment />}
      </section>

      <section className="contact-section" id="contact"><div className="contact-mark" aria-hidden="true"><span>KB</span></div><SectionTitle index="06" label="Contact" title="Let’s make something memorable." aside="OPEN TO A CONVERSATION" /><a className="email-link" href="mailto:retroo.incognito@gmail.com"><span>START A MESSAGE</span><strong>retroo.incognito@gmail.com</strong><i>↗</i></a><footer><span>KAPISH BISHT</span><a href="https://github.com/kapish-bisht" target="_blank" rel="noreferrer">GITHUB ↗</a><button onClick={()=>navigate('top')}>BACK TO TOP ↑</button></footer></section>
    </main>
  </MotionConfig>
}

function TypeExperiment() {
  const [offset, setOffset] = useState(0)
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setOffset(((event.clientX - rect.left) / rect.width - 0.5) * 14)
  }

  return (
    <div className="type-experiment" onPointerMove={handlePointerMove}>
      <p>HOVER THE LETTERFORM</p>
      <h3
        style={{
          letterSpacing: `${-7 + offset * 0.12}px`,
          transform: `skewX(${offset * 0.18}deg)`,
        }}
      >
        TYPE / PLAY / 02
      </h3>
      <div className="type-ruler"><span>400</span><i/><span>800</span></div>
    </div>
  )
}

function KineticHeading({ lines, tag = 'h2', className = '' }: { lines: string[]; tag?: 'h1' | 'h2' | 'h3'; className?: string }) {
  const HeadingTag = tag
  return (
    <HeadingTag className={`kinetic-heading ${className}`}>
      {lines.map((line, index) => (
        <span className="kinetic-line" key={`${line}-${index}`}>
          <span className={`kinetic-line-inner kinetic-from-${index % 2 === 0 ? 'left' : 'right'}`} style={{ '--kinetic-index': index } as CSSProperties}>{line}</span>
        </span>
      ))}
    </HeadingTag>
  )
}

function splitTitle(title: string) {
  if (title.includes(' — ')) return title.split(' — ')
  const words = title.split(' ')
  if (words.length === 2) return words
  if (words.length <= 2) return [title]
  const splitAt = Math.ceil(words.length / 2)
  return [words.slice(0, splitAt).join(' '), words.slice(splitAt).join(' ')]
}
