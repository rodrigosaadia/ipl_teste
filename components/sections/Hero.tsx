'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import ParticleField from '@/components/ui/ParticleField'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-8"
      id="hero"
    >
      {/* Parallax forest photo */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="/images/forrest.png"
          alt="Amazon rainforest canopy with golden light"
          fill
          priority
          className="object-cover object-center scale-110"
          sizes="100vw"
        />
      </motion.div>

      {/* Dark overlays on top of image */}
      <div className="absolute inset-0 z-[1] bg-deep/60" />
      <div className="hero-bg absolute inset-0 z-[1]" />

      <ParticleField />

      <motion.div className="relative z-[2] max-w-[900px]" style={{ opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-mono text-sm text-gold tracking-[0.3em] uppercase mb-6"
        >
          Integrated Profit & Loss
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-[clamp(3rem,8vw,6.5rem)] font-black leading-none mb-6"
        >
          Accounting<span className="text-sage block italic">for Life</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-[1.2rem] text-cream/70 max-w-[600px] mx-auto mb-10 font-light"
        >
          Why your next P&L must measure more than profit. A framework to monetize impact across Human, Social, and Natural Capital.
        </motion.p>
        <motion.a
          href="#calculator"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="inline-flex items-center gap-3 bg-gradient-to-br from-sage to-emerald text-deep py-4 px-10 rounded-full font-bold text-base no-underline hover:-translate-y-[3px] hover:shadow-[0_12px_40px_rgba(82,183,136,0.3)] transition-all duration-300"
        >
          <span>Measure Your Impact</span>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M5 10h10M10 5l5 5-5 5" />
          </svg>
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
      >
        <span className="text-[0.7rem] text-sage tracking-[0.15em] uppercase">Explore</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  )
}
