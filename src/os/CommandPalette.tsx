import { useEffect, useMemo, useRef, useState } from 'react'
import type { AppId } from './types'

const commands: { id: AppId; title: string; subtitle: string }[] = [
  { id: 'about', title: 'Open About', subtitle: 'Profile application' },
  { id: 'experience', title: 'Open Experience', subtitle: 'Professional history' },
  { id: 'skills', title: 'Open Skills', subtitle: 'Technical capabilities' },
  { id: 'projects', title: 'Open Projects', subtitle: 'Project Cinema' },
  { id: 'education', title: 'Open Education', subtitle: 'Academic record' },
  { id: 'contact', title: 'Open Contact', subtitle: 'Email and GitHub' },
  { id: 'terminal', title: 'Open Terminal', subtitle: 'Controlled portfolio shell' },
]

export function CommandPalette({ open, onClose, onRun }: { open: boolean; onClose: () => void; onRun: (id: AppId) => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const filtered = useMemo(() => commands.filter(item => `${item.title} ${item.subtitle}`.toLowerCase().includes(query.toLowerCase())), [query])
  useEffect(() => { if (open) { setQuery(''); requestAnimationFrame(() => inputRef.current?.focus()) } }, [open])
  if (!open) return null
  return <div className="palette-backdrop-os" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><div className="command-palette" role="dialog" aria-label="Command palette"><div className="palette-input"><span>⌕</span><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') onClose(); if (event.key === 'Enter' && filtered[0]) { onRun(filtered[0].id); onClose() } }} placeholder="Search applications..."/><kbd>ESC</kbd></div><div className="palette-results">{filtered.map((item, index) => <button key={item.id} onClick={() => { onRun(item.id); onClose() }} className={index === 0 ? 'highlighted' : ''}><span><b>{item.title}</b><small>{item.subtitle}</small></span><i>↗</i></button>)}</div></div></div>
}
