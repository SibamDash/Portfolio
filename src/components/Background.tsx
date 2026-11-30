import { Reveal } from '@/components/Reveal'
import { profile } from '@/data/profile'

export function Background() {
  return (
    <section id="background" className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="mono text-[var(--dim)]">03 / background</p>
            <h2 className="mt-2 text-[clamp(1.9rem,4vw,2.6rem)] font-semibold tracking-[-0.03em]">
              A fresher, without the preamble.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">
              {profile.summary}
            </p>

            <h3 className="mono mt-9 text-[var(--dim)]">How I work</h3>
            <ol className="mt-4 max-w-xl space-y-4">
              {profile.approach.map((item, index) => (
                <li key={item} className="flex gap-4 text-[14px] leading-relaxed text-[var(--muted)]">
                  <span className="mono shrink-0 pt-0.5 text-[var(--accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="space-y-3">
            <Reveal delay={80}>
              <div className="card p-5 sm:p-6">
                <h3 className="mono text-[var(--dim)]">Education</h3>
                <ul className="mt-4 space-y-4">
                  {profile.education.map((entry) => (
                    <li key={entry.school}>
                      <p className="text-sm font-medium">{entry.degree || entry.school}</p>
                      {entry.degree && (
                        <p className="mt-1 text-sm text-[var(--muted)]">{entry.school}</p>
                      )}
                      <p className="mono mt-1.5 text-[var(--dim)]">{entry.years}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="card p-5 sm:p-6">
                <h3 className="mono text-[var(--dim)]">Focus</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {profile.focus.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
