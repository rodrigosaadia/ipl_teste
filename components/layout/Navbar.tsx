'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center backdrop-blur-[20px] border-b border-sage/10 transition-all duration-400 ${
        scrolled
          ? 'bg-deep/95 py-2.5 px-8'
          : 'bg-deep/70 py-4 px-8'
      }`}
    >
      <div className="font-display text-[1.4rem] font-bold text-sage tracking-tight">
        i<span className="text-gold italic">P&L</span>
      </div>
      <ul className="hidden md:flex gap-8 list-none">
        {[
          { href: '#about', label: 'The Framework' },
          { href: '#results', label: 'Results' },
          { href: '#calculator', label: 'Measure Impact' },
        ].map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-mint text-[0.85rem] font-medium tracking-[0.05em] uppercase opacity-70 hover:opacity-100 hover:text-gold transition-all duration-300 no-underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
