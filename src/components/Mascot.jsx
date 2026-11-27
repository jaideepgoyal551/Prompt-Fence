export default function Mascot({ className = '' }) {
  return (
    <div className={`mascot ${className}`} aria-label="PromptFence guardian mascot">
      <div className="mascot-aura" />
      <div className="mascot-orbit mascot-orbit-one" />
      <div className="mascot-orbit mascot-orbit-two" />
      <div className="mascot-spark mascot-spark-one" />
      <div className="mascot-spark mascot-spark-two" />
      <svg className="mascot-body" viewBox="0 0 300 340" fill="none" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="shell" x1="52" y1="50" x2="249" y2="285" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F4F7FF" />
            <stop offset=".42" stopColor="#B9C9E9" />
            <stop offset="1" stopColor="#647DAA" />
          </linearGradient>
          <linearGradient id="face" x1="86" y1="107" x2="215" y2="210" gradientUnits="userSpaceOnUse">
            <stop stopColor="#131E33" />
            <stop offset="1" stopColor="#090D18" />
          </linearGradient>
          <linearGradient id="chest" x1="111" y1="235" x2="188" y2="307" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D8E8FF" />
            <stop offset="1" stopColor="#7F9CC9" />
          </linearGradient>
          <filter id="eyeGlow" x="85" y="115" width="130" height="70" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <ellipse cx="150" cy="321" rx="76" ry="12" fill="#6BA8FF" fillOpacity=".15" />
        <path className="mascot-arm mascot-arm-left" d="M92 235c-18 5-31 18-34 34l-8 39c-2 10 5 19 15 19h41l15-78-29-14Z" fill="url(#shell)" stroke="#DCE8FF" strokeOpacity=".7" strokeWidth="2" />
        <path className="mascot-arm mascot-arm-right" d="M208 235c18 5 31 18 34 34l8 39c2 10-5 19-15 19h-41l-15-78 29-14Z" fill="url(#shell)" stroke="#DCE8FF" strokeOpacity=".7" strokeWidth="2" />
        <path d="M104 226c12-12 28-18 46-18s34 6 46 18l22 54c5 12-4 25-17 25H99c-13 0-22-13-17-25l22-54Z" fill="url(#chest)" stroke="#E8F1FF" strokeOpacity=".75" strokeWidth="2" />
        <path d="M150 232v47" stroke="#718CB7" strokeOpacity=".42" strokeWidth="1.5" />
        <path d="M126 258h48" stroke="#718CB7" strokeOpacity=".45" strokeWidth="1.5" />
        <circle cx="150" cy="255" r="7" fill="#7DCBFF" />
        <circle cx="150" cy="255" r="15" fill="#70BFFF" fillOpacity=".28" />
        <rect x="70" y="48" width="160" height="168" rx="62" fill="url(#shell)" stroke="#F0F5FF" strokeOpacity=".85" strokeWidth="2" />
        <path d="M87 126c0-25 20-45 45-45h36c25 0 45 20 45 45v35c0 25-20 45-45 45h-36c-25 0-45-20-45-45v-35Z" fill="url(#face)" stroke="#9FC0EF" strokeOpacity=".58" strokeWidth="1.5" />
        <path className="mascot-eye-glow" d="M111 140c0-5 4-9 9-9h9c5 0 9 4 9 9v8c0 5-4 9-9 9h-9c-5 0-9-4-9-9v-8Zm43 0c0-5 4-9 9-9h9c5 0 9 4 9 9v8c0 5-4 9-9 9h-9c-5 0-9-4-9-9v-8Z" fill="#77CEFF" filter="url(#eyeGlow)" />
        <path d="M111 140c0-5 4-9 9-9h9c5 0 9 4 9 9v8c0 5-4 9-9 9h-9c-5 0-9-4-9-9v-8Zm43 0c0-5 4-9 9-9h9c5 0 9 4 9 9v8c0 5-4 9-9 9h-9c-5 0-9-4-9-9v-8Z" fill="#A4E8FF" />
        <path d="M131 178c8 7 30 7 38 0" stroke="#719ACD" strokeWidth="2" strokeLinecap="round" />
        <path d="M105 67c6-18 22-29 45-29s39 11 45 29" stroke="#F7FAFF" strokeOpacity=".9" strokeWidth="4" strokeLinecap="round" />
        <circle cx="150" cy="33" r="8" fill="#9FE5FF" />
        <circle cx="150" cy="33" r="15" fill="#73BFFF" fillOpacity=".22" />
        <path d="M70 121H53c-8 0-14 6-14 14v14c0 8 6 14 14 14h17m160-35h17c8 0 14 6 14 14v14c0 8-6 14-14 14h-17" stroke="#B8CBEB" strokeWidth="6" strokeLinecap="round" />
        <path d="M116 309v10m68-10v10" stroke="#A8BBDA" strokeWidth="12" strokeLinecap="round" />
      </svg>
      <div className="mascot-shield">
        <svg viewBox="0 0 46 52" fill="none" aria-hidden="true">
          <path d="m23 3 18 7v12.5c0 10.7-7.5 18.3-18 23-10.5-4.7-18-12.3-18-23V10l18-7Z" fill="#0B1422" fillOpacity=".8" stroke="#9FE5FF" strokeWidth="2" />
          <path d="m15 25 6 6 11-13" stroke="#9FE5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
