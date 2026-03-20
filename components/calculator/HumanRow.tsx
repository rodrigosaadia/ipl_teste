import CountrySelect from '@/components/ui/CountrySelect'
import { incomeFactors, countryLabels } from '@/lib/constants'
import type { HumanEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entry: HumanEntry
  dispatch: Dispatch<{ type: 'UPDATE_HUMAN'; id: string; field: keyof HumanEntry; value: string | number }>
}

export default function HumanRow({ entry, dispatch }: Props) {
  const factor = incomeFactors[entry.country]
  const factorText = entry.country
    ? `Income multiplier for ${countryLabels[entry.country]}: ×${factor} (based on PPP and well-being index)`
    : 'Select a country to see the income multiplier'

  return (
    <div className="mb-6 pb-6 border-b border-sage/[0.06] last:border-b-0 last:mb-0 last:pb-0">
      <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 mb-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-mint font-semibold tracking-[0.05em] uppercase">Country</label>
          <CountrySelect
            value={entry.country}
            onChange={(v) => dispatch({ type: 'UPDATE_HUMAN', id: entry.id, field: 'country', value: v })}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-mint font-semibold tracking-[0.05em] uppercase">People Impacted</label>
          <input
            type="number"
            className="form-input"
            placeholder="e.g. 50000"
            value={entry.people || ''}
            onChange={(e) => dispatch({ type: 'UPDATE_HUMAN', id: entry.id, field: 'people', value: Number(e.target.value) })}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-mint font-semibold tracking-[0.05em] uppercase">Total Distributed (USD)</label>
          <input
            type="number"
            className="form-input"
            placeholder="e.g. 10000000"
            value={entry.amount || ''}
            onChange={(e) => dispatch({ type: 'UPDATE_HUMAN', id: entry.id, field: 'amount', value: Number(e.target.value) })}
          />
        </div>
      </div>
      <div className={`font-mono text-[0.7rem] pl-0.5 ${entry.country ? 'text-capital-human/60' : 'text-cream/35'}`}>
        {factorText}
      </div>
    </div>
  )
}
