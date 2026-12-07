import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function BootSequence({ open, onComplete, replayKey }: { open: boolean; onComplete: () => void; replayKey: number }) {
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    if (!open) return
    setPhase(0)
    const timers = [window.setTimeout(() => setPhase(1), 450), window.setTimeout(() => setPhase(2), 1100), window.setTimeout(() => setPhase(3), 1750)]
    return () => timers.forEach(window.clearTimeout)
  }, [open, replayKey])
  return <AnimatePresence>{open && <motion.div className="boot-screen-os" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55 }} role="dialog" aria-label="KAPISH.OS startup sequence">
    <button className="boot-skip" onClick={onComplete}>Skip intro <kbd>ESC</kbd></button>
    <motion.div className="boot-power" animate={phase > 0 ? { opacity: 1 } : { opacity: .25 }}><span/><i/></motion.div>
    <div className="boot-system">
      <div className="boot-logo">KAPISH<span>.OS</span></div>
      <div className="boot-lines">{['Identity kernel mounted','Professional profile indexed','Project cinema connected','Workspace ready'].map((line, index) => <motion.div key={line} initial={{ opacity: 0, x: -8 }} animate={phase >= index ? { opacity: 1, x: 0 } : {}}><i/> <span>{line}</span><b>{phase >= index ? 'OK' : '•••'}</b></motion.div>)}</div>
      <div className="boot-progress"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: phase === 3 ? 1 : phase / 3 }} transition={{ duration: .7 }}/></div>
    </div>
    {phase === 3 && <motion.button className="boot-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onComplete}>Enter workspace <span>↗</span></motion.button>}
  </motion.div>}</AnimatePresence>
}
