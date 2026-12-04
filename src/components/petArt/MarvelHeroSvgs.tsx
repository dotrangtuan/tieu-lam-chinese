import { GlossyEye, StudioBackdrop } from './petSvgHelpers'
import { useSvgIds } from './useSvgIds'
import type { RealisticPetSvgProps } from './useSvgIds'

function MvCapSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Đội Trưởng Khiên">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#dbeafe" outerColor="#1d4ed8" ringColor="#2563eb" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Tactical navy shoulder armor */}
        <path d="M26 140 C26 104 42 92 70 92 C98 92 114 104 114 140 Z" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
        {/* Sculpted Hero Winged Helmet */}
        <path d="M36 44 L18 28 L28 48 L22 52 L38 56 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
        <path d="M104 44 L122 28 L112 48 L118 52 L102 56 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
        <path d="M38 54 C38 24 102 24 102 54 L98 78 C94 92 46 92 42 78 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        {/* Crisp Silver Forehead 'A' Emblem */}
        <path d="M64 40 L70 25 L76 40 M66 36 L74 36" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Exposed Husky/Puppy Jaw & Golden Smile */}
        <path d="M46 66 C50 88 90 88 94 66 Q82 64 70 72 Q58 64 46 66 Z" fill="#fed7aa" />
        <GlossyEye cx={55} cy={56} rx={5.2} ry={5.3} irisColor="#1d4ed8" mood={mood} />
        <GlossyEye cx={85} cy={56} rx={5.2} ry={5.3} irisColor="#1d4ed8" mood={mood} />
        <ellipse cx="70" cy="69" rx="4.5" ry="3.2" fill="#1e293b" />
        <path d="M63 77 Q70 82 77 77" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        {/* Iconic 3D Vibranium Star Shield foreground left/bottom */}
        <g transform="translate(88 106)">
          <circle cx="0" cy="0" r="24" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="18.5" fill="#f8fafc" />
          <circle cx="0" cy="0" r="13" fill="#dc2626" />
          <circle cx="0" cy="0" r="7.5" fill="#1d4ed8" />
          <path d="M0 -6 L1.8 -1.8 L6.2 -1.8 L2.6 1 L4 5.2 L0 2.6 L-4 5.2 L-2.6 1 L-6.2 -1.8 L-1.8 -1.8 Z" fill="#ffffff" />
        </g>
      </g>
    </svg>
  )
}

function MvSpiderSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Nhện Đỏ">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#ef4444" outerColor="#7f1d1d" ringColor="#dc2626" mood={mood} />
      <defs>
        <radialGradient id={id('mask')} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Subtle white silk web corner accent */}
        <path d="M108 18 L124 38 M116 14 L126 26" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        {/* Navy & Red Spider-Suit Chest + Small Spider Emblem */}
        <path d="M28 140 C28 104 42 92 70 92 C98 92 112 104 112 140 Z" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="1.8" />
        <path d="M50 96 L90 96 L84 136 L56 136 Z" fill="#dc2626" />
        <ellipse cx="70" cy="116" rx="4.5" ry="6" fill="#0f172a" />
        <path d="M66 112 L58 106 M66 116 L57 116 M66 120 L59 126 M74 112 L82 106 M74 116 L83 116 M74 120 L81 126" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
        {/* Smooth Sleek Spider-Mask Bust (NO ears!) */}
        <path d="M38 56 C38 26 102 26 102 56 C102 80 86 96 70 96 C54 96 38 80 38 56 Z" fill={`url(#${id('mask')})`} stroke="#7f1d1d" strokeWidth="2" />
        {/* Crisp radial & concentric black webbing */}
        <g stroke="#1e293b" strokeWidth="1.15" fill="none" opacity="0.65">
          <line x1="70" y1="28" x2="70" y2="95" />
          <line x1="42" y1="40" x2="98" y2="82" />
          <line x1="98" y1="40" x2="42" y2="82" />
          <circle cx="70" cy="64" r="14" />
          <circle cx="70" cy="64" r="24" />
        </g>
        {/* Expressive Angled White Mechanical Spider Lenses */}
        <path
          d={mood === 'cheering' ? 'M43 56 Q53 45 64 56 Q54 53 43 56 Z' : 'M42 50 Q55 52 64 62 Q52 70 42 50 Z'}
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d={mood === 'cheering' ? 'M97 56 Q87 45 76 56 Q86 53 97 56 Z' : 'M98 50 Q85 52 76 62 Q88 70 98 50 Z'}
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

function MvPantherSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Báo Đen Báo Thủ">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#581c87" outerColor="#09090b" ringColor="#9333ea" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Obsidian Tactical Armor Chest + Silver Vibranium Fang Necklace */}
        <path d="M28 140 C28 104 42 92 70 92 C98 92 112 104 112 140 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.8" />
        <path d="M48 98 L54 108 L60 100 L66 112 L70 102 L74 112 L80 100 L86 108 L92 98" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        {/* Glowing Violet Kinetic Runes on Chest */}
        <path d="M56 122 Q70 130 84 122" fill="none" stroke="#c084fc" strokeWidth="2.5" strokeLinecap="round" />
        {/* Sharp Angled Obsidian Panther Ears */}
        <path d="M40 48 L32 20 L56 34 Z" fill="#18181b" stroke="#a855f7" strokeWidth="1.5" />
        <path d="M100 48 L108 20 L84 34 Z" fill="#18181b" stroke="#a855f7" strokeWidth="1.5" />
        {/* Sleek Sculpted Obsidian Panther Helmet Head */}
        <path d="M38 56 C38 30 102 30 102 56 L94 84 C88 94 52 94 46 84 Z" fill="#09090b" stroke="#52525b" strokeWidth="1.8" />
        {/* Silver/Violet Kinetic Brow & Cheek Lines */}
        <path d="M46 42 L64 46 M94 42 L76 46 M46 72 L56 76 M94 72 L84 76" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
        {/* Piercing White-Violet Visor Lenses */}
        <path d={mood === 'cheering' ? 'M47 56 Q56 48 64 56' : 'M45 54 L65 59 L59 64 L47 60 Z'} fill={mood === 'cheering' ? 'none' : '#f3e8ff'} stroke="#c084fc" strokeWidth="2" />
        <path d={mood === 'cheering' ? 'M93 56 Q84 48 76 56' : 'M95 54 L75 59 L81 64 L93 60 Z'} fill={mood === 'cheering' ? 'none' : '#f3e8ff'} stroke="#c084fc" strokeWidth="2" />
        {/* Panther Nose Ridge & Subtle Smile */}
        <path d="M66 72 L74 72 L70 78 Z" fill="#3f3f46" />
        <path d="M60 83 Q70 87 80 83" fill="none" stroke="#a855f7" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function MvStrangeSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Phù Thủy Thời Gian">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#312e81" outerColor="#1e1b4b" ringColor="#fbbf24" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Tall Crimson Cloak of Levitation High Collar billowing behind head */}
        <path
          d="M24 140 L30 64 C30 46 44 42 54 58 L86 58 C96 42 110 46 110 64 L116 140 Z"
          fill="#dc2626"
          stroke="#991b1b"
          strokeWidth="2"
        />
        {/* Deep Indigo Sorcerer Tunic & Golden Eye of Agamotto */}
        <path d="M44 140 C44 108 54 96 70 96 C86 96 96 108 96 140 Z" fill="#1e3a8a" stroke="#1e40af" strokeWidth="1.6" />
        <ellipse cx="70" cy="112" rx="9" ry="6.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
        <circle cx="70" cy="112" r="3.6" fill="#10b981" />
        {/* Sleek Siamese Sorcerer Cat Head + White Silver Temple Streaks */}
        <path d="M44 48 L38 24 L60 36 Z" fill="#3f2e21" stroke="#1c1917" strokeWidth="1.5" />
        <path d="M96 48 L102 24 L80 36 Z" fill="#3f2e21" stroke="#1c1917" strokeWidth="1.5" />
        <ellipse cx="70" cy="60" rx="26" ry="24" fill="#fef3c7" stroke="#92400e" strokeWidth="1.6" />
        {/* Silver-streaked dark sorcerer bangs */}
        <path d="M46 50 C48 34 92 34 94 50 Q80 42 70 46 Q60 42 46 50 Z" fill="#1e293b" />
        <path d="M46 50 Q52 44 55 48 M94 50 Q88 44 85 48" stroke="#e2e8f0" strokeWidth="2.8" strokeLinecap="round" />
        {/* Mystic Teal Sorcerer Eyes */}
        <GlossyEye cx={58} cy={58} rx={4.8} ry={5} irisColor="#0284c7" mood={mood} />
        <GlossyEye cx={82} cy={58} rx={4.8} ry={5} irisColor="#0284c7" mood={mood} />
        {/* Dapper Sorcerer Goatee & Smirk */}
        <path d="M64 68 Q70 72 76 68 M67 74 L70 81 L73 74 Z" fill="#1e293b" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
        {/* Glowing Golden Eldritch Geometric Spell Mandala bottom right */}
        <g transform="translate(106 112)" stroke="#fbbf24" fill="none" opacity="0.9">
          <circle cx="0" cy="0" r="14" strokeWidth="1.8" />
          <rect x="-9" y="-9" width="18" height="18" strokeWidth="1.3" />
          <rect x="-9" y="-9" width="18" height="18" transform="rotate(45)" strokeWidth="1.3" />
        </g>
      </g>
    </svg>
  )
}

export function MarvelSvgById({ petId, mood, className }: RealisticPetSvgProps & { petId: string }) {
  switch (petId) {
    case 'mv-cap':
      return <MvCapSvg mood={mood} className={className} />
    case 'mv-spider':
      return <MvSpiderSvg mood={mood} className={className} />
    case 'mv-panther':
      return <MvPantherSvg mood={mood} className={className} />
    case 'mv-strange':
    default:
      return <MvStrangeSvg mood={mood} className={className} />
  }
}
