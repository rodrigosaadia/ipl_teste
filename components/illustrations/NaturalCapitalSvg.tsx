export default function NaturalCapitalSvg() {
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="gNat" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2D6A4F" stopOpacity=".5" />
          <stop offset="100%" stopColor="#0A1E14" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id="gTree" x1=".5" y1="0" x2=".5" y2="1">
          <stop offset="0%" stopColor="#52B788" />
          <stop offset="100%" stopColor="#2D6A4F" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#gNat)" rx="12" />
      <g opacity=".6">
        <ellipse cx="40" cy="70" rx="30" ry="40" fill="url(#gTree)" opacity=".5" />
        <rect x="37" y="100" width="6" height="30" fill="#52B788" opacity=".3" />
        <ellipse cx="100" cy="55" rx="40" ry="50" fill="url(#gTree)" opacity=".6" />
        <rect x="97" y="95" width="7" height="35" fill="#52B788" opacity=".35" />
        <ellipse cx="165" cy="65" rx="35" ry="45" fill="url(#gTree)" opacity=".5" />
        <rect x="162" y="100" width="6" height="30" fill="#52B788" opacity=".3" />
        <ellipse cx="225" cy="58" rx="38" ry="48" fill="url(#gTree)" opacity=".55" />
        <rect x="222" y="96" width="7" height="34" fill="#52B788" opacity=".3" />
        <ellipse cx="290" cy="68" rx="32" ry="42" fill="url(#gTree)" opacity=".45" />
        <rect x="287" y="100" width="6" height="30" fill="#52B788" opacity=".25" />
      </g>
      <path d="M0,140 Q40,125 80,135 Q120,145 160,130 Q200,115 240,128 Q280,140 320,125" fill="none" stroke="#3A86FF" strokeWidth="4" opacity=".2" />
      <path d="M0,145 Q40,132 80,140 Q120,150 160,136 Q200,122 240,134 Q280,145 320,132" fill="none" stroke="#3A86FF" strokeWidth="2" opacity=".12" />
      <g transform="translate(250,25)" opacity=".5">
        <path d="M0,5 Q-8,-5 -5,0 Q-8,10 0,5Z" fill="#D4A843" opacity=".7" />
        <path d="M0,5 Q8,-5 5,0 Q8,10 0,5Z" fill="#D4A843" opacity=".7" />
        <circle cx="0" cy="5" r="1" fill="#0A1E14" />
      </g>
      <path d="M30,135 Q35,125 40,135 Q35,142 30,135Z" fill="#3A86FF" opacity=".3" />
      <text x="280" y="150" textAnchor="end" fill="#E07A5F" fontFamily="'DM Sans',sans-serif" fontSize="10" fontWeight="700" opacity=".5">PROTECT</text>
    </svg>
  )
}
