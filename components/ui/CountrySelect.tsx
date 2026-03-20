import { countries } from '@/lib/constants'

interface CountrySelectProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

export default function CountrySelect({ value, onChange, className = 'form-input' }: CountrySelectProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
    >
      <option value="">Select country...</option>
      {countries.map((c) => (
        <option key={c.code} value={c.code}>
          {c.name}
        </option>
      ))}
    </select>
  )
}
