import { useState } from 'react'
import type { ThemeId } from '../data/themes'

export type MascotMood = 'happy' | 'excited' | 'thinking' | 'sad' | 'cheering'

interface MascotTieuLamProps {
  mood?: MascotMood
  size?: 'sm' | 'md' | 'lg'
  theme?: ThemeId
  message?: string
  subMessage?: string
  onClick?: () => void
  className?: string
}

const SIZE_MAP = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
}

const HOOD_PALETTES: Record<
  ThemeId,
  { hood: string; earInner: string; stroke: string; aura: string; bow: string }
> = {
  sky: {
    hood: '#7DD3FC',
    earInner: '#E0F2FE',
    stroke: '#0284C7',
    aura: 'bg-sky-200/70',
    bow: '#38BDF8',
  },
  christmas: {
    hood: '#A7F3D0',
    earInner: '#ECFDF5',
    stroke: '#15803D',
    aura: 'bg-emerald-200/70',
    bow: '#EF4444',
  },
  tet: {
    hood: '#FDE68A',
    earInner: '#FFFBEB',
    stroke: '#B45309',
    aura: 'bg-amber-200/70',
    bow: '#E11D48',
  },
  valentine: {
    hood: '#FBCFE8',
    earInner: '#FDF2F8',
    stroke: '#BE185D',
    aura: 'bg-pink-200/75',
    bow: '#EC4899',
  },
}

