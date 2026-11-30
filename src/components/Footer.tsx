import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="mono text-[var(--dim)]">
          © {new Date().getFullYear()} {profile.name} · built with react, typescript and vite — no
          page builder
        </p>
        <a
          href="#top"
          className="mono inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          back to top
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
