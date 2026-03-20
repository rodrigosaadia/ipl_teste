'use client'

import AnimatedNumber from '@/components/ui/AnimatedNumber'
import CapitalBars from './CapitalBars'
import WaterfallChart from './WaterfallChart'

interface DashboardProps {
  human: number
  social: number
  natural: number
  total: number
}

export default function Dashboard({ human, social, natural, total }: DashboardProps) {
  const totalColorClass =
    total > 0 ? 'text-sage' : total < 0 ? 'text-coral' : 'text-cream/30'

  return (
    <div className="dash-gradient-line relative mt-12 bg-forest/10 border border-sage/15 rounded-3xl p-10 overflow-hidden">
      <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
        <div className="font-display text-[1.6rem] font-bold">Integrated Impact Dashboard</div>
        <div className="text-right">
          <div className="text-xs text-gold uppercase tracking-[0.1em]">Total iP&L Impact</div>
          <div className={`font-display text-[2.8rem] font-black transition-all duration-500 ${totalColorClass}`}>
            <AnimatedNumber value={total} />
          </div>
        </div>
      </div>

      <CapitalBars human={human} social={social} natural={natural} />
      <WaterfallChart human={human} social={social} natural={natural} total={total} />
    </div>
  )
}
