import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { Contact } from '@/components/sections/Contact'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* global background — grid + ambient glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        {/* grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* top glow */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-violet-600/20 blur-[140px]" />
        {/* mid glow */}
        <div className="absolute top-[55%] left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
        {/* bottom glow */}
        <div className="absolute top-[80%] right-1/4 w-[350px] h-[350px] rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
