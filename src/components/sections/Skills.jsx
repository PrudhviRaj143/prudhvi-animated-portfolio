import { useEffect, useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PhysicsBalls from '../3d/PhysicsBalls'

gsap.registerPlugin(ScrollTrigger)

const SKILL_CATEGORIES = [
  'Languages',
  'Backend',
  'Cloud',
  'DevOps & Infra',
  'Databases',
  'Identity & Security',
  'AI & Dev Tools',
  'Testing',
]

export default function Skills({ data }) {
  const sectionRef = useRef(null)
  const canvasRef  = useRef(null)

  const physicsSkills = data.skills
    .filter(s => SKILL_CATEGORIES.includes(s.category))
    .flatMap(s => s.items)
    .slice(0, 28)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.reveal'),
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-32 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-3">04. Skills</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Tech Stack</h2>
          <p className="text-white/40 font-mono text-sm">Drop the balls to see them bounce</p>
        </div>

        {/* Physics canvas */}
        <div className="reveal w-full h-[500px] rounded-2xl overflow-hidden border border-white/5 mb-16 bg-[#050c1a]">
          <Canvas camera={{ position: [0, 2, 12], fov: 55 }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 8, 5]}   intensity={2} color="#00d4ff" />
            <pointLight position={[-5, -2, -3]} intensity={1.5} color="#7c3aed" />
            <Suspense fallback={null}>
              <PhysicsBalls skills={physicsSkills} />
            </Suspense>
          </Canvas>
        </div>

        {/* Category chips */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {data.skills.map(group => (
            <div key={group.category} className="reveal bg-[#0a0f1e] border border-white/5 rounded-2xl p-6 hover:border-[#00d4ff]/15 transition-colors">
              <p className="font-mono text-xs tracking-widest text-[#00d4ff] uppercase mb-4">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span key={item} className="px-2.5 py-1 text-xs font-mono bg-white/5 text-white/55 rounded-lg hover:bg-[#7c3aed]/15 hover:text-white/80 transition-all">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
