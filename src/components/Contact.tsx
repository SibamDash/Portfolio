import { Reveal } from '@/components/Reveal'
import { ArrowUpRight, GitHub, LinkedIn, Mail } from '@/components/Icons'
import { profile } from '@/data/profile'

const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
const mailto = `mailto:${profile.email}`

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mono text-[var(--dim)]">04 / contact</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 className="max-w-2xl text-[clamp(2.2rem,5.5vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
                Hiring for a junior role,
                <br />
                or want to see how I think?
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
                {profile.availabilityNote}. I reply to every message, including the ones that start
                with “we need someone with more experience”.
              </p>
            </div>

            <div>
              <div className="flex flex-col gap-2">
                <a
                  href={gmailCompose}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Mail />
                    Send a mail
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={mailto}
                  className="mono self-center text-[var(--dim)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
                >
                  or open your mail app
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full justify-between"
                >
                  <span className="flex items-center gap-2">
                    <GitHub />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary w-full justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <LinkedIn />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
              <p className="mono mt-3 text-[var(--dim)]">
                mail opens a gmail draft · the rest open in a new tab
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
