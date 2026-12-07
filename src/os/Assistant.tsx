import { useState } from 'react'
import type { AppId } from './types'

export function Assistant({ open, onClose, onNavigate }: { open: boolean; onClose: () => void; onNavigate: (id: AppId) => void }) {
  const [query, setQuery] = useState('')
  const [messages, setMessages] = useState<string[]>(['Local portfolio assistant ready.', 'Ask about my role, experience, stack, projects, or contact.'])
  const answer = (value: string) => {
    const q = value.toLowerCase()
    let response = 'I can help with my profile, experience, technology stack, projects, or contact information.'
    if (q.includes('name') || q.includes('who')) response = 'I’m Kapish Bisht, a Junior Web Developer and Full-Stack Developer.'
    else if (q.includes('experience') || q.includes('job')) response = 'I work at NAM Software Solutions as a Junior Web Developer since April 2024.'
    else if (q.includes('skill') || q.includes('stack') || q.includes('technology')) response = 'My work includes MERN and MEAN, React, Angular, TypeScript, Node.js, Express.js, MongoDB, UI engineering, and SEO.'
    else if (q.includes('project') || q.includes('work')) response = 'My three featured projects are Four Clover, NAM Software Solutions, and Coffee & Bites.'
    else if (q.includes('contact') || q.includes('email')) response = 'Email: retroo.incognito@gmail.com'
    setMessages(previous => [...previous, `You: ${value}`, `K0: ${response}`])
  }
  if (!open) return null
  return <aside className="assistant" role="dialog" aria-label="Portfolio assistant"><header><div><i/> <strong>ASSISTANT</strong></div><button onClick={onClose} aria-label="Close assistant">×</button></header><div className="assistant-log">{messages.map((message, index) => <p className={index % 2 ? 'assistant-response' : ''} key={`${message}-${index}`}>{message}</p>)}</div><div className="assistant-actions"><button onClick={() => onNavigate('experience')}>Experience</button><button onClick={() => onNavigate('projects')}>Projects</button><button onClick={() => onNavigate('contact')}>Contact</button></div><form onSubmit={event => { event.preventDefault(); if (query.trim()) { answer(query.trim()); setQuery('') } }}><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Ask about KAPISH.OS" aria-label="Ask portfolio assistant"/><button type="submit">↑</button></form></aside>
}