export function MascotTieuLam({
  mood = 'happy',
  size = 'md',
  theme = 'sky',
  message,
  subMessage,
  onClick,
  className = '',
}: MascotTieuLamProps) {
  const [hopping, setHopping] = useState(false)
  const palette = HOOD_PALETTES[theme]

  const handleClick = () => {
    setHopping(true)
    setTimeout(() => setHopping(false), 620)
    onClick?.()
  }

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        title="Nhấn vào Tiểu Lam để nhận cổ vũ nhé!"
        className={`group relative shrink-0 rounded-full focus:outline-none ${SIZE_MAP[size]} ${
          hopping ? 'animate-happy-hop' : 'animate-float-slow'
        }`}
      >
        <span
          className={`absolute inset-1 rounded-full blur-md transition-transform group-hover:scale-110 ${palette.aura}`}
        />
        <svg
          viewBox="0 0 140 140"
          className="relative h-full w-full drop-shadow-[0_6px_12px_rgba(14,165,233,0.18)]"
        >
          {/* Fluffy hood ears */}
          <circle cx="38" cy="40" r="18" fill={palette.hood} stroke={palette.stroke} strokeWidth="4" />
          <circle cx="102" cy="40" r="18" fill={palette.hood} stroke={palette.stroke} strokeWidth="4" />
          <circle cx="38" cy="40" r="9.5" fill={palette.earInner} />
          <circle cx="102" cy="40" r="9.5" fill={palette.earInner} />

          {/* Outer hood puff */}
          <ellipse cx="70" cy="78" rx="48" ry="44" fill={palette.hood} stroke={palette.stroke} strokeWidth="4" />

          {/* Little cream cloud face */}
          <ellipse cx="70" cy="82" rx="38" ry="33" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="3.2" />

          {/* Head Accessory by Theme */}
          {theme === 'sky' && (
            <path
              d="M70 22 L73.3 30.2 L82 30.7 L75.2 36.2 L77.4 44.8 L70 39.9 L62.6 44.8 L64.8 36.2 L58 30.7 L66.7 30.2 Z"
              fill="#FDE047"
              stroke={palette.stroke}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          )}

          {theme === 'christmas' && (
            <g>
              {/* Santa Hat */}
              <path
                d="M44 43 Q66 6 100 22 Q92 38 96 44 Z"
                fill="#EF4444"
                stroke="#991B1B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="41"
                y="38"
                width="58"
                height="12"
                rx="6"
                fill="#FFFFFF"
                stroke="#991B1B"
                strokeWidth="2.6"
              />
              <circle cx="101" cy="22" r="7" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2.5" />
            </g>
          )}

          {theme === 'tet' && (
            <g>
              {/* Cute Red & Gold Mandarin Cap */}
              <path
                d="M44 44 Q70 16 96 44 Z"
                fill="#E11D48"
                stroke="#9F1239"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="42"
                y="40"
                width="56"
                height="9"
                rx="4.5"
                fill="#FBBF24"
                stroke="#B45309"
                strokeWidth="2.4"
              />
              <circle cx="70" cy="23" r="6" fill="#FDE047" stroke="#B45309" strokeWidth="2.2" />
              <circle cx="70" cy="34" r="4.5" fill="#FDE047" stroke="#9F1239" strokeWidth="1.8" />
            </g>
          )}

          {theme === 'valentine' && (
            <g>
              {/* Cute Heart Crown */}
              <path
                d="M70 43 C70 43 54 32 54 23 C54 17.5 58.5 14 63 14 C66.5 14 69 16.5 70 19 C71 16.5 73.5 14 77 14 C81.5 14 86 17.5 86 23 C86 32 70 43 70 43 Z"
                fill="#EC4899"
                stroke="#9D174D"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <circle cx="62" cy="22" r="2.2" fill="#FCE7F3" />
            </g>
          )}

          {/* Cheeks */}
          <ellipse cx="44" cy="89" rx="7" ry="4" fill="#FDA4AF" opacity="0.88" />
          <ellipse cx="96" cy="89" rx="7" ry="4" fill="#FDA4AF" opacity="0.88" />

          {/* Eyes by mood */}
          {mood === 'excited' || mood === 'cheering' ? (
            <>
              <path
                d="M46 78 Q52 70 58 78"
                fill="none"
                stroke="#0F3D5E"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M82 78 Q88 70 94 78"
                fill="none"
                stroke="#0F3D5E"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'sad' ? (
            <>
              <path
                d="M46 74 L57 79 M46 82 L57 79"
                fill="none"
                stroke="#0F3D5E"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path
                d="M94 74 L83 79 M94 82 L83 79"
                fill="none"
                stroke="#0F3D5E"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'thinking' ? (
            <>
              <circle cx="52" cy="77" r="5" fill="#0F3D5E" />
              <circle cx="50.5" cy="75" r="1.8" fill="#FFFFFF" />
              <circle cx="88" cy="75" r="5" fill="#0F3D5E" />
              <circle cx="86.5" cy="73" r="1.8" fill="#FFFFFF" />
              <path
                d="M82 65 Q88 62 94 65"
                fill="none"
                stroke="#0F3D5E"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="52" cy="77" r="5.3" fill="#0F3D5E" />
              <circle cx="50.2" cy="75" r="2" fill="#FFFFFF" />
              <circle cx="54" cy="79" r="0.9" fill="#FFFFFF" />
              <circle cx="88" cy="77" r="5.3" fill="#0F3D5E" />
              <circle cx="86.2" cy="75" r="2" fill="#FFFFFF" />
              <circle cx="90" cy="79" r="0.9" fill="#FFFFFF" />
            </>
          )}

          {/* Mouth by mood */}
          {mood === 'excited' || mood === 'cheering' ? (
            <path
              d="M62 86 Q70 98 78 86 Z"
              fill="#FB7185"
              stroke="#0F3D5E"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ) : mood === 'sad' ? (
            <path
              d="M62 92 Q70 86 78 92"
              fill="none"
              stroke="#0F3D5E"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          ) : mood === 'thinking' ? (
            <circle cx="72" cy="89" r="3.4" fill="#FB7185" stroke="#0F3D5E" strokeWidth="2.4" />
          ) : (
            <path
              d="M63 86 Q66.5 91.5 70 86 Q73.5 91.5 77 86"
              fill="none"
              stroke="#0F3D5E"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Cute themed bow tie */}
          <path
            d="M70 112 L57 105 L57 119 Z M70 112 L83 105 L83 119 Z"
            fill={palette.bow}
            stroke={palette.stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="112" r="4.5" fill="#FDE047" stroke={palette.stroke} strokeWidth="2.2" />

          {/* Extra cheering sparkles */}
          {mood === 'cheering' && (
            <>
              <path d="M16 55 L19 61 L25 63 L19 65 L16 71 L13 65 L7 63 L13 61 Z" fill="#FDE047" />
              <path d="M124 55 L127 61 L133 63 L127 65 L124 71 L121 65 L115 63 L121 61 Z" fill="#FDE047" />
            </>
          )}
        </svg>
      </button>

      {message && (
        <div className="animate-pop-in relative max-w-md rounded-2xl border-2 border-sky-200 bg-white/95 px-4 py-2.5 shadow-[0_4px_14px_rgba(14,165,233,0.12)]">
          <div className="absolute top-1/2 -left-2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-sky-200 bg-white" />
          <p className="text-sm font-bold text-sky-900 leading-snug">{message}</p>
          {subMessage && (
            <p className="mt-0.5 text-xs font-semibold text-sky-500">{subMessage}</p>
          )}
        </div>
      )}
    </div>
  )
}
