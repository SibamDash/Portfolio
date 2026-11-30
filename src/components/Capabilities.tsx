import { Reveal } from '@/components/Reveal'
import { capabilities, projects } from '@/data/projects'
import { openProject } from '@/lib/projectEvents'

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mono text-[var(--dim)]">02 / capabilities</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl text-[clamp(1.9rem,4vw,2.6rem)] font-semibold tracking-[-0.03em]">
              What I can actually do, with proof attached.
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              No years-of-experience counter. Each claim links to the build that evidences it.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-[var(--line)]">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 60}>
              <article className="grid gap-4 border-b border-[var(--line)] py-8 md:grid-cols-[3rem_1fr_1.1fr] md:gap-8">
                <span className="mono pt-1 text-[var(--dim)]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3 className="text-lg font-medium tracking-tight">{capability.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                    {capability.body}
                  </p>
                </div>

                <div className="md:pt-1">
                  <ul className="flex flex-wrap gap-1.5">
                    {capability.stack.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mono mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--dim)]">
                    <span>Built in:</span>
                    {capability.proof.map((slug, proofIndex) => {
                      const project = projects.find((item) => item.slug === slug)
                      if (!project) return null
                      return (
                        <span key={slug} className="inline-flex items-center gap-2">
                          {proofIndex > 0 && <span aria-hidden="true">·</span>}
                          <button
                            type="button"
                            onClick={() => openProject(project.slug)}
                            className="link-line"
                            aria-label={`Open the ${project.title} case study`}
                          >
                            {project.title}
                          </button>
                        </span>
                      )
                    })}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
