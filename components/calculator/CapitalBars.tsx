'use client'

import { motion } from 'framer-motion'
import { fmt } from '@/lib/formatters'

interface CapitalBarsProps {
  human: number
  social: number
  natural: number
}

export default function CapitalBars({ human, social, natural }: CapitalBarsProps) {
  const maxAbs = Math.max(Math.abs(human), Math.abs(social), Math.abs(natural), 1)

  const bars = [
    { label: 'Human Capital', value: human, dotClass: 'bg-capital-human', fillClass: 'bar-fill-human', valClass: 'text-capital-human' },
    { label: 'Social Capital', value: social, dotClass: 'bg-capital-social', fillClass: 'bar-fill-social', valClass: 'text-capital-social' },
    { label: 'Natural Capital', value: natural, dotClass: 'bg-coral', fillClass: 'bar-fill-natural', valClass: 'text-coral' },
  ]

  return (
    <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 mb-8">
      {bars.map((bar) => {
        const pct = (Math.abs(bar.value) / maxAbs) * 100
        return (
          <div key={bar.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${bar.dotClass}`} />
                {bar.label}
              </span>
              <span className={`font-mono text-[0.85rem] font-medium ${bar.valClass}`}>
                {fmt(bar.value)}
              </span>
            </div>
            <div className="h-2 bg-cream/5 rounded-[10px] overflow-hidden">
              <motion.div
                className={`h-full rounded-[10px] ${bar.fillClass}`}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                style={{ minWidth: bar.value !== 0 ? '2px' : '0' }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
