export const incomeFactors: Record<string, number> = {
  BR: 2.8,
  MX: 2.5,
  CO: 2.9,
  AR: 2.3,
  PE: 3.1,
  CL: 2.1,
  US: 1.4,
  GB: 1.5,
  DE: 1.5,
  FR: 1.6,
  IN: 3.5,
  NG: 3.8,
}

export const taxFactors: Record<string, number> = {
  BR: 1.8,
  MX: 1.9,
  CO: 2.0,
  AR: 1.7,
  PE: 2.1,
  CL: 1.9,
  US: 1.3,
  GB: 1.4,
  DE: 1.4,
  FR: 1.5,
  IN: 2.4,
  NG: 2.6,
}

export const plasticFactors: Record<string, Record<string, number>> = {
  PP: { virgin: -1850, green: -520, recycled: -680 },
  PE: { virgin: -1720, green: -480, recycled: -620 },
  PET: { virgin: -2100, green: -590, recycled: -750 },
}

export const countryLabels: Record<string, string> = {
  BR: 'Brazil',
  MX: 'Mexico',
  CO: 'Colombia',
  AR: 'Argentina',
  PE: 'Peru',
  CL: 'Chile',
  US: 'United States',
  GB: 'United Kingdom',
  DE: 'Germany',
  FR: 'France',
  IN: 'India',
  NG: 'Nigeria',
}

export const countries = Object.entries(countryLabels).map(([code, name]) => ({
  code,
  name,
}))

export const resins = [
  { value: 'PP', label: 'PP — Polypropylene' },
  { value: 'PE', label: 'PE — Polyethylene' },
  { value: 'PET', label: 'PET — Polyester' },
]

export const origins = [
  { value: 'virgin', label: 'Virgin' },
  { value: 'green', label: 'Green' },
  { value: 'recycled', label: 'Recycled' },
]
