'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

interface ParallaxDividerProps {
  src: string
  alt: string
  height?: string
  overlay?: string
  children?: React.ReactNode
}

export default function ParallaxDivider({
  src,
  alt,
  height = 'h-[60vh]',
  overlay = 'bg-deep/40',
  children,
}: ParallaxDividerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <div ref={ref} className={`relative ${height} overflow-hidden`}>
      <motion.div className="absolute inset-[-15%] z-0" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className={`absolute inset-0 z-[1] ${overlay}`} />
      {children && (
        <div className="relative z-[2] h-full flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}
