import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Experience({ data }) {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.reveal'),
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  const exp = data.experience

  return (
    <section id="experience" ref={sectionRef} className="py-32 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-3">02. Experience</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Where I've Worked</h2>
        </div>

        <div className="reveal grid lg:grid-cols-[260px,1fr] gap-8">
          {/* Company tabs */}
          <div className="flex lg:flex-col overflow-x-auto gap-1 pb-2 lg:pb-0">
            {exp.map((e, i) => (
              <button
                key={e.company}
                onClick={() => setActive(i)}
                className={`flex-shrink-0 text-left px-5 py-3.5 rounded-xl text-sm font-mono transition-all whitespace-nowrap ${
                  active === i
                    ? 'bg-[#00d4ff]/10 border border-[#00d4ff]/40 text-[#00d4ff]'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className="block font-semibold">{e.company}</span>
                <span className="block text-xs opacity-60 mt-0.5">{e.period}</span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          {exp[active] && (
            <div className="bg-[#0a0f1e] border border-white/5 rounded-2xl p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp[active].role}</h3>
                  <p className="font-mono text-sm text-[#00d4ff]">{exp[active].company}</p>
                  <p className="font-mono text-xs text-white/30 mt-1">{exp[active].location} · {exp[active].period}</p>
                </div>
                {exp[active].current && (
                  <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-mono rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Current
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {exp[active].tags.map(t => (
                  <span key={t} className="px-2.5 py-1 bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#7c3aed] text-xs font-mono rounded-lg">
                    {t}
                  </span>
                ))}
              </div>

              <ul className="space-y-3.5">
                {exp[active].bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                    <span className="text-[#00d4ff] mt-1.5 flex-shrink-0 text-xs">▹</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
