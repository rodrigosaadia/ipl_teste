import { incomeFactors, taxFactors, plasticFactors } from './constants'

export interface PlasticEntry {
  id: string
  resin: string
  origin: string
  tons: number
}

export interface TaxEntry {
  id: string
  country: string
  amount: number
}

export interface HumanEntry {
  id: string
  people: number
  amount: number
  country: string
}

export function calcHuman(entries: HumanEntry[]): number {
  let total = 0
  for (const entry of entries) {
    if (entry.country && entry.amount) {
      const factor = incomeFactors[entry.country] || 0
      total += entry.amount * factor
    }
  }
  return total
}

export function calcNatural(entries: PlasticEntry[]): number {
  let total = 0
  for (const entry of entries) {
    if (entry.resin && entry.origin && entry.tons) {
      const factor = plasticFactors[entry.resin]?.[entry.origin] || 0
      total += entry.tons * factor
    }
  }
  return total
}

export function calcSocial(entries: TaxEntry[]): number {
  let total = 0
  for (const entry of entries) {
    if (entry.country && entry.amount) {
      const factor = taxFactors[entry.country] || 0
      total += entry.amount * factor
    }
  }
  return total
}
