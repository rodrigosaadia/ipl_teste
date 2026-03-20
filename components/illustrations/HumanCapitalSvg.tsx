export default function HumanCapitalSvg() {
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="gHum" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3A86FF" stopOpacity=".2" />
          <stop offset="100%" stopColor="#1B4332" stopOpacity=".6" />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill="url(#gHum)" rx="12" />
      <g opacity=".5">
        <circle cx="70" cy="55" r="14" fill="#3A86FF" opacity=".5" />
        <path d="M70,69 Q70,90 55,110 L85,110 Q70,90 70,69Z" fill="#3A86FF" opacity=".4" />
        <circle cx="130" cy="45" r="18" fill="#3A86FF" opacity=".6" />
        <path d="M130,63 Q130,88 110,115 L150,115 Q130,88 130,63Z" fill="#3A86FF" opacity=".5" />
        <circle cx="190" cy="50" r="15" fill="#3A86FF" opacity=".45" />
        <path d="M190,65 Q190,88 175,112 L205,112 Q190,88 190,65Z" fill="#3A86FF" opacity=".35" />
      </g>
      <g opacity=".4">
        <path d="M230,130 Q245,100 260,80 Q265,90 255,110 Q270,95 280,75 Q283,85 275,105" fill="none" stroke="#3A86FF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="260" cy="70" r="3" fill="#95D5B2" />
        <circle cx="280" cy="65" r="2" fill="#95D5B2" />
        <circle cx="245" cy="90" r="2.5" fill="#3A86FF" />
      </g>
      <path d="M280,130 Q280,118 290,118 Q300,118 300,130 Q300,118 310,118 Q320,118 320,130 Q320,145 300,155 Q280,145 280,130Z" fill="#3A86FF" opacity=".2" transform="scale(.7) translate(100,30)" />
      <path d="M15,140 Q25,125 40,130 Q30,145 15,140Z" fill="#52B788" opacity=".25" />
    </svg>
  )
}
