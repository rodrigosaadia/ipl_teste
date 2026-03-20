import SectionHeader from '@/components/ui/SectionHeader'

const stats = [
  { value: 'R$ 31.3 Bi', label: 'Human Capital', positive: true },
  { value: 'R$ 31.3 Bi', label: 'Social Capital', positive: true },
  { value: '-R$ 12.1 Bi', label: 'Natural Capital', positive: false },
]

export default function Showcase() {
  return (
    <section className="showcase-gradient py-32 px-8" id="results">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Natura — 2024 Results" title="" />
        <div className="font-display text-[clamp(3rem,7vw,5.5rem)] font-black text-sage leading-none">
          R$ 50.5 Bi
        </div>
        <div className="text-base text-gold mt-2 font-medium">
          Total Positive Impact — R$ 2.5 for every R$ 1 of net sales
        </div>
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8 mt-12 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className={`font-display text-[2.2rem] font-bold ${s.positive ? 'text-sage' : 'text-coral'}`}>
                {s.value}
              </div>
              <div className="text-[0.85rem] text-cream/50 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
