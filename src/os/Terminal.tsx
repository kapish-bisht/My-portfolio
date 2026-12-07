import { useRef, useState } from 'react'
import type { AppId } from './types'

const responses: Record<string, string[]> = {
  help: ['Available commands:', '  about       profile and focus areas', '  skills      technical capabilities', '  experience  current professional role', '  projects    selected project index', '  contact     email and GitHub', '  date        local system date', '  clear       clear terminal'],
  about: ['Kapish Bisht', 'Junior Web Developer / Full-Stack Developer', 'NAM Software Solutions — April 2024 to Present', '2+ years of professional experience'],
  skills: ['MERN and MEAN ecosystems', 'React, Angular, JavaScript, TypeScript, HTML, CSS, SCSS', 'Node.js, Express.js, MongoDB', 'Creative UI, responsive design, motion, design systems', 'AI: LLMs, prompt engineering, RAG, AI API integration'],
  experience: ['Junior Web Developer — NAM Software Solutions', 'April 2024 — Present', 'Frontend development, website maintenance, improvements, responsive interfaces', 'Independently developed the NAM Software Solutions website, including SEO'],
  projects: ['01  FOUR CLOVER — fourclover-sigma.vercel.app', '02  NAM SOFTWARE SOLUTIONS — namsoftwares.in', '03  COFFEE & BITES — coffeandbites.vercel.app'],
  contact: ['Email: retroo.incognito@gmail.com', 'GitHub: github.com/kapish-bisht'],
}

export function TerminalApp({ onNavigate }: { onNavigate: (id: AppId) => void }) {
  const [lines, setLines] = useState<string[]>(['KAPISH.OS portfolio shell v1.0', 'Type “help” to inspect available commands.'])
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const run = (value: string) => {
    const command = value.trim().toLowerCase()
    if (!command) return
    if (command === 'clear') { setLines([]); return }
    if (command === 'date') { setLines(previous => [...previous, `visitor:~$ ${value}`, new Date().toString()]); return }
    if (responses[command]) { setLines(previous => [...previous, `visitor:~$ ${value}`, ...responses[command]]); return }
    if (['about','skills','experience','projects','contact'].includes(command)) onNavigate(command as AppId)
    setLines(previous => [...previous, `visitor:~$ ${value}`, `command not found: ${command}`, 'Try “help”.'])
  }
  return <div className="application terminal-app" onClick={() => inputRef.current?.focus()}>
    <div className="terminal-top"><span>KAPISH.OS / SHELL</span><span>SAFE MODE</span></div>
    <div className="terminal-output">{lines.map((line, index) => <div key={`${line}-${index}`} className={line.startsWith('visitor:') ? 'prompt-line' : ''}>{line}</div>)}</div>
    <form className="terminal-input" onSubmit={event => { event.preventDefault(); run(input); setInput('') }}>
      <label><span>visitor@kapish:~$</span><input ref={inputRef} value={input} onChange={event => setInput(event.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false}/></label>
    </form>
  </div>
}
