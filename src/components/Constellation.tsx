import { useEffect, useRef, useState } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; label: string }

type ConstellationProps = { labels: string[] }

/**
 * A small systems graph: drifting technology nodes, edges between neighbours,
 * and a pointer that pulls the nearest ones in. Canvas only — no 3D library.
 */
export function Constellation({ labels }: ConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [nodeCount, setNodeCount] = useState(labels.length)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999, active: false }
    const styles = getComputedStyle(document.documentElement)
    let accent = styles.getPropertyValue('--accent').trim() || '#c9f24f'
    let muted = styles.getPropertyValue('--muted').trim() || '#9a9e9b'

    let width = 0
    let height = 0
    let dpr = 1
    let particles: Particle[] = []
    let frame = 0
    let lastTime = performance.now()

    const spacing = () => (width < 460 ? 96 : 120)

    // Nodes live inside an inset so their labels never collide with the corner meta.
    const bounds = () => ({
      x0: 26,
      x1: Math.max(27, width - 26),
      y0: 44,
      y1: Math.max(45, height - 34),
    })

    const limit = () => (width < 460 ? Math.min(14, labels.length) : labels.length)

    const seed = () => {
      const box = bounds()
      particles = labels.slice(0, limit()).map((label) => ({
        x: box.x0 + Math.random() * (box.x1 - box.x0),
        y: box.y0 + Math.random() * (box.y1 - box.y0),
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        label,
      }))
    }

    const draw = () => {
      if (!width || !height) return
      ctx.clearRect(0, 0, width, height)
      const range = spacing()

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i]!
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j]!
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > range) continue
          ctx.globalAlpha = (1 - distance / range) * 0.15
          ctx.strokeStyle = muted
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      if (pointer.active) {
        for (const particle of particles) {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y)
          if (distance > 160) continue
          ctx.globalAlpha = (1 - distance / 160) * 0.5
          ctx.strokeStyle = accent
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }
      }

      const distanceToPointer = (particle: Particle) =>
        pointer.active ? Math.hypot(particle.x - pointer.x, particle.y - pointer.y) : Infinity
      const ordered = [...particles].sort((a, b) => distanceToPointer(a) - distanceToPointer(b))

      for (const particle of ordered) {
        const near = distanceToPointer(particle) < 160
        ctx.globalAlpha = near ? 1 : 0.55
        ctx.fillStyle = near ? accent : muted
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, near ? 2.6 : 1.7, 0, Math.PI * 2)
        ctx.fill()
      }

      // Labels are placed greedily: a label that would collide with one already
      // drawn is skipped, which keeps the map legible instead of stacking text.
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace'
      const placed: Array<{ left: number; right: number; top: number; bottom: number }> = []
      for (const particle of ordered) {
        const near = distanceToPointer(particle) < 160
        const alignRight = particle.x > width - 96
        const textWidth = ctx.measureText(particle.label).width
        const anchor = particle.x + (alignRight ? -7 : 7)
        const left = alignRight ? anchor - textWidth : anchor
        const box = {
          left: left - 3,
          right: left + textWidth + 3,
          top: particle.y - 16,
          bottom: particle.y - 4,
        }
        const collides = placed.some(
          (other) =>
            box.left < other.right &&
            box.right > other.left &&
            box.top < other.bottom &&
            box.bottom > other.top,
        )
        if (collides) continue
        placed.push(box)

        ctx.globalAlpha = near ? 0.95 : 0.38
        ctx.fillStyle = near ? accent : muted
        ctx.textAlign = alignRight ? 'right' : 'left'
        ctx.fillText(particle.label, anchor, particle.y - 6)
        ctx.textAlign = 'left'
      }

      if (pointer.active) {
        ctx.globalAlpha = 0.55
        ctx.strokeStyle = accent
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 3, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.globalAlpha = 1
    }

    const step = (now: number) => {
      const delta = Math.min(32, now - lastTime) / 16.67
      lastTime = now
      for (const particle of particles) {
        particle.x += particle.vx * delta
        particle.y += particle.vy * delta

        if (pointer.active) {
          const dx = pointer.x - particle.x
          const dy = pointer.y - particle.y
          const distance = Math.hypot(dx, dy)
          if (distance < 170 && distance > 0.001) {
            particle.x += (dx / distance) * 0.16 * delta
            particle.y += (dy / distance) * 0.16 * delta
          }
        }

        const box = bounds()
        if (particle.x < box.x0) particle.x = box.x1
        if (particle.x > box.x1) particle.x = box.x0
        if (particle.y < box.y0) particle.y = box.y1
        if (particle.y > box.y1) particle.y = box.y0
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      setNodeCount(limit())

      if (!particles.length || particles.length !== limit()) {
        seed()
      } else {
        for (const particle of particles) {
          particle.x = Math.min(particle.x, width)
          particle.y = Math.min(particle.y, height)
        }
      }
      draw()
    }

    const readColors = () => {
      const computed = getComputedStyle(document.documentElement)
      accent = computed.getPropertyValue('--accent').trim() || accent
      muted = computed.getPropertyValue('--muted').trim() || muted
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
      if (reduced) draw()
    }

    const onPointerLeave = () => {
      pointer.active = false
      if (reduced) draw()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(wrap)
    wrap.addEventListener('pointermove', onPointerMove)
    wrap.addEventListener('pointerleave', onPointerLeave)

    const themeObserver = new MutationObserver(() => {
      readColors()
      draw()
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    resize()
    if (!reduced) frame = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      themeObserver.disconnect()
      wrap.removeEventListener('pointermove', onPointerMove)
      wrap.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [labels])

  return (
    <div
      ref={wrapRef}
      className="relative h-[320px] w-full overflow-hidden border border-[var(--line)] bg-[var(--bg-soft)] sm:h-[400px] lg:h-[470px]"
    >
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="relative block h-full w-full"
        role="img"
        aria-label={`Interactive map of ${labels.length} technologies used across the projects`}
      />
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-3">
        <div className="mono flex items-center justify-between text-[var(--muted)]">
          <span>systems / map</span>
          <span>{nodeCount} nodes</span>
        </div>
        <div className="mono flex items-center justify-between text-[var(--muted)]">
          <span className="hidden sm:inline">move the cursor</span>
          <span className="sm:hidden">tap and drag</span>
          <span>2026</span>
        </div>
      </div>
    </div>
  )
}
