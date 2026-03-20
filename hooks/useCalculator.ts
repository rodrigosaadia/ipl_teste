'use client'

import { useReducer, useMemo, useCallback } from 'react'
import { calcHuman, calcNatural, calcSocial } from '@/lib/calculator'
import type { HumanEntry, PlasticEntry, TaxEntry } from '@/lib/calculator'

export type ActiveTab = 'human' | 'natural' | 'social'

interface State {
  activeTab: ActiveTab
  humanCapital: HumanEntry[]
  naturalCapital: PlasticEntry[]
  socialCapital: TaxEntry[]
}

type Action =
  | { type: 'SET_TAB'; tab: ActiveTab }
  | { type: 'ADD_HUMAN' }
  | { type: 'UPDATE_HUMAN'; id: string; field: keyof HumanEntry; value: string | number }
  | { type: 'ADD_PLASTIC' }
  | { type: 'UPDATE_PLASTIC'; id: string; field: keyof PlasticEntry; value: string | number }
  | { type: 'ADD_TAX' }
  | { type: 'UPDATE_TAX'; id: string; field: keyof TaxEntry; value: string | number }

let nextId = 1

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_TAB':
      return { ...state, activeTab: action.tab }
    case 'ADD_HUMAN':
      return {
        ...state,
        humanCapital: [
          ...state.humanCapital,
          { id: `h${nextId++}`, people: 0, amount: 0, country: '' },
        ],
      }
    case 'UPDATE_HUMAN':
      return {
        ...state,
        humanCapital: state.humanCapital.map((e) =>
          e.id === action.id ? { ...e, [action.field]: action.value } : e
        ),
      }
    case 'ADD_PLASTIC':
      return {
        ...state,
        naturalCapital: [
          ...state.naturalCapital,
          { id: `p${nextId++}`, resin: '', origin: '', tons: 0 },
        ],
      }
    case 'UPDATE_PLASTIC':
      return {
        ...state,
        naturalCapital: state.naturalCapital.map((e) =>
          e.id === action.id ? { ...e, [action.field]: action.value } : e
        ),
      }
    case 'ADD_TAX':
      return {
        ...state,
        socialCapital: [
          ...state.socialCapital,
          { id: `t${nextId++}`, country: '', amount: 0 },
        ],
      }
    case 'UPDATE_TAX':
      return {
        ...state,
        socialCapital: state.socialCapital.map((e) =>
          e.id === action.id ? { ...e, [action.field]: action.value } : e
        ),
      }
    default:
      return state
  }
}

const initialState: State = {
  activeTab: 'human',
  humanCapital: [{ id: `h${nextId++}`, people: 0, amount: 0, country: '' }],
  naturalCapital: [{ id: `p${nextId++}`, resin: '', origin: '', tons: 0 }],
  socialCapital: [{ id: `t${nextId++}`, country: '', amount: 0 }],
}

export function useCalculator() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const results = useMemo(() => {
    const human = calcHuman(state.humanCapital)
    const natural = calcNatural(state.naturalCapital)
    const social = calcSocial(state.socialCapital)
    const total = human + social + natural
    return { human, natural, social, total }
  }, [state.humanCapital, state.naturalCapital, state.socialCapital])

  const setTab = useCallback((tab: ActiveTab) => dispatch({ type: 'SET_TAB', tab }), [])

  return { state, dispatch, results, setTab }
}
