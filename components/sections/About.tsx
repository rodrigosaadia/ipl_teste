import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import ProducedCapitalSvg from '@/components/illustrations/ProducedCapitalSvg'
import HumanCapitalSvg from '@/components/illustrations/HumanCapitalSvg'
import SocialCapitalSvg from '@/components/illustrations/SocialCapitalSvg'
import NaturalCapitalSvg from '@/components/illustrations/NaturalCapitalSvg'

const capitals = [
  {
    key: 'produced',
    borderClass: 'card-border-produced',
    Svg: ProducedCapitalSvg,
    title: 'Produced Capital',
    desc: 'Financial profit, assets, and the traditional bottom line — the foundation upon which we build regenerative value.',
  },
  {
    key: 'human',
    borderClass: 'card-border-human',
    Svg: HumanCapitalSvg,
    title: 'Human Capital',
    desc: 'Well-being, income for beauty consultants, education, training — empowering millions of women across Latin America.',
  },
  {
    key: 'social',
    borderClass: 'card-border-social',
    Svg: SocialCapitalSvg,
    title: 'Social Capital',
    desc: 'Community trust, infrastructure, taxes, benefit-sharing — strengthening the social fabric through fair commerce.',
  },
  {
    key: 'natural',
    borderClass: 'card-border-natural',
    Svg: NaturalCapitalSvg,
    title: 'Natural Capital',
    desc: 'The Amazon, biodiversity, water, climate — the environmental cost that traditional accounting leaves invisible.',
  },
]

export default function About() {
  return (
    <section className="about-gradient py-32 px-8" id="about">
      <div className="max-w-[1200px] mx-auto">
        {/* Intro with iP&L diagram */}
        <div className="grid grid-cols-[1fr_auto] max-md:grid-cols-1 gap-12 items-center mb-16">
          <div>
            <SectionHeader
              label="The Framework"
              title="Four Capitals,<br>One Truth"
              description="The iP&L is a management tool that goes beyond traditional accounting. It monetizes the positive and negative externalities of business across four forms of capital — making the invisible visible."
            />
          </div>
          <div className="relative w-[280px] h-[280px] max-md:w-[220px] max-md:h-[220px] max-md:mx-auto shrink-0">
            <Image
              src="/images/ipl.png"
              alt="iP&L Framework — four capitals diagram"
              fill
              className="object-contain drop-shadow-[0_0_40px_rgba(212,168,67,0.15)]"
              sizes="280px"
            />
          </div>
        </div>

        {/* Capital cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          {capitals.map((c) => (
            <div
              key={c.key}
              className={`relative overflow-hidden bg-forest/20 border border-sage/[0.12] rounded-2xl transition-all duration-400 hover:-translate-y-1.5 hover:border-sage/30 hover:bg-forest/35 ${c.borderClass}`}
            >
              <div className="w-full h-40 overflow-hidden">
                <c.Svg />
              </div>
              <h3 className="font-display text-[1.3rem] mb-2.5 px-6">{c.title}</h3>
              <p className="text-[0.9rem] text-cream/50 leading-relaxed px-6 pb-6">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
