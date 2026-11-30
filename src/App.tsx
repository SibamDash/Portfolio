import { Background } from '@/components/Background'
import { Capabilities } from '@/components/Capabilities'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Nav } from '@/components/Nav'
import { Rail } from '@/components/Rail'
import { Work } from '@/components/Work'
import { sectionIds } from '@/data/sections'
import { useScrollSpy } from '@/lib/useScrollSpy'
import { useTheme } from '@/lib/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  const active = useScrollSpy(sectionIds)

  return (
    <div className="min-h-dvh pb-20 xl:pb-0">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <Rail theme={theme} active={active} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Work />
        <Capabilities />
        <Background />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
