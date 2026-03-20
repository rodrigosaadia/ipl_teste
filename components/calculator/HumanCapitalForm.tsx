import HumanRow from './HumanRow'
import type { HumanEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entries: HumanEntry[]
  dispatch: Dispatch<
    | { type: 'ADD_HUMAN' }
    | { type: 'UPDATE_HUMAN'; id: string; field: keyof HumanEntry; value: string | number }
  >
}

export default function HumanCapitalForm({ entries, dispatch }: Props) {
  return (
    <div className="bg-forest/15 border border-sage/10 rounded-[20px] p-10 max-w-[800px]">
      <h3 className="font-display text-[1.3rem] mb-1 text-capital-human">Income Distribution Impact</h3>
      <p className="text-[0.85rem] text-cream/40 mb-6">
        Estimate the impact of income distribution programs on Human Capital. The multiplier accounts for local purchasing power and well-being effects.
      </p>

      {entries.map((entry) => (
        <HumanRow key={entry.id} entry={entry} dispatch={dispatch} />
      ))}

      <button
        onClick={() => dispatch({ type: 'ADD_HUMAN' })}
        className="mt-2 bg-capital-human/[0.12] border border-capital-human/25 text-capital-human py-2.5 px-5 rounded-[10px] cursor-pointer font-semibold text-[0.85rem] transition-all duration-300 hover:bg-capital-human/20"
      >
        + Add Country Operation
      </button>
    </div>
  )
}
