import { Constellation } from '@/components/Constellation'
import { CountUp } from '@/components/CountUp'
import { ArrowDown, GitHub } from '@/components/Icons'
import { allTech, categories, projects } from '@/data/projects'
import { profile } from '@/data/profile'

export function Hero() {
  const stats = [
    { value: projects.length, label: 'projects built' },
    { value: allTech.length, label: 'technologies used' },
    { value: categories.length - 1, label: 'problem domains' },
  ]

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-14 sm:px-8 sm:pt-28 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
          <div>
            <div className="mono flex flex-wrap items-center gap-3 text-[var(--muted)]">
              <span className="inline-flex items-center gap-2 border border-[var(--line)] px-2.5 py-1.5">
                <span className="pulse-dot" aria-hidden="true" />
                {profile.status}
              </span>
              <span className="hidden text-[var(--dim)] sm:inline">portfolio / 2026</span>
            </div>

            <h1 className="mt-6 text-[clamp(3.1rem,8.4vw,6rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
              {profile.name}
            </h1>

            <p className="mt-5 max-w-xl text-[clamp(1.15rem,2.2vw,1.5rem)] leading-snug text-[var(--muted)]">
              <span className="text-[var(--text)]">{profile.headline}</span> I&rsquo;m a fresher
              &mdash; at the start of my career, and honest about it.
            </p>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--muted)]">
              {profile.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                See the work
                <ArrowDown className="btn-arrow-down h-4 w-4" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <GitHub />
                GitHub
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--line)] pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold tracking-tight tabular-nums">
                      <CountUp value={stat.value} />
                    </span>
                    <span className="mono mt-1 block text-[10px] leading-relaxed text-[var(--dim)]">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <Constellation labels={allTech} />
            <p className="mono mt-3 text-[var(--dim)]">
              every node is a tool used in a project below
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
