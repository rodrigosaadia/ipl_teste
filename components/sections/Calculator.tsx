'use client'

import { useCalculator } from '@/hooks/useCalculator'
import SectionHeader from '@/components/ui/SectionHeader'
import CalculatorTabs from '@/components/calculator/CalculatorTabs'
import HumanCapitalForm from '@/components/calculator/HumanCapitalForm'
import NaturalCapitalForm from '@/components/calculator/NaturalCapitalForm'
import SocialCapitalForm from '@/components/calculator/SocialCapitalForm'
import Dashboard from '@/components/calculator/Dashboard'

export default function Calculator() {
  const { state, dispatch, results, setTab } = useCalculator()

  return (
    <section className="calculator-gradient py-32 px-8" id="calculator">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="Impact Measurement Tool"
          title="Measure Your<br>True Impact"
          description="Fill in your data below and watch your integrated impact unfold in real-time across the three capitals."
        />
        <div className="mt-10">
          <CalculatorTabs activeTab={state.activeTab} onTabChange={setTab} />

          {state.activeTab === 'human' && (
            <div className="animate-[fadeIn_0.4s]">
              <HumanCapitalForm
                entries={state.humanCapital}
                dispatch={dispatch}
              />
            </div>
          )}

          {state.activeTab === 'natural' && (
            <div className="animate-[fadeIn_0.4s]">
              <NaturalCapitalForm
                entries={state.naturalCapital}
                dispatch={dispatch}
              />
            </div>
          )}

          {state.activeTab === 'social' && (
            <div className="animate-[fadeIn_0.4s]">
              <SocialCapitalForm
                entries={state.socialCapital}
                dispatch={dispatch}
              />
            </div>
          )}

          <Dashboard
            human={results.human}
            social={results.social}
            natural={results.natural}
            total={results.total}
          />
        </div>
      </div>
    </section>
  )
}
