import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/prudhvi-raj-medikonduri',
    href: 'https://linkedin.com/in/prudhvi-raj-medikonduri',
    color: '#0077b5',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/PrudhviRaj143',
    href: 'https://github.com/PrudhviRaj143',
    color: '#6e5494',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'prudhvi.medikonduri@gmail.com',
    href: 'mailto:prudhvi.medikonduri@gmail.com',
    color: '#00d4ff',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '(669) 499-6998',
    href: 'tel:+16694996998',
    color: '#7c3aed',
  },
]

export default function Contact({ data }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.reveal'),
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="py-32 bg-[#050c1a]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="reveal mb-16 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-[#00d4ff] uppercase mb-3">05. Contact</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Get In Touch</h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg leading-relaxed">
            I'm always open to new opportunities. Whether you have a question or just want to say hi,
            feel free to reach out!
          </p>
        </div>

        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group bg-[#0a0f1e] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/15 hover:-translate-y-1 transition-all duration-300"
              style={{ '--c': link.color }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300"
                style={{ borderColor: `${link.color}30`, background: `${link.color}10`, color: link.color }}
              >
                {link.icon}
              </div>
              <div>
                <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-1">{link.label}</p>
                <p className="text-white/70 text-sm font-medium group-hover:text-white transition-colors break-all">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal text-center">
          <a
            href={`mailto:${data.email}`}
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] text-white font-bold text-sm rounded-2xl hover:opacity-90 transition-opacity shadow-2xl shadow-[#00d4ff]/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Say Hello
          </a>
        </div>

        <div className="reveal mt-20 pt-10 border-t border-white/5 text-center">
          <p className="font-mono text-xs text-white/20 tracking-widest">
            Designed & Built by Prudhvi Raj Medikonduri · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  )
}
