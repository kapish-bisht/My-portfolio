import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { apps, Desktop } from './Desktop'
import { WindowSystem } from './WindowSystem'
import type { AppId, OsWindow } from './types'
import { AboutApp, ExperienceApp, SkillsApp, ProjectsApp, EducationApp, ContactApp } from './Applications'
import { TerminalApp } from './Terminal'
import { BootSequence } from './BootSequence'
import { CommandPalette } from './CommandPalette'
import { Assistant } from './Assistant'

const appTitles: Record<AppId, string> = { about:'About Me', experience:'Experience', skills:'Skills', projects:'Projects', education:'Education', contact:'Contact', terminal:'Terminal' }
const appIcons: Record<AppId, string> = { about:'KB', experience:'EX', skills:'SK', projects:'PJ', education:'ED', contact:'CT', terminal:'>_' }

export default function OsApp() {
  const [bootOpen, setBootOpen] = useState(() => !sessionStorage.getItem('kapish-os-seen'))
  const [replayKey, setReplayKey] = useState(0)
  const [windows, setWindows] = useState<OsWindow[]>([])
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [topZ, setTopZ] = useState(10)

  const completeBoot = () => { sessionStorage.setItem('kapish-os-seen','1'); setBootOpen(false) }
  const replayBoot = () => { setReplayKey(key => key + 1); setBootOpen(true) }
  const openApp = (id: AppId) => {
    setWindows(current => {
      const existing = current.find(window => window.id === id)
      if (existing) return current.map(window => window.id === id ? { ...window, minimized:false, z: topZ + 1 } : window)
      const index = apps.findIndex(app => app.id === id)
      const cascade = (index % 4) * 28
      return [...current, { id, title: appTitles[id], icon: appIcons[id], status:'open', minimized:false, maximized:false, z:topZ + 1, x:130 + cascade, y:110 + cascade }]
    })
    setTopZ(z => z + 1)
    if (window.location.hash !== `#app/${id}`) window.history.pushState({ app:id }, '', `#app/${id}`)
  }
  const closeApp = (id: AppId) => { setWindows(current => current.filter(window => window.id !== id)); if (window.location.hash === `#app/${id}`) window.history.pushState({}, '', window.location.pathname) }
  const minimizeApp = (id: AppId) => setWindows(current => current.map(window => window.id === id ? { ...window, minimized:true } : window))
  const maximizeApp = (id: AppId) => setWindows(current => current.map(window => window.id === id ? { ...window, maximized:!window.maximized } : window))
  const moveApp = (id: AppId, x: number, y: number) => setWindows(current => current.map(window => window.id === id ? { ...window, x:Math.max(-120,Math.min(globalThis.innerWidth - 200,x)), y:Math.max(56,Math.min(globalThis.innerHeight - 100,y)) } : window))

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen(open => !open) }
      if (event.key === 'Escape') { if (bootOpen) completeBoot(); else if (paletteOpen) setPaletteOpen(false); else if (assistantOpen) setAssistantOpen(false); else setWindows(current => { const active = [...current].sort((a,b) => b.z-a.z)[0]; return active ? current.filter(window => window.id !== active.id) : current }) }
    }
    const handlePop = () => { const match = window.location.hash.match(/^#app\/([a-z]+)$/); if (match) openApp(match[1] as AppId) }
    window.addEventListener('keydown', handleKey); window.addEventListener('popstate', handlePop)
    handlePop()
    return () => { window.removeEventListener('keydown',handleKey); window.removeEventListener('popstate',handlePop) }
  }, [bootOpen,paletteOpen,assistantOpen,topZ])

  const renderApp = (id: AppId) => {
    if (id === 'about') return <AboutApp />
    if (id === 'experience') return <ExperienceApp />
    if (id === 'skills') return <SkillsApp />
    if (id === 'projects') return <ProjectsApp />
    if (id === 'education') return <EducationApp />
    if (id === 'contact') return <ContactApp />
    return <TerminalApp onNavigate={openApp}/>
  }

  return <MotionConfig reducedMotion="user"><div className="kapish-os"><Desktop windows={windows} openApp={openApp} replayBoot={replayBoot} openPalette={() => setPaletteOpen(true)} openAssistant={() => setAssistantOpen(true)} /><AnimatePresence><WindowSystem windows={windows} actions={{ close:closeApp, minimize:minimizeApp, maximize:maximizeApp, focus:openApp, move:moveApp }}>{renderApp}</WindowSystem></AnimatePresence><CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onRun={openApp}/><Assistant open={assistantOpen} onClose={() => setAssistantOpen(false)} onNavigate={openApp}/><BootSequence open={bootOpen} onComplete={completeBoot} replayKey={replayKey}/></div></MotionConfig>
}
