import { useCallback, useEffect, useRef, useState } from 'react'
import { Close, Mail, Menu, Moon, Sun } from '@/components/Icons'
import { profile } from '@/data/profile'
import { sections } from '@/data/sections'

type RailProps = {
  theme: 'dark' | 'light'
  active: string
  onToggleTheme: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled])'

/** Floating controls: a bottom dock on narrow screens, a right rail from xl up. */
export function Rail({ theme, active, onToggleTheme }: RailProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const panel = panelRef.current
    panel?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }
      if (event.key !== 'Tab' || !panel) return

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (!items.length) return
      const first = items[0]!
      const last = items[items.length - 1]!
      const current = document.activeElement

      if (event.shiftKey && (current === first || !panel.contains(current))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen, closeMenu])

  return (
    <>
      <div
        role="group"
        aria-label="Site controls"
        className="rail fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 flex-row items-center xl:top-1/2 xl:right-4 xl:bottom-auto xl:left-auto xl:-translate-y-1/2 xl:translate-x-0 xl:flex-col"
      >
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          className="rail-btn"
          aria-label="Open section menu"
          aria-expanded={menuOpen}
          aria-controls="section-menu"
        >
          <Menu />
          <span className="rail-tip">Menu</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="rail-btn"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <span className="rail-icon">{theme === 'dark' ? <Sun /> : <Moon />}</span>
          <span className="rail-tip">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        <a href="#contact" className="rail-btn rail-btn-accent" aria-label="Jump to contact">
          <Mail />
          <span className="rail-tip">Contact</span>
        </a>
      </div>

      {menuOpen && (
        <div className="overlay-in fixed inset-0 z-50">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onMouseDown={closeMenu}
          />

          <div
            ref={panelRef}
            id="section-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Sections"
            tabIndex={-1}
            className="panel-in absolute inset-y-0 right-0 flex w-[min(21rem,86vw)] flex-col border-l border-[var(--line)] bg-[var(--bg)] outline-none"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
              <span className="mono text-[var(--dim)]">sections</span>
              <button
                type="button"
                className="icon-btn"
                onClick={closeMenu}
                aria-label="Close section menu"
              >
                <Close />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-3">
              <ul>
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active === section.id ? 'true' : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-[var(--line)] py-4 text-lg tracking-tight last:border-0"
                    >
                      <span
                        className={
                          active === section.id
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--muted)] transition-colors group-hover:text-[var(--text)]'
                        }
                      >
                        {section.label}
                      </span>
                      <span className="mono text-[10px] text-[var(--dim)]">
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-[var(--line)] px-5 py-5">
              <p className="text-sm font-medium">{profile.name}</p>
              <p className="mono mt-2 flex items-center gap-2 text-[var(--dim)]">
                <span className="pulse-dot" aria-hidden="true" />
                {profile.status}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
