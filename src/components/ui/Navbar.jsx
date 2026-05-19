import { useState, useEffect } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ data }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#030712]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-mono text-sm tracking-[0.2em] text-[#00d4ff] hover:opacity-80 transition-opacity">
          PM<span className="text-white/30">.</span>dev
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-mono tracking-widest text-white/40 hover:text-white transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-xs font-mono tracking-widest border border-[#00d4ff]/40 text-[#00d4ff] rounded-lg hover:bg-[#00d4ff]/10 hover:border-[#00d4ff] transition-all uppercase"
          >
            Hire Me
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(o => !o)}
          aria-label="menu"
        >
          <span className={`block w-6 h-px bg-white/60 transition-all origin-center ${open ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`block h-px bg-white/60 transition-all ${open ? 'w-0 opacity-0' : 'w-4'}`} />
          <span className={`block w-6 h-px bg-white/60 transition-all origin-center ${open ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#030712]/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-mono text-white/50 hover:text-white transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
