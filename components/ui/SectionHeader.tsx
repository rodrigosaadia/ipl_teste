interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div>
      <div className="font-mono text-xs text-gold tracking-[0.25em] uppercase mb-4">
        {label}
      </div>
      <div
        className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.15] mb-6"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {description && (
        <p className="text-[1.05rem] text-cream/55 max-w-[700px] font-light leading-[1.8]">
          {description}
        </p>
      )}
    </div>
  )
}
