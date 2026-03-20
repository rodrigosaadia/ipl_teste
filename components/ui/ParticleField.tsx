'use client'

import { useEffect, useRef } from 'react'

export default function ParticleField() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = `${Math.random() * 100}%`
      p.style.animationDelay = `${Math.random() * 8}s`
      p.style.animationDuration = `${6 + Math.random() * 6}s`
      el.appendChild(p)
    }
    return () => {
      el.innerHTML = ''
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden"
    />
  )
}
