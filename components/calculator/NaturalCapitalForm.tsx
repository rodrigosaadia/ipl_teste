import PlasticRow from './PlasticRow'
import type { PlasticEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entries: PlasticEntry[]
  dispatch: Dispatch<
    | { type: 'ADD_PLASTIC' }
    | { type: 'UPDATE_PLASTIC'; id: string; field: keyof PlasticEntry; value: string | number }
  >
}

export default function NaturalCapitalForm({ entries, dispatch }: Props) {
  return (
    <div className="bg-forest/15 border border-sage/10 rounded-[20px] p-10 max-w-[800px]">
      <h3 className="font-display text-[1.3rem] mb-1 text-coral">Plastic Production Impact</h3>
      <p className="text-[0.85rem] text-cream/40 mb-6">
        Add each plastic type produced. Select the resin (PP, PE, PET) and origin (Virgin, Green, Recycled) — the combined factor determines the environmental cost per ton.
      </p>

      {entries.map((entry) => (
        <PlasticRow key={entry.id} entry={entry} dispatch={dispatch} />
      ))}

      <button
        onClick={() => dispatch({ type: 'ADD_PLASTIC' })}
        className="mt-2 bg-coral/[0.12] border border-coral/25 text-coral py-2.5 px-5 rounded-[10px] cursor-pointer font-semibold text-[0.85rem] transition-all duration-300 hover:bg-coral/20"
      >
        + Add Plastic Type
      </button>

      <div className="mt-6 p-4 bg-deep/40 rounded-[10px] border border-coral/10">
        <div className="text-xs text-coral font-semibold uppercase tracking-[0.05em] mb-2.5">
          Reference — Impact Factors (USD/ton)
        </div>
        <div className="grid grid-cols-[auto_1fr_1fr_1fr] gap-x-3 gap-y-1 text-[0.7rem] font-mono text-cream/40">
          <span />
          <span className="text-cream/55 font-semibold">Virgin</span>
          <span className="text-cream/55 font-semibold">Green</span>
          <span className="text-cream/55 font-semibold">Recycled</span>
          <span className="text-cream/55 font-semibold">PP</span>
          <span>-$1,850</span><span>-$520</span><span>-$680</span>
          <span className="text-cream/55 font-semibold">PE</span>
          <span>-$1,720</span><span>-$480</span><span>-$620</span>
          <span className="text-cream/55 font-semibold">PET</span>
          <span>-$2,100</span><span>-$590</span><span>-$750</span>
        </div>
      </div>
    </div>
  )
}
