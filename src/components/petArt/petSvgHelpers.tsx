import type { PetMood } from '../PetAvatar'

interface StudioBackdropProps {
  idBg: string
  idClip: string
  innerColor: string
  outerColor: string
  ringColor?: string
  mood?: PetMood
}

export function StudioBackdrop({
  idBg,
  idClip,
  innerColor,
  outerColor,
  ringColor = '#7dd3fc',
  mood = 'happy',
}: StudioBackdropProps) {
  const radiant = mood === 'excited' || mood === 'cheering'

  return (
    <>
      <defs>
        <radialGradient id={idBg} cx="42%" cy="34%" r="68%">
          <stop offset="0%" stopColor={innerColor} />
          <stop offset="100%" stopColor={outerColor} />
        </radialGradient>
        <clipPath id={idClip}>
          <circle cx="70" cy="70" r="65" />
        </clipPath>
      </defs>

      <circle cx="70" cy="70" r="66" fill={`url(#${idBg})`} stroke={ringColor} strokeWidth="2.8" />
      <circle cx="70" cy="70" r="62.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />

      {radiant && (
        <g opacity="0.88">
          <path d="M22 28 L24 22 L26 28 L32 30 L26 32 L24 38 L22 32 L16 30 Z" fill="#fde047" />
          <path d="M116 24 L117.5 19 L119 24 L124 25.5 L119 27 L117.5 32 L116 27 L111 25.5 Z" fill="#fef08a" />
        </g>
      )}
    </>
  )
}

interface GlossyEyeProps {
  cx: number
  cy: number
  rx?: number
  ry?: number
  irisColor?: string
  mood?: PetMood
  slitPupil?: boolean
}

/**
 * Multi-layered realistic glossy eye with iris depth and dual studio catchlights.
 */
export function GlossyEye({
  cx,
  cy,
  rx = 5.4,
  ry = 5.8,
  irisColor = '#451a03',
  mood = 'happy',
  slitPupil = false,
}: GlossyEyeProps) {
  if (mood === 'cheering') {
    return (
      <path
        d={`M${cx - rx} ${cy + 1} Q${cx} ${cy - ry * 1.1} ${cx + rx} ${cy + 1}`}
        fill="none"
        stroke="#1e293b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    )
  }

  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx + 0.9} ry={ry + 0.9} fill="rgba(15,23,42,0.22)" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={irisColor} />
      {slitPupil ? (
        <ellipse cx={cx} cy={cy} rx={rx * 0.28} ry={ry * 0.78} fill="#0f172a" />
      ) : (
        <ellipse cx={cx} cy={cy + 0.2} rx={rx * 0.62} ry={ry * 0.65} fill="#0f172a" />
      )}
      <circle cx={cx - rx * 0.32} cy={cy - ry * 0.34} r={Math.max(1.5, rx * 0.32)} fill="#ffffff" />
      <circle cx={cx + rx * 0.28} cy={cy + ry * 0.28} r={Math.max(0.8, rx * 0.16)} fill="rgba(255,255,255,0.75)" />
    </g>
  )
}
