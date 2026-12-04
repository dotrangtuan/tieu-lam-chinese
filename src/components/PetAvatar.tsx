import { getPetById } from '../data/pets'
import type { ThemeId } from '../data/themes'

export type PetMood = 'happy' | 'excited' | 'thinking' | 'sad' | 'cheering'

interface PetAvatarProps {
  petId?: string
  mood?: PetMood
  theme?: ThemeId
  className?: string
}

export function PetAvatar({
  petId = 'tieu-lam',
  mood = 'happy',
  theme = 'sky',
  className = 'h-full w-full',
}: PetAvatarProps) {
  const pet = getPetById(petId)

  // Allow default Tiểu Lam to wear seasonal theme colors, while custom pets keep their signature palette
  const isDefault = pet.id === 'tieu-lam'
  const hoodColor = isDefault
    ? theme === 'christmas'
      ? '#A7F3D0'
      : theme === 'tet'
        ? '#FDE68A'
        : theme === 'valentine'
          ? '#FBCFE8'
          : pet.hoodColor
    : pet.hoodColor
  const earInner = isDefault
    ? theme === 'christmas'
      ? '#ECFDF5'
      : theme === 'tet'
        ? '#FFFBEB'
        : theme === 'valentine'
          ? '#FDF2F8'
          : pet.earInnerColor
    : pet.earInnerColor
  const strokeColor = isDefault
    ? theme === 'christmas'
      ? '#15803D'
      : theme === 'tet'
        ? '#B45309'
        : theme === 'valentine'
          ? '#BE185D'
          : pet.strokeColor
    : pet.strokeColor
  const bowColor = isDefault
    ? theme === 'christmas'
      ? '#EF4444'
      : theme === 'tet'
        ? '#E11D48'
        : theme === 'valentine'
          ? '#EC4899'
          : pet.bowColor
    : pet.bowColor
  const faceColor = pet.faceTint || '#FFFFFF'

  const isPointyEars =
    pet.id === 'cn-tiger' ||
    pet.id === 'cn-dog' ||
    pet.id === 'mv-panther' ||
    pet.id === 'mv-spider' ||
    pet.id === 'mv-strange' ||
    pet.id === 'mv-thor'
  const isLongBunnyEars = pet.id === 'cn-rabbit'

  return (
    <svg
      viewBox="0 0 140 140"
      className={`${className} drop-shadow-[0_6px_12px_rgba(14,165,233,0.18)]`}
    >
      {/* Zodiac / Strange Mystic Aura */}
      {pet.category === 'zodiac-west' && (
        <circle
          cx="70"
          cy="74"
          r="56"
          fill="none"
          stroke="#FDE047"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          opacity="0.75"
        />
      )}
      {pet.id === 'mv-strange' && (
        <circle
          cx="70"
          cy="76"
          r="57"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.6"
          strokeDasharray="5 4"
          opacity="0.85"
        />
      )}

      {/* Sư Tử Lion Mane */}
      {pet.id === 'west-leo' && (
        <circle
          cx="70"
          cy="78"
          r="54"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth="3.5"
          strokeDasharray="12 5"
        />
      )}

      {/* Ears */}
      {isLongBunnyEars ? (
        <>
          <ellipse cx="46" cy="28" rx="11" ry="24" transform="rotate(-14 46 28)" fill={hoodColor} stroke={strokeColor} strokeWidth="3.8" />
          <ellipse cx="94" cy="28" rx="11" ry="24" transform="rotate(14 94 28)" fill={hoodColor} stroke={strokeColor} strokeWidth="3.8" />
          <ellipse cx="46" cy="29" rx="5.5" ry="14" transform="rotate(-14 46 29)" fill={earInner} />
          <ellipse cx="94" cy="29" rx="5.5" ry="14" transform="rotate(14 94 29)" fill={earInner} />
        </>
      ) : isPointyEars ? (
        <>
          <path d="M26 52 L34 18 L58 38 Z" fill={hoodColor} stroke={strokeColor} strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M114 52 L106 18 L82 38 Z" fill={hoodColor} stroke={strokeColor} strokeWidth="3.8" strokeLinejoin="round" />
          <path d="M32 47 L37 26 L51 39 Z" fill={earInner} />
          <path d="M108 47 L103 26 L89 39 Z" fill={earInner} />
        </>
      ) : (
        <>
          <circle cx="38" cy="40" r="18" fill={hoodColor} stroke={strokeColor} strokeWidth="4" />
          <circle cx="102" cy="40" r="18" fill={hoodColor} stroke={strokeColor} strokeWidth="4" />
          <circle cx="38" cy="40" r="9.5" fill={earInner} />
          <circle cx="102" cy="40" r="9.5" fill={earInner} />
        </>
      )}

      {/* Horns for Ox / Dragon / Goat / Aries / Taurus / Capricorn */}
      {(pet.id === 'cn-ox' ||
        pet.id === 'cn-dragon' ||
        pet.id === 'cn-goat' ||
        pet.id === 'west-aries' ||
        pet.id === 'west-taurus' ||
        pet.id === 'west-capricorn') && (
        <>
          <path
            d="M44 36 Q30 16 42 12 Q49 20 52 34 Z"
            fill="#FDE047"
            stroke={strokeColor}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M96 36 Q110 16 98 12 Q91 20 88 34 Z"
            fill="#FDE047"
            stroke={strokeColor}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </>
      )}

      {/* Strange High Collar */}
      {pet.id === 'mv-strange' && (
        <path
          d="M22 86 L16 44 L44 62 L96 62 L124 44 L118 86 Z"
          fill="#DC2626"
          stroke="#7F1D1D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}

      {/* Outer Hood */}
      <ellipse cx="70" cy="78" rx="48" ry="44" fill={hoodColor} stroke={strokeColor} strokeWidth="4" />

      {/* Spider Web Pattern on Spider Pet */}
      {pet.id === 'mv-spider' && (
        <g stroke="#9F1239" strokeWidth="1.4" opacity="0.45">
          <line x1="70" y1="34" x2="70" y2="54" />
          <line x1="42" y1="45" x2="54" y2="58" />
          <line x1="98" y1="45" x2="86" y2="58" />
        </g>
      )}

      {/* Face */}
      <ellipse
        cx="70"
        cy="82"
        rx="38"
        ry="33"
        fill={pet.id === 'mv-spider' ? '#F43F5E' : faceColor}
        stroke={strokeColor}
        strokeWidth="3.2"
      />

      {/* Iron Pet Red/Gold Faceplate accents */}
      {pet.id === 'mv-iron' && (
        <path
          d="M44 54 L96 54 L104 70 L94 74 L86 64 L54 64 L46 74 L36 70 Z"
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {/* Tiger Forehead 王 Mark */}
      {pet.id === 'cn-tiger' && (
        <path
          d="M61 54 H79 M63 60 H77 M70 54 V66 M60 66 H80"
          stroke="#C2410C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}

      {/* Captain Star Badge on Helmet */}
      {pet.id === 'mv-cap' && (
        <path
          d="M70 37 L72.5 43 L79 43.3 L73.8 47 L75.6 53.3 L70 49.6 L64.4 53.3 L66.2 47 L61 43.3 L67.5 43 Z"
          fill="#FFFFFF"
          stroke="#1E3A8A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}

      {/* Groot Leaf Sprout */}
      {pet.id === 'mv-groot' && (
        <g>
          <path d="M70 36 Q70 20 78 16" fill="none" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="82" cy="17" rx="9" ry="5" transform="rotate(-20 82 17)" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
          <ellipse cx="64" cy="21" rx="7" ry="4" transform="rotate(24 64 21)" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
        </g>
      )}

      {/* Hulk Hair Tuft */}
      {pet.id === 'mv-hulk' && (
        <path
          d="M52 48 Q58 34 65 44 Q71 31 78 44 Q86 35 90 48"
          fill="#15803D"
          stroke="#14532D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* Rooster Comb */}
      {pet.id === 'cn-rooster' && (
        <path
          d="M58 35 Q62 20 70 28 Q76 18 82 29 Q87 24 85 36 Z"
          fill="#EF4444"
          stroke="#991B1B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {/* Seasonal Hats for Default Tiểu Lam */}
      {isDefault && theme === 'sky' && (
        <path
          d="M70 22 L73.3 30.2 L82 30.7 L75.2 36.2 L77.4 44.8 L70 39.9 L62.6 44.8 L64.8 36.2 L58 30.7 L66.7 30.2 Z"
          fill="#FDE047"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {isDefault && theme === 'christmas' && (
        <g>
          <path d="M44 43 Q66 6 100 22 Q92 38 96 44 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="41" y="38" width="58" height="12" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2.6" />
          <circle cx="101" cy="22" r="7" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2.5" />
        </g>
      )}

      {isDefault && theme === 'tet' && (
        <g>
          <path d="M44 44 Q70 16 96 44 Z" fill="#E11D48" stroke="#9F1239" strokeWidth="3" strokeLinejoin="round" />
          <rect x="42" y="40" width="56" height="9" rx="4.5" fill="#FBBF24" stroke="#B45309" strokeWidth="2.4" />
          <circle cx="70" cy="23" r="6" fill="#FDE047" stroke="#B45309" strokeWidth="2.2" />
        </g>
      )}

      {isDefault && theme === 'valentine' && (
        <path
          d="M70 43 C70 43 54 32 54 23 C54 17.5 58.5 14 63 14 C66.5 14 69 16.5 70 19 C71 16.5 73.5 14 77 14 C81.5 14 86 17.5 86 23 C86 32 70 43 70 43 Z"
          fill="#EC4899"
          stroke="#9D174D"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}

      {/* Cheeks */}
      {pet.id !== 'mv-spider' && (
        <>
          <ellipse cx="44" cy="89" rx="7" ry="4" fill="#FDA4AF" opacity="0.88" />
          <ellipse cx="96" cy="89" rx="7" ry="4" fill="#FDA4AF" opacity="0.88" />
        </>
      )}

      {/* Eyes */}
      {pet.id === 'mv-spider' ? (
        <>
          <path d="M41 72 Q52 67 60 80 Q47 86 41 72 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <path d="M99 72 Q88 67 80 80 Q93 86 99 72 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
        </>
      ) : pet.id === 'mv-iron' ? (
        <>
          <rect x="44" y="73" width="16" height="7" rx="3.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <rect x="80" y="73" width="16" height="7" rx="3.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        </>
      ) : mood === 'excited' || mood === 'cheering' ? (
        <>
          <path d="M46 78 Q52 70 58 78" fill="none" stroke="#0F3D5E" strokeWidth="4" strokeLinecap="round" />
          <path d="M82 78 Q88 70 94 78" fill="none" stroke="#0F3D5E" strokeWidth="4" strokeLinecap="round" />
        </>
      ) : mood === 'sad' ? (
        <>
          <path d="M46 74 L57 79 M46 82 L57 79" fill="none" stroke="#0F3D5E" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M94 74 L83 79 M94 82 L83 79" fill="none" stroke="#0F3D5E" strokeWidth="3.6" strokeLinecap="round" />
        </>
      ) : mood === 'thinking' ? (
        <>
          <circle cx="52" cy="77" r="5" fill="#0F3D5E" />
          <circle cx="50.5" cy="75" r="1.8" fill="#FFFFFF" />
          <circle cx="88" cy="75" r="5" fill="#0F3D5E" />
          <circle cx="86.5" cy="73" r="1.8" fill="#FFFFFF" />
          <path d="M82 65 Q88 62 94 65" fill="none" stroke="#0F3D5E" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="52" cy="77" r="5.3" fill={pet.id === 'mv-panther' ? '#C084FC' : '#0F3D5E'} />
          <circle cx="50.2" cy="75" r="2" fill="#FFFFFF" />
          <circle cx="88" cy="77" r="5.3" fill={pet.id === 'mv-panther' ? '#C084FC' : '#0F3D5E'} />
          <circle cx="86.2" cy="75" r="2" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth */}
      {pet.id === 'cn-pig' ? (
        <g>
          <ellipse cx="70" cy="86" rx="9" ry="6" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2.2" />
          <circle cx="67" cy="86" r="1.5" fill="#9F1239" />
          <circle cx="73" cy="86" r="1.5" fill="#9F1239" />
        </g>
      ) : pet.id !== 'mv-spider' && pet.id !== 'mv-iron' ? (
        mood === 'excited' || mood === 'cheering' ? (
          <path d="M62 86 Q70 98 78 86 Z" fill="#FB7185" stroke="#0F3D5E" strokeWidth="3" strokeLinejoin="round" />
        ) : mood === 'sad' ? (
          <path d="M62 92 Q70 86 78 92" fill="none" stroke="#0F3D5E" strokeWidth="3.4" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <circle cx="72" cy="89" r="3.4" fill="#FB7185" stroke="#0F3D5E" strokeWidth="2.4" />
        ) : (
          <path d="M63 86 Q66.5 91.5 70 86 Q73.5 91.5 77 86" fill="none" stroke="#0F3D5E" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        )
      ) : null}

      {/* Bow tie + Iconic Marvel Mini Charms */}
      <path
        d="M70 112 L57 105 L57 119 Z M70 112 L83 105 L83 119 Z"
        fill={bowColor}
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="70"
        cy="112"
        r={pet.id === 'mv-iron' ? 6 : 4.5}
        fill={pet.id === 'mv-iron' ? '#7DD3FC' : pet.id === 'mv-strange' ? '#4ADE80' : '#FDE047'}
        stroke={strokeColor}
        strokeWidth="2.2"
      />

      {/* Captain Shield mini charm */}
      {pet.id === 'mv-cap' && (
        <g transform="translate(106, 98)">
          <circle cx="0" cy="0" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <circle cx="0" cy="0" r="9.5" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="5.5" fill="#2563EB" />
        </g>
      )}

      {/* Thor Hammer mini charm */}
      {pet.id === 'mv-thor' && (
        <g transform="translate(108, 96) rotate(-20)">
          <rect x="-10" y="-7" width="20" height="12" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2.2" />
          <line x1="0" y1="5" x2="0" y2="18" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {/* Cheering Sparkles */}
      {mood === 'cheering' && (
        <>
          <path d="M16 55 L19 61 L25 63 L19 65 L16 71 L13 65 L7 63 L13 61 Z" fill="#FDE047" />
          <path d="M124 55 L127 61 L133 63 L127 65 L124 71 L121 65 L115 63 L121 61 Z" fill="#FDE047" />
        </>
      )}
    </svg>
  )
}
