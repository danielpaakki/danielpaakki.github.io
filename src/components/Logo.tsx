'use client'

type Props = {
  light?: boolean   // true = white logo for dark backgrounds
  bgColor?: string  // colour of the cutout areas (ferrule + handle interior)
}

function BrushIcon({ light, bgColor }: { light: boolean; bgColor: string }) {
  const fill   = light ? 'white' : '#0A0A0A'
  const stroke = light ? 'white' : '#0A0A0A'

  return (
    <svg
      width="22"
      height="34"
      viewBox="0 0 52 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Brush body: filled with 4 scalloped bumps at top */}
      <path
        d="M2 52 L2 20 Q8 10 14 20 Q20 10 26 20 Q32 10 38 20 Q44 10 50 20 L50 52 Z"
        fill={fill}
      />

      {/* Ferrule: horizontal cutout stripe */}
      <rect x="2" y="33" width="48" height="12" fill={bgColor} />

      {/* Brush head outline (drawn over the fill) */}
      <path
        d="M2 52 L2 20 Q8 10 14 20 Q20 10 26 20 Q32 10 38 20 Q44 10 50 20 L50 52 Z"
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Ferrule border lines */}
      <line x1="2" y1="33" x2="50" y2="33" stroke={stroke} strokeWidth="2" />
      <line x1="2" y1="45" x2="50" y2="45" stroke={stroke} strokeWidth="2" />

      {/* Handle: pill shape with cutout interior */}
      <rect
        x="18" y="52" width="16" height="26" rx="8"
        fill={bgColor}
        stroke={stroke}
        strokeWidth="2.5"
      />
    </svg>
  )
}

export default function Logo({ light = false, bgColor }: Props) {
  const resolvedBg = bgColor ?? (light ? '#0F1E52' : 'white')

  return (
    <div className="flex items-center gap-3">
      <BrushIcon light={light} bgColor={resolvedBg} />
      <span
        className={`text-[12px] font-medium tracking-[0.38em] uppercase font-sans transition-colors duration-300 ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        Peittava
      </span>
    </div>
  )
}
