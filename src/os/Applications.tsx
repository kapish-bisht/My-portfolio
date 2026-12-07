import { useState } from 'react'
import { projects, systems } from '../data/content'
import type { AppId } from './types'

const appMeta: Record<AppId, { index: string; title: string; subtitle: string }> = {
  about: { index: '01', title: 'Profile', subtitle: 'Identity record' },
  experience: { index: '02', title: 'Experience', subtitle: 'Professional history' },
  skills: { index: '03', title: 'Capabilities', subtitle: 'Technical systems' },
  projects: { index: '04', title: 'Project Cinema', subtitle: 'Selected work' },
  education: { index: '05', title: 'Education', subtitle: 'Academic record' },
  contact: { index: '06', title: 'Contact', subtitle: 'Open transmission' },
  terminal: { index: '07', title: 'Terminal', subtitle: 'Controlled portfolio shell' },
}

export function ApplicationHeader({ id }: { id: AppId }) {
  const meta = appMeta[id]
  return <div className="app-header"><div><span>{meta.index}</span><strong>{meta.title}</strong></div><small>{meta.subtitle}</small></div>
}

export function AboutApp() {
  return <div className="application about-app">
    <ApplicationHeader id="about" />
    <div className="profile-hero"><p className="app-kicker">PROFILE / KAPISH BISHT</p><h2>Kapish<br/><em>Bisht.</em></h2><div className="availability"><i/> Available for opportunities</div></div>
    <div className="profile-grid">
      <section><span>Designation</span><strong>Junior Web Developer<br/>Full-Stack Developer</strong></section>
      <section><span>Experience</span><strong>2+ years</strong></section>
      <section><span>Current workplace</span><strong>NAM Software Solutions</strong></section>
      <section><span>Since</span><strong>April 2024</strong></section>
    </div>
    <div className="focus-panel"><span>FOCUS AREAS</span><div>{['Frontend Engineering','Website Development & Maintenance','MERN Stack','MEAN Stack','Creative UI Engineering','AI & Emerging Technologies'].map(item => <b key={item}>{item}</b>)}</div></div>
  </div>
}

export function ExperienceApp() {
  return <div className="application timeline-app">
    <ApplicationHeader id="experience" />
    <div className="experience-layout">
      <aside><span>APR 2024</span><i/><b>NOW</b></aside>
      <main><p className="app-kicker">01 / CURRENT ROLE</p><h2>Junior Web<br/><em>Developer.</em></h2><h3>NAM Software Solutions</h3><div className="role-period">APRIL 2024 — PRESENT</div>
        <ul className="responsibilities">{['Frontend development','Website maintenance','Website improvements','Responsive interface development','Independent development of the NAM Software Solutions website, including SEO'].map(item => <li key={item}>{item}</li>)}</ul>
        <a className="external-link" href="https://www.namsoftwares.in/" target="_blank" rel="noreferrer">Visit NAM Software Solutions <span>↗</span></a>
      </main>
    </div>
  </div>
}

export function SkillsApp() {
  const [active, setActive] = useState('MERN Stack')
  return <div className="application skills-app">
    <ApplicationHeader id="skills" />
    <div className="skills-layout"><aside><p className="app-kicker">TECHNICAL INDEX</p><h2>Systems<br/><em>& practice.</em></h2><div className="skill-active"><span>INSPECTING</span><strong>{active}</strong></div></aside>
      <div className="skill-groups">{systems.map(group => <section key={group.number} className={group.emerging ? 'emerging' : ''}><div className="skill-group-title"><span>{group.number}</span><strong>{group.name}</strong>{group.note && <small>{group.note}</small>}</div><div className="skill-tags">{group.skills.map(skill => <button className={active === skill ? 'active' : ''} key={skill} onClick={() => setActive(skill)}>{skill}<i>+</i></button>)}</div></section>)}</div>
    </div>
  </div>
}

export function ProjectsApp() {
  const [selected, setSelected] = useState(0)
  const project = projects[selected]
  return <div className="application projects-app">
    <ApplicationHeader id="projects" />
    <div className="cinema-layout">
      <aside className="project-rail"><p className="app-kicker">PROJECT INDEX</p>{projects.map((item, index) => <button key={item.id} className={selected === index ? 'active' : ''} onClick={() => setSelected(index)}><span>{item.id}</span><strong>{item.title}</strong><i>↗</i></button>)}</aside>
      <main className="project-cinema" key={project.id}><div className="cinema-preview"><div className="browser-bar"><div><i/><i/><i/></div><span>{project.href.replace('https://','').replace(/\/$/,'')}</span><b>LIVE</b></div><div className={`cinema-art art-${project.id}`}><span>{project.category}</span><strong>{project.title}</strong><div><i/><i/><i/></div></div></div>
        <div className="project-info"><div><p className="app-kicker">{project.category}</p><h2>{project.title}</h2></div><p>{project.description}</p><div className="project-contribution"><span>MY CONTRIBUTION</span><p>{project.contribution}</p></div><div className="project-stack">{project.stack.map(item => <b key={item}>{item}</b>)}</div><a className="external-link" href={project.href} target="_blank" rel="noreferrer">Visit live website <span>↗</span></a></div>
      </main>
    </div>
  </div>
}

export function EducationApp() {
  return <div className="application education-app">
    <ApplicationHeader id="education" />
    <div className="education-layout"><p className="app-kicker">ACADEMIC RECORD</p><h2>Continuous<br/><em>learning.</em></h2><div className="education-record"><div><span>Program</span><strong>Bachelor of Computer Applications</strong><small>BCA</small></div><div><span>Institution</span><strong>Lovely Professional University</strong></div><div><span>Mode</span><strong>Distance education</strong></div><div><span>Period</span><strong>2024 — 2027 <small>Expected</small></strong></div></div></div>
  </div>
}

export function ContactApp() {
  return <div className="application contact-app">
    <ApplicationHeader id="contact" />
    <div className="contact-layout"><p className="app-kicker">OPEN CHANNEL</p><h2>Let’s build<br/><em>something useful.</em></h2><a href="mailto:retroo.incognito@gmail.com" className="email-link"><span>Email transmission</span><strong>retroo.incognito@gmail.com</strong><i>↗</i></a><a href="https://github.com/kapish-bisht" target="_blank" rel="noreferrer" className="social-link">GitHub <span>↗</span></a></div>
  </div>
}
