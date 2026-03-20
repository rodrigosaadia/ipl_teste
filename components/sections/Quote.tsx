interface QuoteProps {
  text: string
  attribution: string
  variant?: 'default' | 'image'
}

export default function Quote({ text, attribution, variant = 'default' }: QuoteProps) {
  if (variant === 'default') {
    return (
      <div className="quote-overlay relative text-center py-24 px-8">
        <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-normal italic text-mint max-w-[800px] mx-auto mb-6 leading-relaxed">
          &ldquo;{text}&rdquo;
        </p>
        <span className="text-[0.9rem] text-gold">— {attribution}</span>
      </div>
    )
  }

  // variant === 'image' — rendered inside ParallaxDivider from page.tsx
  return (
    <div className="text-center px-8 max-w-[800px]">
      <p className="font-display text-[clamp(1.5rem,3.5vw,2.8rem)] font-normal italic text-cream max-w-[800px] mx-auto mb-6 leading-relaxed drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]">
        &ldquo;{text}&rdquo;
      </p>
      <span className="text-[1rem] text-gold/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
        — {attribution}
      </span>
    </div>
  )
}
