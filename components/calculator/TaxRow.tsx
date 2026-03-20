import CountrySelect from '@/components/ui/CountrySelect'
import type { TaxEntry } from '@/lib/calculator'
import type { Dispatch } from 'react'

interface Props {
  entry: TaxEntry
  dispatch: Dispatch<{ type: 'UPDATE_TAX'; id: string; field: keyof TaxEntry; value: string | number }>
}

export default function TaxRow({ entry, dispatch }: Props) {
  return (
    <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6 mb-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs text-mint font-semibold tracking-[0.05em] uppercase">Country</label>
        <CountrySelect
          value={entry.country}
          onChange={(v) => dispatch({ type: 'UPDATE_TAX', id: entry.id, field: 'country', value: v })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs text-mint font-semibold tracking-[0.05em] uppercase">Taxes Paid (USD)</label>
        <input
          type="number"
          className="form-input"
          placeholder="e.g. 5000000"
          value={entry.amount || ''}
          onChange={(e) => dispatch({ type: 'UPDATE_TAX', id: entry.id, field: 'amount', value: Number(e.target.value) })}
        />
      </div>
    </div>
  )
}
