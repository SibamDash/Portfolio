import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 12)
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors ${
        scrolled
          ? 'border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-5 sm:px-8">
        <a
          href="#top"
          className="logo flex items-center gap-3"
          aria-label={`${profile.name} — top of page`}
        >
          <span className="logo-mark" aria-hidden="true">
            <span className="signature">{profile.initials}</span>
          </span>
          <span className="text-sm font-medium tracking-tight">{profile.name}</span>
        </a>
      </div>
    </header>
  )
}
