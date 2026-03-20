import { plasticFactors, resins, origins } from '@/lib/constants'
import type { PlasticEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entry: PlasticEntry
  dispatch: Dispatch<{ type: 'UPDATE_PLASTIC'; id: string; field: keyof PlasticEntry; value: string | number }>
}

export default function PlasticRow({ entry, dispatch }: Props) {
  const factor =
    entry.resin && entry.origin
      ? plasticFactors[entry.resin]?.[entry.origin]
      : null

  const factorText =
    factor !== null
      ? `Combined factor: ${entry.resin} × ${entry.origin.charAt(0).toUpperCase() + entry.origin.slice(1)} = -$${Math.abs(factor).toLocaleString()}/ton`
      : entry.resin || entry.origin
        ? 'Select both resin and origin to see factor'
        : 'Select resin and origin to see factor'

  return (
    <div className="mb-4">
      <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 items-end">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-coral font-semibold tracking-[0.05em] uppercase">Resin</label>
          <select
            className="form-input-coral"
            value={entry.resin}
            onChange={(e) => dispatch({ type: 'UPDATE_PLASTIC', id: entry.id, field: 'resin', value: e.target.value })}
          >
            <option value="">Select...</option>
            {resins.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-coral font-semibold tracking-[0.05em] uppercase">Origin</label>
          <select
            className="form-input-coral"
            value={entry.origin}
            onChange={(e) => dispatch({ type: 'UPDATE_PLASTIC', id: entry.id, field: 'origin', value: e.target.value })}
          >
            <option value="">Select...</option>
            {origins.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs text-coral font-semibold tracking-[0.05em] uppercase">Tons</label>
          <input
            type="number"
            className="form-input-coral"
            placeholder="e.g. 500"
            value={entry.tons || ''}
            onChange={(e) => dispatch({ type: 'UPDATE_PLASTIC', id: entry.id, field: 'tons', value: Number(e.target.value) })}
          />
        </div>
      </div>
      <div className={`font-mono text-[0.7rem] mt-1.5 pl-0.5 ${factor !== null ? 'text-coral/70' : 'text-coral/50'}`}>
        {factorText}
      </div>
    </div>
  )
}
