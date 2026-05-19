import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const containerRef = useRef(null)
  const barRef       = useRef(null)
  const nameRef      = useRef(null)
  const countRef     = useRef(null)

  useEffect(() => {
    const obj = { val: 0 }
    gsap.to(obj, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.round(obj.val)),
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0, y: -30, duration: 0.6, ease: 'power2.in', delay: 0.3,
          onComplete: onComplete,
        })
      },
    })

    gsap.fromTo(nameRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    )
  }, [onComplete])

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-dark flex flex-col items-center justify-center">
      <div ref={nameRef} className="mb-12 text-center" style={{ opacity: 0 }}>
        <p className="font-mono text-xs tracking-[0.4em] uppercase text-accent mb-4">Loading Portfolio</p>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Prudhvi Raj{' '}
          <span className="text-gradient">Medikonduri</span>
        </h1>
      </div>

      <div className="w-64 md:w-80">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs text-slate-500 tracking-widest">Initializing</span>
          <span ref={countRef} className="font-mono text-xs text-accent">{progress}%</span>
        </div>
        <div className="h-px bg-slate-800 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full rounded-full transition-all duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #7c3aed, #00d4ff)',
              boxShadow: '0 0 12px rgba(0,212,255,0.6)',
            }}
          />
        </div>
      </div>

      <div className="mt-16 flex gap-1.5">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-1 h-1 rounded-full bg-slate-600 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  )
}
