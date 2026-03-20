import TaxRow from './TaxRow'
import type { TaxEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entries: TaxEntry[]
  dispatch: Dispatch<
    | { type: 'ADD_TAX' }
    | { type: 'UPDATE_TAX'; id: string; field: keyof TaxEntry; value: string | number }
  >
}

export default function SocialCapitalForm({ entries, dispatch }: Props) {
  return (
    <div className="bg-forest/15 border border-sage/10 rounded-[20px] p-10 max-w-[800px]">
      <h3 className="font-display text-[1.3rem] mb-1 text-capital-social">Tax Contribution Impact</h3>
      <p className="text-[0.85rem] text-cream/40 mb-6">
        Enter taxes paid by country. The social multiplier estimates the public goods impact based on governance effectiveness and infrastructure needs.
      </p>

      {entries.map((entry) => (
        <TaxRow key={entry.id} entry={entry} dispatch={dispatch} />
      ))}

      <button
        onClick={() => dispatch({ type: 'ADD_TAX' })}
        className="mt-4 bg-capital-social/15 border border-capital-social/30 text-capital-social py-2.5 px-5 rounded-[10px] cursor-pointer font-semibold text-[0.85rem] transition-all duration-300 hover:bg-capital-social/25"
      >
        + Add Country
      </button>
    </div>
  )
}
