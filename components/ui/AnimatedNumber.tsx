'use client'

import { useEffect, useRef } from 'react'
import { useSpring, motion, useMotionValue } from 'framer-motion'
import { fmt } from '@/lib/formatters'

interface AnimatedNumberProps {
  value: number
  className?: string
}

export default function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 })
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    motionValue.set(value)
  }, [value, motionValue])

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = fmt(latest)
      }
    })
    return unsubscribe
  }, [spring])

  return <motion.span ref={ref} className={className}>{fmt(value)}</motion.span>
}
