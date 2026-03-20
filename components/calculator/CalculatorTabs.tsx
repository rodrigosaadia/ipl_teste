import type { ActiveTab } from '@/hooks/useCalculator'

interface CalculatorTabsProps {
  activeTab: ActiveTab
  onTabChange: (tab: ActiveTab) => void
}

const tabs: { id: ActiveTab; label: string; dotClass: string }[] = [
  { id: 'human', label: 'Human Capital', dotClass: 'bg-capital-human' },
  { id: 'natural', label: 'Natural Capital', dotClass: 'bg-coral' },
  { id: 'social', label: 'Social Capital', dotClass: 'bg-capital-social' },
]

export default function CalculatorTabs({ activeTab, onTabChange }: CalculatorTabsProps) {
  return (
    <div className="flex gap-2 mb-10 flex-wrap max-md:justify-center">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`py-3 px-6 rounded-full border font-semibold text-[0.85rem] cursor-pointer transition-all duration-300 flex items-center gap-2 ${
            activeTab === tab.id
              ? 'bg-sage text-deep border-sage'
              : 'bg-transparent text-cream border-sage/20 hover:border-sage hover:bg-sage/10'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${tab.dotClass}`} />
          {tab.label}
        </button>
      ))}
    </div>
  )
}
