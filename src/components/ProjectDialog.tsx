import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Close, GitHub } from '@/components/Icons'
import type { Project } from '@/types'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

type ProjectDialogProps = {
  project: Project
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function ProjectDialog({ project, onClose, onPrev, onNext }: ProjectDialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.focus()
    panel.scrollTop = 0

    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
        return
      }
      if (event.key !== 'Tab') return

      const items = focusables()
      if (!items.length) {
        event.preventDefault()
        return
      }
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
  }, [project.slug, onClose, onPrev, onNext])

  return createPortal(
    <div
      className="overlay-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        tabIndex={-1}
        className="panel-in relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-[var(--line-strong)] bg-[var(--surface)] shadow-2xl outline-none sm:max-h-[86vh]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface)] px-5 py-4 sm:px-7">
          <div>
            <p className="mono text-[var(--dim)]">
              {project.category} · {project.year}
            </p>
            <h2
              id="project-dialog-title"
              className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn shrink-0"
            aria-label="Close project details"
          >
            <Close />
          </button>
        </div>

        <div className="px-5 py-6 sm:px-7">
          <p className="text-[15px] leading-relaxed text-[var(--muted)]">{project.tagline}</p>

          {project.image && (
            <div className="mt-5 overflow-hidden border border-[var(--line)]">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <p className="mt-4 text-[15px] leading-relaxed">{project.summary}</p>

          <h3 className="mono mt-8 text-[var(--dim)]">What it does</h3>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[14px] leading-relaxed text-[var(--muted)]">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <h3 className="mono mt-8 text-[var(--dim)]">Stack</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-5">
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-primary h-10">
                <GitHub />
                Source code
              </a>
            ) : (
              <span className="mono text-[var(--dim)]">source not public</span>
            )}

            <span className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="icon-btn"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="icon-btn"
              >
                <ChevronRight />
              </button>
            </span>
          </div>

          <p className="mono mt-4 text-[var(--dim)]">esc to close · ← → to browse</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}
