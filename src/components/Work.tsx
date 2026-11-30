import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from '@/components/Icons'
import { ProjectDialog } from '@/components/ProjectDialog'
import { Reveal } from '@/components/Reveal'
import { categories, projects } from '@/data/projects'
import { onOpenProject } from '@/lib/projectEvents'
import type { Category } from '@/types'

type Filter = 'All' | Category

export function Work() {
  const [filter, setFilter] = useState<Filter>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    map.set('All', projects.length)
    for (const project of projects) {
      map.set(project.category, (map.get(project.category) ?? 0) + 1)
    }
    return map
  }, [])

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  // Any section can request a case study; the focused control becomes the return point.
  useEffect(
    () =>
      onOpenProject((slug) => {
        const index = projects.findIndex((project) => project.slug === slug)
        if (index < 0) return
        const focused = document.activeElement
        triggerRef.current = focused instanceof HTMLElement ? focused : null
        setActiveIndex(index)
      }),
    [],
  )

  const close = useCallback(() => {
    setActiveIndex(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? null : (index - 1 + projects.length) % projects.length,
    )
  }, [])

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? null : (index + 1) % projects.length))
  }, [])

  const openRandom = () => {
    triggerRef.current = null
    setActiveIndex(Math.floor(Math.random() * projects.length))
  }

  const active = activeIndex === null ? null : projects[activeIndex] ?? null

  return (
    <section id="work" className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono text-[var(--dim)]">01 / selected work</p>
              <h2 className="mt-2 text-[clamp(1.9rem,4vw,2.6rem)] font-semibold tracking-[-0.03em]">
                Eight builds, no filler.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Every entry is a project I built myself, with a public repository where one
              exists. Open a card for the problem, the build and the stack.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 flex items-center gap-4">
          <div
            className="flex min-w-0 flex-1 gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const isActive = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                    const buttons = Array.from(event.currentTarget.parentElement?.querySelectorAll('button') ?? [])
                    const current = buttons.indexOf(event.currentTarget)
                    const step = event.key === 'ArrowRight' ? 1 : -1
                    buttons[(current + step + buttons.length) % buttons.length]?.focus()
                  }}
                  aria-pressed={isActive}
                  className="chip shrink-0"
                >
                  {category}
                  <span className="text-[10px] text-[var(--dim)]">
                    {String(counts.get(category) ?? 0).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={openRandom}
            className="chip shrink-0"
            aria-label="Open a random case study"
          >
            Random
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
        </p>

        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {visible.map((project) => (
            <li key={`${filter}-${project.slug}`} className="fade-rise">
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget
                  setActiveIndex(projects.indexOf(project))
                }}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect()
                  const x = event.clientX - rect.left
                  const y = event.clientY - rect.top
                  event.currentTarget.style.setProperty('--mx', `${x}px`)
                  event.currentTarget.style.setProperty('--my', `${y}px`)
                  event.currentTarget.style.setProperty('--ry', `${(x / rect.width - 0.5) * 2.6}deg`)
                  event.currentTarget.style.setProperty('--rx', `${(y / rect.height - 0.5) * -2.6}deg`)
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty('--rx', '0deg')
                  event.currentTarget.style.setProperty('--ry', '0deg')
                }}
                className="card spotlight tilt group flex h-full w-full flex-col p-5 text-left sm:p-6"
                aria-label={`Open ${project.title} case study`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-[var(--dim)]">
                    {String(projects.indexOf(project) + 1).padStart(2, '0')} / {project.category}
                  </span>
                  <span className="mono text-[var(--dim)]">{project.year}</span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.tagline}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="tag">+{project.tech.length - 3}</span>
                  )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="mono flex items-center gap-2 text-[var(--muted)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        background:
                          project.status === 'Shipped' ? 'var(--accent)' : 'var(--warn)',
                      }}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                  <span className="mono flex items-center gap-1 text-[var(--dim)] transition-colors group-hover:text-[var(--accent)]">
                    case study
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active && (
        <ProjectDialog
          project={active}
          onClose={close}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  )
}
