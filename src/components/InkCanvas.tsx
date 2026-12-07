import { useEffect, useRef } from 'react'

export default function InkCanvas({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    let width = 0
    let height = 0
    let mouse = { x: 0, y: 0, active: false }
    let trail: { x: number; y: number; life: number }[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const cx = width * (compact ? .55 : .58)
      const cy = height * (compact ? .52 : .49)
      const radius = Math.min(width, height) * (compact ? .22 : .29)
      const pointerOffsetX = mouse.active ? (mouse.x - cx) * .12 : 0
      const pointerOffsetY = mouse.active ? (mouse.y - cy) * .12 : 0

      ctx.save()
      ctx.translate(cx + pointerOffsetX, cy + pointerOffsetY)
      ctx.fillStyle = '#FF5A1F'
      ctx.beginPath()
      for (let i = 0; i <= 180; i++) {
        const angle = (i / 180) * Math.PI * 2
        const breathe = reduced ? 0 : Math.sin(time * .0012 + i * .09) * 5
        const pointerPull = mouse.active ? Math.max(0, 1 - Math.hypot(mouse.x - cx, mouse.y - cy) / (radius * 2.2)) * 7 : 0
        const r = radius + breathe + pointerPull
        const x = Math.cos(angle) * r * 1.04
        const y = Math.sin(angle) * r * .86
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()

      ctx.globalAlpha = .12
      ctx.beginPath()
      ctx.arc(-radius * .2, radius * .18, radius * .72, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      trail = trail.filter(point => point.life > 0)
      trail.forEach(point => {
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,90,31,${point.life * .24})`
        ctx.arc(point.x, point.y, 3 + point.life * 12, 0, Math.PI * 2)
        ctx.fill()
        point.life *= .955
      })

      if (!reduced && visible) raf = requestAnimationFrame(draw)
      else raf = 0
    }

    const pointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true }
      if (trail.length > 45) trail.shift()
      trail.push({ x: mouse.x, y: mouse.y, life: 1 })
    }
    const pointerLeave = () => { mouse.active = false }
    const pointerDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      for (let i = 0; i < 18; i++) trail.push({ x: x + (Math.random() - .5) * 28, y: y + (Math.random() - .5) * 28, life: 1 })
    }

    const handleVisibilityChange = () => {
      visible = document.visibilityState === 'visible'
      if (visible) raf = requestAnimationFrame(draw)
      else cancelAnimationFrame(raf)
    }

    const viewportObserver = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting && document.visibilityState === 'visible'
      if (visible && !raf) raf = requestAnimationFrame(draw)
      else if (!visible) cancelAnimationFrame(raf)
    }, { rootMargin: '100px' })
    viewportObserver.observe(canvas)

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('visibilitychange', handleVisibilityChange)
    canvas.addEventListener('pointermove', pointerMove)
    canvas.addEventListener('pointerleave', pointerLeave)
    canvas.addEventListener('pointerdown', pointerDown)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('visibilitychange', handleVisibilityChange)
      canvas.removeEventListener('pointermove', pointerMove)
      canvas.removeEventListener('pointerleave', pointerLeave)
      canvas.removeEventListener('pointerdown', pointerDown)
      viewportObserver.disconnect()
    }
  }, [compact])

  return <canvas ref={canvasRef} className="ink-canvas" aria-label="Interactive orange ink artwork" />
}
