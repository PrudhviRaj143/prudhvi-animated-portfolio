import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CATEGORY_COLORS = {
  'AI / ML': '#00d4ff',
  'ML':      '#00d4ff',
  'Blockchain': '#7c3aed',
  'AR / Mobile': '#a855f7',
  'IoT':     '#10b981',
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const color = CATEGORY_COLORS[project.category] || '#00d4ff'

  return (
    <div
      className="group relative bg-[#0a0f1e] border border-white/5 rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 hover:border-white/15 hover:-translate-y-1 hover:shadow-2xl reveal"
      style={{ transitionDelay: `${index * 0.05}s`, boxShadow: hovered ? `0 20px 60px ${color}15` : undefined }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center border text-lg"
          style={{ borderColor: `${color}30`, background: `${color}10`, color }}
        >
          {project.category.includes('AI') || project.category === 'ML' ? '🤖' :
           project.category === 'Blockchain' ? '⛓' :
           project.category === 'AR / Mobile' ? '📱' :
           project.category === 'IoT' ? '🌱' : '⚡'}
        </div>
        <span
          className="px-2.5 py-1 text-[10px] font-mono rounded-full border"
          style={{ borderColor: `${color}30`, color, background: `${color}10` }}
        >
          {project.category}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-white font-bold text-lg mb-1 group-hover:text-gradient transition-all">
          {project.name}
        </h3>
        <p className="font-mono text-xs text-white/30">{project.period}</p>
      </div>

      {/* Highlight badge */}
      {project.highlight && (
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg w-fit border"
          style={{ borderColor: `${color}25`, color, background: `${color}08` }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          {project.highlight}
        </span>
      )}

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed flex-1">{project.description}</p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
        {project.tech.map(t => (
          <span key={t} className="px-2 py-1 bg-white/5 text-white/40 text-[10px] font-mono rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Projects({ data }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.reveal'),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-32 bg-[#050c1a]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal mb-16">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-3">03. Projects</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Things I've Built</h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {data.projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
