export default function SocialCapitalSvg() {
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="gSoc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8338EC" stopOpacity=".2" />
          <stop offset="100%" stopColor="#1B4332" stopOpacity=".6" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#gSoc)" rx="12" />
      <g opacity=".45">
        <circle cx="80" cy="50" r="12" fill="#8338EC" />
        <circle cx="160" cy="35" r="14" fill="#8338EC" />
        <circle cx="240" cy="55" r="11" fill="#8338EC" />
        <circle cx="60" cy="110" r="10" fill="#8338EC" />
        <circle cx="140" cy="120" r="13" fill="#8338EC" />
        <circle cx="220" cy="115" r="11" fill="#8338EC" />
        <circle cx="280" cy="100" r="9" fill="#8338EC" />
        <line x1="80" y1="50" x2="160" y2="35" stroke="#8338EC" strokeWidth="1.5" opacity=".4" />
        <line x1="160" y1="35" x2="240" y2="55" stroke="#8338EC" strokeWidth="1.5" opacity=".4" />
        <line x1="80" y1="50" x2="60" y2="110" stroke="#8338EC" strokeWidth="1" opacity=".3" />
        <line x1="80" y1="50" x2="140" y2="120" stroke="#8338EC" strokeWidth="1" opacity=".3" />
        <line x1="160" y1="35" x2="140" y2="120" stroke="#8338EC" strokeWidth="1.5" opacity=".4" />
        <line x1="240" y1="55" x2="220" y2="115" stroke="#8338EC" strokeWidth="1" opacity=".3" />
        <line x1="240" y1="55" x2="280" y2="100" stroke="#8338EC" strokeWidth="1" opacity=".3" />
        <line x1="140" y1="120" x2="220" y2="115" stroke="#8338EC" strokeWidth="1.5" opacity=".35" />
        <line x1="60" y1="110" x2="140" y2="120" stroke="#8338EC" strokeWidth="1" opacity=".3" />
        <line x1="220" y1="115" x2="280" y2="100" stroke="#8338EC" strokeWidth="1" opacity=".3" />
      </g>
      <g opacity=".2" transform="translate(260,10)">
        <rect x="0" y="15" width="30" height="35" rx="2" fill="#8338EC" />
        <rect x="5" y="20" width="8" height="8" rx="1" fill="#0A1E14" />
        <rect x="17" y="20" width="8" height="8" rx="1" fill="#0A1E14" />
        <rect x="5" y="33" width="8" height="8" rx="1" fill="#0A1E14" />
        <rect x="17" y="33" width="8" height="8" rx="1" fill="#0A1E14" />
        <polygon points="15,5 -5,15 35,15" fill="#8338EC" />
      </g>
      <path d="M10,10 Q25,2 35,12 Q22,20 10,10Z" fill="#52B788" opacity=".2" />
    </svg>
  )
}
