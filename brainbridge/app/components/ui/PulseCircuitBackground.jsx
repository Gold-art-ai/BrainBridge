export default function PulseCircuitBackground({ className = '' }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Soft base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, rgba(171, 167, 250, 0.16) 0%, rgba(108, 99, 255, 0.00) 55%), radial-gradient(circle at 75% 70%, rgba(108, 99, 255, 0.10) 0%, rgba(108, 99, 255, 0.00) 60%)',
        }}
      />

      {/* Subtle tech grid */}
      <div
        className="absolute inset-0 opacity-[0.50]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(200, 197, 250, 0.1) 1px, transparent 0)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Animated channels + nodes (SVG) */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bbPulse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(108, 99, 255, 0)" />
            <stop offset="45%" stopColor="rgba(108, 99, 255, 0.95)" />
            <stop offset="55%" stopColor="rgba(108, 99, 255, 0.95)" />
            <stop offset="100%" stopColor="rgba(108, 99, 255, 0)" />
          </linearGradient>

          <filter id="bbGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left cluster: static traces */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 120 70 L 220 70 L 260 110 L 320 110" stroke="rgba(108, 99, 255, 0.22)" strokeWidth="2" />
          <path d="M 90 160 L 210 160 L 260 210 L 330 210" stroke="rgba(108, 99, 255, 0.18)" strokeWidth="2" />
          <path d="M 70 270 L 180 270 L 220 310 L 310 310" stroke="rgba(108, 99, 255, 0.18)" strokeWidth="2" />
          <path d="M 120 420 L 230 420 L 270 380 L 340 380" stroke="rgba(108, 99, 255, 0.16)" strokeWidth="2" />
          <path d="M 110 560 L 240 560 L 280 520 L 360 520" stroke="rgba(108, 99, 255, 0.16)" strokeWidth="2" />

          {/* Right cluster: static traces */}
          <path d="M 1080 110 L 960 110 L 910 160 L 820 160" stroke="rgba(108, 99, 255, 0.22)" strokeWidth="2" />
          <path d="M 1110 240 L 980 240 L 920 290 L 830 290" stroke="rgba(108, 99, 255, 0.18)" strokeWidth="2" />
          <path d="M 1130 380 L 1010 380 L 950 430 L 860 430" stroke="rgba(108, 99, 255, 0.18)" strokeWidth="2" />
          <path d="M 1090 520 L 970 520 L 920 570 L 820 570" stroke="rgba(108, 99, 255, 0.16)" strokeWidth="2" />
        </g>

        {/* Pulses: moving glow segments (stroke-dashoffset) */}
        <g className="bb-pulse" fill="none" stroke="url(#bbPulse)" strokeWidth="3" filter="url(#bbGlow)">
          <path d="M 120 70 L 220 70 L 260 110 L 320 110" />
          <path d="M 90 160 L 210 160 L 260 210 L 330 210" />
          <path d="M 70 270 L 180 270 L 220 310 L 310 310" />
          <path d="M 120 420 L 230 420 L 270 380 L 340 380" />
          <path d="M 110 560 L 240 560 L 280 520 L 360 520" />

          <path d="M 1080 110 L 960 110 L 910 160 L 820 160" />
          <path d="M 1110 240 L 980 240 L 920 290 L 830 290" />
          <path d="M 1130 380 L 1010 380 L 950 430 L 860 430" />
          <path d="M 1090 520 L 970 520 L 920 570 L 820 570" />
        </g>

        {/* Nodes: gentle fade / breathe */}
        <g className="bb-node" filter="url(#bbGlow)">
          {/* left */}
          <circle cx="120" cy="70" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="320" cy="110" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="90" cy="160" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="330" cy="210" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="70" cy="270" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="310" cy="310" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="120" cy="420" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="340" cy="380" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="110" cy="560" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="360" cy="520" r="7" fill="rgba(255,255,255,0.95)" />
          {/* right */}
          <circle cx="1080" cy="110" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="820" cy="160" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="1110" cy="240" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="830" cy="290" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="1130" cy="380" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="860" cy="430" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="1090" cy="520" r="7" fill="rgba(255,255,255,0.95)" />
          <circle cx="820" cy="570" r="7" fill="rgba(255,255,255,0.95)" />
        </g>
      </svg>
    </div>
  );
}
