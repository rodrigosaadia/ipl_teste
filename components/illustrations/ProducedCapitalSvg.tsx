export default function ProducedCapitalSvg() {
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="gProd" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4A843" stopOpacity=".25" />
          <stop offset="100%" stopColor="#1B4332" stopOpacity=".6" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#gProd)" rx="12" />
      <g opacity=".15">
        <rect x="30" y="50" width="40" height="80" rx="8" fill="#D4A843" />
        <rect x="80" y="35" width="35" height="95" rx="6" fill="#D4A843" />
        <ellipse cx="97" cy="30" rx="12" ry="6" fill="#D4A843" />
        <rect x="130" y="60" width="45" height="70" rx="10" fill="#D4A843" />
        <circle cx="152" cy="55" r="8" fill="#D4A843" />
      </g>
      <polyline points="180,120 210,95 240,100 260,70 285,50" fill="none" stroke="#D4A843" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <circle cx="285" cy="50" r="5" fill="#D4A843" opacity=".8" />
      <circle cx="260" cy="70" r="4" fill="#D4A843" opacity=".6" />
      <circle cx="240" cy="100" r="4" fill="#D4A843" opacity=".5" />
      <g opacity=".3">
        <circle cx="200" cy="130" r="10" fill="none" stroke="#D4A843" strokeWidth="1.5" />
        <text x="200" y="135" textAnchor="middle" fill="#D4A843" fontSize="12" fontWeight="bold">$</text>
        <circle cx="230" cy="138" r="8" fill="none" stroke="#D4A843" strokeWidth="1" />
        <text x="230" y="142" textAnchor="middle" fill="#D4A843" fontSize="10" fontWeight="bold">$</text>
      </g>
      <path d="M15,15 Q30,5 40,15 Q30,25 15,15Z" fill="#52B788" opacity=".3" />
      <path d="M290,140 Q305,130 310,140 Q300,148 290,140Z" fill="#52B788" opacity=".2" />
    </svg>
  )
}
