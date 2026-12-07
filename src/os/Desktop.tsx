import { useEffect, useState } from 'react'
import type { AppId, OsWindow } from './types'

export const apps: { id: AppId; title: string; icon: string; code: string }[] = [
  { id: 'about', title: 'About Me', icon: 'KB', code: '01' },
  { id: 'experience', title: 'Experience', icon: 'EX', code: '02' },
  { id: 'skills', title: 'Skills', icon: 'SK', code: '03' },
  { id: 'projects', title: 'Projects', icon: 'PJ', code: '04' },
  { id: 'education', title: 'Education', icon: 'ED', code: '05' },
  { id: 'contact', title: 'Contact', icon: 'CT', code: '06' },
  { id: 'terminal', title: 'Terminal', icon: '>_', code: '07' },
]

export function Desktop({ windows, openApp, replayBoot, openPalette, openAssistant }: { windows: OsWindow[]; openApp: (id: AppId) => void; replayBoot: () => void; openPalette: () => void; openAssistant: () => void }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(timer) }, [])
  const date = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: '2-digit' })
  const time = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  return <>
    <div className="desktop-aurora" aria-hidden="true"><i/><i/><i/></div>
    <header className="menu-bar"><button className="os-wordmark" onClick={() => openApp('about')} aria-label="Open About Me"><strong>KAPISH</strong><span>.OS</span></button><div className="menu-items"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div><div className="menu-status"><button onClick={openPalette} aria-label="Open command palette">⌕</button><button onClick={openAssistant} aria-label="Open portfolio assistant"><i/> ASSIST</button><span>{date}</span><strong>{time}</strong></div></header>
    <main className="desktop-space">
      <section className="desktop-identity"><p>KAPISH BISHT / DIGITAL WORKSPACE</p><h1>Building<br/><em>at the edge.</em></h1><div><span>Junior Web Developer</span><i/><span>Full-Stack Developer</span></div></section>
      <section className="desktop-shortcuts" aria-label="Desktop applications">{apps.map(app => <button key={app.id} onClick={() => openApp(app.id)} aria-label={`Open ${app.title}`}><span className={`shortcut-icon icon-${app.id}`}><b>{app.icon}</b><i>{app.code}</i></span><strong>{app.title}</strong></button>)}</section>
      <aside className="desktop-status"><div><span>SYSTEM</span><strong><i/> NOMINAL</strong></div><div><span>LOCAL TIME</span><strong>{time}</strong></div><div><span>RECORD</span><strong>2+ YEARS</strong></div><button onClick={replayBoot}>Replay startup <span>↗</span></button></aside>
    </main>
    <nav className="app-dock" aria-label="Application dock">{apps.map(app => { const win = windows.find(item => item.id === app.id); return <button key={app.id} className={`${win ? 'has-window' : ''} ${win && !win.minimized ? 'active' : ''}`} onClick={() => win ? openApp(app.id) : openApp(app.id)} aria-label={`Open ${app.title}`}><span className={`dock-icon icon-${app.id}`}><b>{app.icon}</b></span><small>{app.title}</small>{win && <i/>}</button> })}<button className="dock-assist" onClick={openAssistant} aria-label="Open assistant"><span>AI</span><small>Assistant</small></button></nav>
  </>
}
