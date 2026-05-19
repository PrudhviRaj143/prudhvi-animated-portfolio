import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import HeroScene from '../3d/HeroScene'

const ROLES = [
  'Senior Software Engineer',
  'Security Engineer',
  'AI Engineer',
  'Backend Engineer',
  'SDET',
]

function TypingRole() {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    const full = ROLES[idx]
    if (!deleting && text.length < full.length) {
      timer.current = setTimeout(() => setText(full.slice(0, text.length + 1)), 65)
    } else if (!deleting && text.length === full.length) {
      timer.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && text.length > 0) {
      timer.current = setTimeout(() => setText(text.slice(0, -1)), 38)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setIdx(i => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timer.current)
  }, [text, deleting, idx])

  return (
    <span>
      <span className="text-gradient">{text}</span>
      <span className="inline-block w-0.5 h-7 bg-[#00d4ff] ml-0.5 align-middle animate-pulse" />
    </span>
  )
}

export default function Hero({ data }) {
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current?.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 7], fov: 55 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 1.5]}
        >
          <HeroScene />
        </Canvas>
      </div>

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(3,7,18,0.92) 0%, rgba(3,7,18,0.7) 50%, rgba(3,7,18,0.2) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24">
        <div ref={textRef} className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-6" style={{ opacity: 0 }}>
            Hello, I'm
          </p>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-4"
            style={{ opacity: 0 }}
          >
            {data.name?.split(' ').slice(0, 2).join(' ')}
            <br />
            <span className="text-gradient">{data.name?.split(' ').slice(2).join(' ')}</span>
          </h1>

          <div className="text-xl md:text-2xl text-white/70 font-light mb-3 min-h-[2.5rem]" style={{ opacity: 0 }}>
            <TypingRole />
          </div>

          <p className="font-mono text-xs tracking-widest text-white/40 mb-8" style={{ opacity: 0 }}>
            {data.location}
          </p>

          <p className="text-white/60 text-base leading-relaxed max-w-xl mb-10" style={{ opacity: 0 }}>
            {data.summary}
          </p>

          <div className="flex flex-wrap gap-4" style={{ opacity: 0 }}>
            <a
              href="#experience"
              className="px-8 py-3.5 bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] text-white font-semibold text-sm rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-[#00d4ff]/20"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 border border-white/20 text-white/70 text-sm rounded-xl hover:border-[#00d4ff]/60 hover:text-[#00d4ff] transition-all"
            >
              Get In Touch
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-white/10 text-white/50 text-sm rounded-xl hover:border-white/30 hover:text-white transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/30 uppercase">Scroll</span>
        <svg className="w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
