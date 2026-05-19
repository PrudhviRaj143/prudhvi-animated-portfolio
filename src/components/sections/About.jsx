import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '3',  label: 'Top Companies' },
  { value: '10+', label: 'Projects Shipped' },
  { value: '3k+', label: 'Identities Governed' },
]

export default function About({ data }) {
  const sectionRef = useRef(null)
  const barsRef = useRef([])

  const langs    = data.skills.find(s => s.category === 'Languages')?.items ?? []
  const backend  = data.skills.find(s => s.category === 'Backend')?.items ?? []
  const cloud    = data.skills.find(s => s.category === 'Cloud')?.items ?? []
  const security = data.skills.find(s => s.category === 'Identity & Security')?.items ?? []

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.reveal'),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 bg-[#050c1a]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-3">01. About</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: bio + stats */}
          <div>
            <p className="reveal text-white/60 text-lg leading-relaxed mb-8">
              {data.summary}
            </p>

            <div className="reveal grid grid-cols-2 gap-4 mb-8">
              {STATS.map(s => (
                <div
                  key={s.label}
                  className="bg-[#0a0f1e] border border-white/5 rounded-2xl p-6 hover:border-[#00d4ff]/20 transition-colors"
                >
                  <div className="text-3xl font-black text-gradient mb-1">{s.value}</div>
                  <div className="text-xs font-mono text-white/40 tracking-wider uppercase">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="reveal flex flex-wrap gap-3">
              {data.experience.slice(0, 2).map(exp => (
                <span
                  key={exp.company}
                  className="px-4 py-2 rounded-xl border border-[#7c3aed]/30 text-xs font-mono text-[#7c3aed] tracking-wider"
                >
                  {exp.company}
                </span>
              ))}
              <span className="px-4 py-2 rounded-xl border border-white/10 text-xs font-mono text-white/40">
                + more
              </span>
            </div>
          </div>

          {/* Right: skill chips */}
          <div className="space-y-8">
            {[
              { label: 'Languages', items: langs },
              { label: 'Backend',   items: backend.slice(0, 7) },
              { label: 'Cloud',     items: cloud },
              { label: 'Security',  items: security.slice(0, 6) },
            ].map(group => (
              <div key={group.label} className="reveal">
                <p className="font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase mb-3">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-xs font-mono bg-[#0a0f1e] border border-white/10 text-white/60 rounded-lg hover:border-[#00d4ff]/40 hover:text-[#00d4ff] transition-all"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
