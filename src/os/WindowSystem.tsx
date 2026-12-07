import { motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import type { OsWindow } from './types'

export type WindowActions = {
  close: (id: OsWindow['id']) => void
  minimize: (id: OsWindow['id']) => void
  maximize: (id: OsWindow['id']) => void
  focus: (id: OsWindow['id']) => void
  move: (id: OsWindow['id'], x: number, y: number) => void
}

export function WindowSystem({ windows, actions, children }: { windows: OsWindow[]; actions: WindowActions; children: (id: OsWindow['id']) => ReactNode }) {
  const dragRef = useRef<{ id: OsWindow['id']; dx: number; dy: number } | null>(null)
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (!dragRef.current) return
      actions.move(dragRef.current.id, event.clientX - dragRef.current.dx, event.clientY - dragRef.current.dy)
    }
    const up = () => { dragRef.current = null }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
  }, [actions])
  return <div className="window-layer">{windows.map(window => !window.minimized && <motion.section key={window.id} className={`os-window ${window.maximized ? 'is-maximized' : ''}`} role="dialog" aria-label={window.title} initial={{ opacity: 0, scale: .92, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .88, y: 30 }} transition={{ duration: .38, ease: [.22,1,.36,1] }} style={{ zIndex: window.z, left: window.maximized ? 18 : window.x, top: window.maximized ? 74 : window.y, width: window.maximized ? 'calc(100% - 36px)' : undefined, height: window.maximized ? 'calc(100% - 154px)' : undefined }} onPointerDown={() => actions.focus(window.id)}>
      <header className="window-titlebar" onDoubleClick={() => actions.maximize(window.id)} onPointerDown={event => { if (window.maximized || globalThis.innerWidth <= 760) return; const rect = event.currentTarget.closest('.os-window')?.getBoundingClientRect(); if (rect) dragRef.current = { id: window.id, dx: event.clientX - rect.left, dy: event.clientY - rect.top }; actions.focus(window.id) }}>
        <div className="window-controls"><button onClick={event => { event.stopPropagation(); actions.close(window.id) }} aria-label={`Close ${window.title}`}><span>×</span></button><button onClick={event => { event.stopPropagation(); actions.minimize(window.id) }} aria-label={`Minimize ${window.title}`}><span>−</span></button><button onClick={event => { event.stopPropagation(); actions.maximize(window.id) }} aria-label={`${window.maximized ? 'Restore' : 'Maximize'} ${window.title}`}><span>□</span></button></div>
        <div className="window-title"><span>{window.icon}</span><strong>{window.title}</strong></div><div className="window-meta">{String(window.z).padStart(2,'0')}</div>
      </header>
      <div className="window-content">{children(window.id)}</div>
    </motion.section>)}</div>
}
