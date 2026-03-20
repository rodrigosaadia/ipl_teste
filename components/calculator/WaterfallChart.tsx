'use client'

import { fmt } from '@/lib/formatters'

interface WaterfallChartProps {
  human: number
  social: number
  natural: number
  total: number
}

function WaterfallRow({
  label,
  value,
  maxAbs,
  bold = false,
  dashed = false,
}: {
  label: string
  value: number
  maxAbs: number
  bold?: boolean
  dashed?: boolean
}) {
  const pct = (Math.abs(value) / maxAbs) * 45
  const isPos = value >= 0
  const show = value !== 0

  return (
    <div
      className={`flex items-center h-10 mb-2 ${dashed ? 'mt-2 pt-2 border-t border-dashed border-sage/15' : ''}`}
    >
      <div className={`w-[140px] text-xs flex-shrink-0 ${bold ? 'font-bold text-cream' : 'text-cream/60'}`}>
        {label}
      </div>
      <div className="flex-1 h-6 relative flex items-center">
        <div className="absolute left-1/2 w-px h-full bg-cream/10" />
        <div
          className={`waterfall-bar ${isPos ? 'pos' : 'neg'}`}
          style={{
            width: `${pct}%`,
            ...(isPos
              ? { left: '50%', right: 'auto' }
              : { right: '50%', left: 'auto' }),
          }}
        />
        {show && (
          <span
            className={`font-mono text-xs absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${
              isPos ? 'text-sage' : 'text-coral'
            }`}
            style={
              isPos
                ? { left: `${50 + pct + 1}%`, right: 'auto' }
                : { right: `${50 + pct + 1}%`, left: 'auto' }
            }
          >
            {fmt(value)}
          </span>
        )}
      </div>
    </div>
  )
}

export default function WaterfallChart({ human, social, natural, total }: WaterfallChartProps) {
  const allAbs = Math.max(Math.abs(human), Math.abs(social), Math.abs(natural), Math.abs(total), 1)

  return (
    <div className="mt-6 pt-6 border-t border-sage/10">
      <div className="text-xs text-cream/40 uppercase tracking-[0.1em] mb-4">
        Waterfall — Impact by Capital
      </div>
      <WaterfallRow label="Human" value={human} maxAbs={allAbs} />
      <WaterfallRow label="Social" value={social} maxAbs={allAbs} />
      <WaterfallRow label="Natural" value={natural} maxAbs={allAbs} />
      <WaterfallRow label="Net Impact" value={total} maxAbs={allAbs} bold dashed />
    </div>
  )
}
