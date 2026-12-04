import { GlossyEye, StudioBackdrop } from './petSvgHelpers'
import { useSvgIds } from './useSvgIds'
import type { RealisticPetSvgProps } from './useSvgIds'

function WestAriesSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bạch Dương">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#fef3c7" outerColor="#fda4af" ringColor="#f43f5e" mood={mood} />
      <defs>
        <linearGradient id={id('horn')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="60%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Woolly shoulders */}
        <path d="M32 140 C30 112 44 96 70 96 C96 96 110 112 108 140 Z" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
        {/* Dramatic full spiral golden ram horns framing both sides */}
        <path
          d="M52 34 C30 18 14 34 18 58 C22 76 38 80 46 68 C50 60 44 50 35 53 C30 56 32 62 36 62"
          fill="none"
          stroke={`url(#${id('horn')})`}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M88 34 C110 18 126 34 122 58 C118 76 102 80 94 68 C90 60 96 50 105 53 C110 56 108 62 104 62"
          fill="none"
          stroke={`url(#${id('horn')})`}
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Elongated noble ram face */}
        <path d="M44 46 C44 30 96 30 96 46 C96 72 86 96 70 96 C54 96 44 72 44 46 Z" fill="#fff1f2" stroke="#be123c" strokeWidth="1.8" />
        <path d="M46 40 Q56 26 70 32 Q84 26 94 40 Q82 46 70 44 Q58 46 46 40 Z" fill="#ffffff" />
        <GlossyEye cx={56} cy={59} rx={5.2} ry={5.4} irisColor="#b45309" mood={mood} />
        <GlossyEye cx={84} cy={59} rx={5.2} ry={5.4} irisColor="#b45309" mood={mood} />
        <path d="M65 76 L70 81 L75 76" fill="none" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M70 81 L70 87 M63 88 Q70 92 77 88" fill="none" stroke="#9f1239" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestTaurusSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Kim Ngưu">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#dcfce7" outerColor="#86efac" ringColor="#16a34a" mood={mood} />
      <defs>
        <linearGradient id={id('bull')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Muscular bull shoulders */}
        <path d="M24 140 C26 106 44 94 70 94 C96 94 114 106 116 140 Z" fill={`url(#${id('bull')})`} stroke="#290f02" strokeWidth="2" />
        {/* Massive sweeping ivory-gold curved bull horns */}
        <path d="M46 40 C22 36 14 18 26 14 C30 24 40 28 54 32 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.6" />
        <path d="M94 40 C118 36 126 18 114 14 C110 24 100 28 86 32 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.6" />
        {/* Side bull ears */}
        <ellipse cx="32" cy="54" rx="10" ry="5" transform="rotate(-15 32 54)" fill="#78350f" stroke="#290f02" strokeWidth="1.5" />
        <ellipse cx="108" cy="54" rx="10" ry="5" transform="rotate(15 108 54)" fill="#78350f" stroke="#290f02" strokeWidth="1.5" />
        {/* Square-jawed bull head */}
        <path d="M40 42 C42 28 98 28 100 42 L96 80 C94 94 46 94 44 80 Z" fill={`url(#${id('bull')})`} stroke="#290f02" strokeWidth="1.8" />
        {/* Curly forehead tuft */}
        <path d="M56 32 Q64 42 70 36 Q76 42 84 32 Z" fill="#290f02" />
        {/* Broad snout & golden nose ring */}
        <ellipse cx="70" cy="79" rx="22" ry="13.5" fill="#d6a76c" stroke="#451a03" strokeWidth="1.6" />
        <circle cx="60" cy="76" r="3" fill="#290f02" />
        <circle cx="80" cy="76" r="3" fill="#290f02" />
        <circle cx="70" cy="88" r="8.5" fill="none" stroke="#fbbf24" strokeWidth="3.6" />
        <GlossyEye cx={52} cy={55} rx={5.1} ry={5.1} irisColor="#1c1917" mood={mood} />
        <GlossyEye cx={88} cy={55} rx={5.1} ry={5.1} irisColor="#1c1917" mood={mood} />
      </g>
    </svg>
  )
}

function WestGeminiSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Song Tử">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#e0e7ff" outerColor="#6366f1" ringColor="#4f46e5" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Starlight sky stars */}
        <circle cx="70" cy="24" r="2.2" fill="#fde047" />
        <circle cx="28" cy="36" r="1.6" fill="#ffffff" />
        <circle cx="112" cy="36" r="1.6" fill="#ffffff" />
        {/* Connecting golden zodiac ribbon */}
        <path d="M40 104 Q70 116 100 104" fill="none" stroke="#fde047" strokeWidth="3" strokeDasharray="3 3" />
        {/* Left Sun Twin (Warm Golden Spirit Fox-Sprite) */}
        <g transform="translate(-2 4)">
          <circle cx="44" cy="72" r="26" fill="#fde68a" opacity="0.35" />
          <path d="M24 134 C24 106 32 94 44 94 C56 94 64 106 64 134 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <path d="M25 60 L21 40 L37 50 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
          <path d="M63 60 L67 40 L51 50 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
          <circle cx="44" cy="70" r="21" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
          <GlossyEye cx={37} cy={69} rx={3.8} ry={4} irisColor="#b45309" mood={mood} />
          <GlossyEye cx={51} cy={69} rx={3.8} ry={4} irisColor="#b45309" mood="cheering" />
          <path d="M40 78 Q44 82 48 78" fill="none" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="44" cy="48" r="4" fill="#fde047" stroke="#b45309" strokeWidth="1" />
        </g>
        {/* Right Moon Twin (Cool Sky-Blue Spirit Bunny-Sprite) */}
        <g transform="translate(2 4)">
          <circle cx="96" cy="72" r="26" fill="#bae6fd" opacity="0.35" />
          <path d="M76 134 C76 106 84 94 96 94 C108 94 116 106 116 134 Z" fill="#0284c7" stroke="#075985" strokeWidth="1.5" />
          <ellipse cx="86" cy="44" rx="5.5" ry="13" transform="rotate(-10 86 44)" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
          <ellipse cx="106" cy="44" rx="5.5" ry="13" transform="rotate(10 106 44)" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
          <circle cx="96" cy="70" r="21" fill="#f0f9ff" stroke="#0369a1" strokeWidth="1.6" />
          <GlossyEye cx={89} cy={69} rx={3.8} ry={4} irisColor="#0369a1" mood={mood} />
          <GlossyEye cx={103} cy={69} rx={3.8} ry={4} irisColor="#0369a1" mood={mood} />
          <path d="M92 78 Q96 82 100 78" fill="none" stroke="#075985" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M93 46 A4 4 0 1 0 99 50 A3 3 0 1 1 93 46 Z" fill="#38bdf8" />
        </g>
      </g>
    </svg>
  )
}

function WestCancerSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Cự Giải">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#cffafe" outerColor="#06b6d4" ringColor="#0891b2" mood={mood} />
      <defs>
        <radialGradient id={id('shell')} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="60%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#9f1239" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Ocean bubbles */}
        <circle cx="70" cy="24" r="4" fill="rgba(255,255,255,0.55)" />
        <circle cx="82" cy="18" r="2.5" fill="rgba(255,255,255,0.45)" />
        {/* 3 pairs of crab walking legs */}
        <path d="M38 96 Q20 98 18 112 M38 104 Q22 110 24 122 M44 112 Q32 120 34 130" fill="none" stroke="#be123c" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M102 96 Q120 98 122 112 M102 104 Q118 110 116 122 M96 112 Q108 120 106 130" fill="none" stroke="#be123c" strokeWidth="4.5" strokeLinecap="round" />
        {/* Raised Crab Arms & Big Snapper Pincer Claws */}
        <path d="M40 78 Q24 68 28 50" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
        <path d="M22 52 C14 40 20 26 30 30 L28 42 L36 30 C44 36 40 50 28 54 Z" fill={`url(#${id('shell')})`} stroke="#881337" strokeWidth="1.6" />
        <path d="M100 78 Q116 68 112 50" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
        <path d="M118 52 C126 40 120 26 110 30 L112 42 L104 30 C96 36 100 50 112 54 Z" fill={`url(#${id('shell')})`} stroke="#881337" strokeWidth="1.6" />
        {/* Eyestalks rising above shell */}
        <line x1="56" y1="68" x2="54" y2="50" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
        <line x1="84" y1="68" x2="86" y2="50" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
        {/* Domed Crab Carapace */}
        <ellipse cx="70" cy="88" rx="35" ry="26" fill={`url(#${id('shell')})`} stroke="#881337" strokeWidth="2" />
        <ellipse cx="62" cy="76" rx="14" ry="5" fill="rgba(255,255,255,0.28)" />
        {/* Coral eyes atop stalks */}
        <circle cx="54" cy="49" r="7.5" fill="#ffffff" stroke="#9f1239" strokeWidth="1.6" />
        <GlossyEye cx={54} cy={49} rx={4.5} ry={4.5} irisColor="#0f172a" mood={mood} />
        <circle cx="86" cy="49" r="7.5" fill="#ffffff" stroke="#9f1239" strokeWidth="1.6" />
        <GlossyEye cx={86} cy={49} rx={4.5} ry={4.5} irisColor="#0f172a" mood={mood} />
        {/* Cheek blush & crab smile */}
        <ellipse cx="52" cy="92" rx="4.5" ry="2.6" fill="#fecdd3" opacity="0.55" />
        <ellipse cx="88" cy="92" rx="4.5" ry="2.6" fill="#fecdd3" opacity="0.55" />
        <path d="M58 92 Q70 100 82 92" fill="none" stroke="#fff1f2" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestLeoSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Sư Tử">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#fef3c7" outerColor="#f59e0b" ringColor="#d97706" mood={mood} />
      <defs>
        <radialGradient id={id('mane')} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="65%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Regal spiky sun-burst lion mane */}
        <path
          d="M70 16 L80 28 L94 20 L98 34 L114 34 L110 49 L124 58 L113 70 L122 84 L106 90 L108 106 L92 104 L85 118 L70 110 L55 118 L48 104 L32 106 L34 90 L18 84 L27 70 L16 58 L30 49 L26 34 L42 34 L46 20 L60 28 Z"
          fill={`url(#${id('mane')})`}
          stroke="#7c2d12"
          strokeWidth="1.6"
        />
        {/* Lion cub chest */}
        <path d="M44 140 C44 114 54 104 70 104 C86 104 96 114 96 140 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
        {/* Rounded lion ears peeking out of mane */}
        <circle cx="41" cy="39" r="9.5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.6" />
        <circle cx="99" cy="39" r="9.5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.6" />
        {/* Sculpted golden feline face */}
        <ellipse cx="70" cy="67" rx="28" ry="27" fill="#fcd34d" stroke="#b45309" strokeWidth="1.8" />
        {/* Cream lion muzzle */}
        <ellipse cx="62" cy="76" rx="9" ry="7" fill="#fffbeb" />
        <ellipse cx="78" cy="76" rx="9" ry="7" fill="#fffbeb" />
        <path d="M65 69 L75 69 L70 75 Z" fill="#9a3412" />
        <path d="M62 79 Q66 83 70 78 Q74 83 78 79" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        {/* Lion whiskers & fierce-cute amber eyes */}
        <path d="M40 72 L55 75 M40 78 L54 78 M100 72 L85 75 M100 78 L86 78" stroke="#92400e" strokeWidth="1.3" strokeLinecap="round" />
        <GlossyEye cx={56} cy={58} rx={5.3} ry={5.5} irisColor="#b45309" mood={mood} />
        <GlossyEye cx={84} cy={58} rx={5.3} ry={5.5} irisColor="#b45309" mood={mood} />
      </g>
    </svg>
  )
}

function WestVirgoSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Xử Nữ">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#ecfdf5" outerColor="#a7f3d0" ringColor="#10b981" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Iridescent fairy wings behind shoulders */}
        <path d="M52 88 C22 64 14 96 36 108 Z" fill="rgba(255,255,255,0.72)" stroke="#34d399" strokeWidth="1.5" />
        <path d="M88 88 C118 64 126 96 104 108 Z" fill="rgba(255,255,255,0.72)" stroke="#34d399" strokeWidth="1.5" />
        {/* Flowing maiden hair silhouette behind */}
        <path d="M36 52 C32 94 34 118 46 132 L94 132 C106 118 108 94 104 52 Z" fill="#065f46" />
        {/* Pastel emerald fairy dress & wheat stalk */}
        <path d="M46 140 C46 110 56 96 70 96 C84 96 94 110 94 140 Z" fill="#10b981" stroke="#047857" strokeWidth="1.6" />
        <path d="M98 134 L112 92 M109 98 L104 94 M107 104 L115 101 M104 112 L99 108" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        {/* Porcelain fairy head */}
        <ellipse cx="70" cy="66" rx="25" ry="26" fill="#fff1e6" stroke="#d4a373" strokeWidth="1.5" />
        {/* Soft parted emerald-brown bangs */}
        <path d="M44 58 C46 36 94 36 96 58 Q82 46 70 54 Q58 46 44 58 Z" fill="#047857" />
        {/* Daisy & golden wheat flower crown */}
        <path d="M48 42 Q70 32 92 42" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <circle cx="52" cy="40" r="4.5" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.2" />
        <circle cx="70" cy="36" r="5" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.2" />
        <circle cx="88" cy="40" r="4.5" fill="#ffffff" stroke="#fbbf24" strokeWidth="1.2" />
        <GlossyEye cx={59} cy={66} rx={4.6} ry={5} irisColor="#059669" mood={mood} />
        <GlossyEye cx={81} cy={66} rx={4.6} ry={5} irisColor="#059669" mood={mood} />
        <ellipse cx="52" cy="75" rx="4" ry="2.2" fill="#fda4af" opacity="0.6" />
        <ellipse cx="88" cy="75" rx="4" ry="2.2" fill="#fda4af" opacity="0.6" />
        <path d="M64 81 Q70 85 76 81" fill="none" stroke="#be185d" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestLibraSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Thiên Bình">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#eef2ff" outerColor="#818cf8" ringColor="#4f46e5" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Athena Snowy Owl body & wings */}
        <path d="M22 114 C24 84 42 78 70 78 C98 78 116 84 118 114 L104 138 L36 138 Z" fill="#c7d2fe" stroke="#4338ca" strokeWidth="1.8" />
        <ellipse cx="70" cy="110" rx="22" ry="24" fill="#eef2ff" />
        {/* Feathered owl ear tufts */}
        <path d="M40 42 L26 24 L54 34 Z" fill="#6366f1" stroke="#312e81" strokeWidth="1.6" />
        <path d="M100 42 L114 24 L86 34 Z" fill="#6366f1" stroke="#312e81" strokeWidth="1.6" />
        {/* Owl round head & heart-shaped white facial disc */}
        <ellipse cx="70" cy="56" rx="30" ry="27" fill="#6366f1" stroke="#312e81" strokeWidth="1.8" />
        <path d="M46 54 C46 40 64 40 70 50 C76 40 94 40 94 54 C94 72 78 79 70 79 C62 79 46 72 46 54 Z" fill="#ffffff" />
        <GlossyEye cx={57} cy={55} rx={5.2} ry={5.4} irisColor="#4338ca" mood={mood} />
        <GlossyEye cx={83} cy={55} rx={5.2} ry={5.4} irisColor="#4338ca" mood={mood} />
        <path d="M66 60 L74 60 L70 68 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
        {/* Gleaming Golden Balance Scales held in front */}
        <line x1="28" y1="100" x2="112" y2="100" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="70" y1="92" x2="70" y2="134" stroke="#fbbf24" strokeWidth="3" />
        <path d="M28 100 L20 116 L36 116 Z" fill="none" stroke="#fde047" strokeWidth="1.4" />
        <path d="M18 116 Q28 124 38 116 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
        <path d="M112 100 L104 116 L120 116 Z" fill="none" stroke="#fde047" strokeWidth="1.4" />
        <path d="M102 116 Q112 124 122 116 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
      </g>
    </svg>
  )
}

function WestScorpioSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bọ Cạp">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#7e22ce" outerColor="#1e1b4b" ringColor="#a855f7" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Segmented Armored Scorpion Tail arching high over its head */}
        <path d="M72 90 C106 84 118 46 98 26 C90 18 76 20 72 28" fill="none" stroke="#9333ea" strokeWidth="10" strokeLinecap="round" />
        <path d="M72 28 L61 24 L69 34 Z" fill="#f43f5e" stroke="#fda4af" strokeWidth="1.2" />
        <circle cx="66" cy="28" r="4" fill="#fb7185" opacity="0.55" />
        {/* Armored Scorpion Thorax & Carapace */}
        <ellipse cx="70" cy="88" rx="28" ry="26" fill="#581c87" stroke="#c084fc" strokeWidth="2" />
        <ellipse cx="70" cy="72" rx="22" ry="18" fill="#6b21a8" stroke="#c084fc" strokeWidth="1.8" />
        {/* Raised Scorpion Armored Claws */}
        <path d="M46 86 Q28 78 26 60" fill="none" stroke="#7e22ce" strokeWidth="6" strokeLinecap="round" />
        <path d="M22 62 C12 50 18 36 28 40 L26 52 L34 40 C42 46 38 60 28 62 Z" fill="#9333ea" stroke="#d8b4fe" strokeWidth="1.5" />
        <path d="M94 86 Q112 78 114 60" fill="none" stroke="#7e22ce" strokeWidth="6" strokeLinecap="round" />
        <path d="M118 62 C128 50 122 36 112 40 L114 52 L106 40 C98 46 102 60 112 62 Z" fill="#9333ea" stroke="#d8b4fe" strokeWidth="1.5" />
        {/* Neon crimson scorpion eyes */}
        <GlossyEye cx={58} cy={70} rx={5} ry={5} irisColor="#f43f5e" mood={mood} />
        <GlossyEye cx={82} cy={70} rx={5} ry={5} irisColor="#f43f5e" mood={mood} />
        <path d="M62 82 L70 86 L78 82" fill="none" stroke="#e9d5ff" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestSagittariusSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Nhân Mã">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#dbeafe" outerColor="#2563eb" ringColor="#1d4ed8" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Starlight Archer Quiver & Royal Indigo Cape */}
        <path d="M40 140 C38 106 50 92 70 92 C90 92 102 106 100 140 Z" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="1.6" />
        {/* Agile Fox-Archer Head & Ponytail */}
        <path d="M84 36 C100 28 112 44 102 64" fill="none" stroke="#f59e0b" strokeWidth="9" strokeLinecap="round" />
        <path d="M46 48 L40 22 L62 34 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="1.6" />
        <path d="M90 48 L96 22 L74 34 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="1.6" />
        <ellipse cx="68" cy="58" rx="26" ry="24" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.6" />
        <GlossyEye cx={57} cy={56} rx={4.8} ry={5} irisColor="#1d4ed8" mood={mood} />
        <GlossyEye cx={79} cy={56} rx={4.8} ry={5} irisColor="#1d4ed8" mood={mood} />
        <path d="M63 69 Q68 74 74 69" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        {/* Golden Drawn Cosmic Longbow & Star Arrow angled across foreground */}
        <path d="M92 40 C114 66 114 102 92 126" fill="none" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="92" y1="40" x2="72" y2="84" stroke="#e0f2fe" strokeWidth="1.4" />
        <line x1="92" y1="126" x2="72" y2="84" stroke="#e0f2fe" strokeWidth="1.4" />
        <line x1="66" y1="84" x2="118" y2="84" stroke="#fef08a" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M114 78 L124 84 L114 90 Z" fill="#fde047" />
      </g>
    </svg>
  )
}

function WestCapricornSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Ma Kết">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#ccfbf1" outerColor="#0f766e" ringColor="#0d9488" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Shimmering Sea-Goat Fish Tail sweeping up left */}
        <path d="M46 116 C22 114 16 92 26 78 C32 86 38 82 38 72 C48 80 50 96 42 104" fill="#14b8a6" stroke="#115e59" strokeWidth="1.8" />
        {/* Slate-charcoal Mountain Goat chest */}
        <path d="M44 138 C44 108 54 96 72 96 C90 96 102 108 102 138 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
        {/* Notched sweeping ibex goat horns */}
        <path d="M58 36 C48 16 28 16 26 28 C34 24 44 28 50 40 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
        <path d="M86 36 C96 16 116 16 118 28 C110 24 100 28 94 40 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
        {/* Goat head & goatee */}
        <path d="M48 46 C48 30 96 30 96 46 C96 72 86 92 72 92 C58 92 48 72 48 46 Z" fill="#475569" stroke="#1e293b" strokeWidth="1.8" />
        <path d="M66 90 L72 103 L78 90 Z" fill="#f1f5f9" />
        <GlossyEye cx={60} cy={58} rx={4.8} ry={5} irisColor="#14b8a6" mood={mood} />
        <GlossyEye cx={84} cy={58} rx={4.8} ry={5} irisColor="#14b8a6" mood={mood} />
        <path d="M66 77 Q72 81 78 77" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestAquariusSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bảo Bình">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#e0f2fe" outerColor="#0284c7" ringColor="#0ea5e9" mood={mood} />
      <defs>
        <linearGradient id={id('dolphin')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Swirling aqua water ribbon & splashes */}
        <path d="M18 112 Q46 94 72 108 T124 100" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="32" cy="40" r="3.5" fill="rgba(255,255,255,0.7)" />
        <circle cx="108" cy="46" r="4" fill="rgba(255,255,255,0.7)" />
        {/* Leaping Sky Dolphin silhouette */}
        <path
          d="M28 96 C26 62 46 32 76 34 C94 35 110 48 112 64 C118 66 122 72 114 75 C106 78 96 76 92 78 C98 92 94 114 72 118 C82 126 94 128 86 134 C74 134 62 126 58 118 C44 118 32 108 28 96 Z"
          fill={`url(#${id('dolphin')})`}
          stroke="#0c4a6e"
          strokeWidth="1.8"
        />
        {/* Dorsal fin */}
        <path d="M58 38 C52 20 66 18 72 34 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="1.6" />
        {/* Pearl dolphin belly */}
        <path d="M46 98 C46 72 64 58 84 62 C88 86 78 108 58 112 Z" fill="#f0f9ff" />
        <GlossyEye cx={86} cy={55} rx={4.8} ry={5} irisColor="#0c4a6e" mood={mood} />
        <path d="M98 69 Q106 72 112 68" fill="none" stroke="#0c4a6e" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WestPiscesSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Song Ngư">
      <StudioBackdrop idBg={id('bg')} idClip={id('clip')} innerColor="#ecfeff" outerColor="#0891b2" ringColor="#06b6d4" mood={mood} />
      <g clipPath={`url(#${id('clip')})`}>
        {/* Subtle water ripples */}
        <circle cx="70" cy="70" r="46" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Top-Right Vermilion-Gold Koi Fish curving clockwise */}
        <path
          d="M42 40 C62 22 96 32 102 62 C104 72 98 84 90 88 C94 98 106 100 100 108 C88 108 80 96 78 88 C74 64 56 54 42 40 Z"
          fill="#fb923c"
          stroke="#c2410c"
          strokeWidth="1.6"
        />
        <circle cx="64" cy="40" r="4" fill="#ffffff" />
        <circle cx="84" cy="46" r="3" fill="#fde047" />
        <GlossyEye cx={52} cy={40} rx={3.5} ry={3.5} irisColor="#7c2d12" mood={mood} />
        {/* Bottom-Left Sky-Cobalt Koi Fish curving counter-clockwise */}
        <path
          d="M98 100 C78 118 44 108 38 78 C36 68 42 56 50 52 C46 42 34 40 40 32 C52 32 60 44 62 52 C66 76 84 86 98 100 Z"
          fill="#38bdf8"
          stroke="#0369a1"
          strokeWidth="1.6"
        />
        <circle cx="76" cy="100" r="4" fill="#ffffff" />
        <circle cx="56" cy="94" r="3" fill="#bae6fd" />
        <GlossyEye cx={88} cy={100} rx={3.5} ry={3.5} irisColor="#0c4a6e" mood={mood} />
      </g>
    </svg>
  )
}

export function ZodiacWestSvgById({ petId, mood, className }: RealisticPetSvgProps & { petId: string }) {
  switch (petId) {
    case 'west-aries':
      return <WestAriesSvg mood={mood} className={className} />
    case 'west-taurus':
      return <WestTaurusSvg mood={mood} className={className} />
    case 'west-gemini':
      return <WestGeminiSvg mood={mood} className={className} />
    case 'west-cancer':
      return <WestCancerSvg mood={mood} className={className} />
    case 'west-leo':
      return <WestLeoSvg mood={mood} className={className} />
    case 'west-virgo':
      return <WestVirgoSvg mood={mood} className={className} />
    case 'west-libra':
      return <WestLibraSvg mood={mood} className={className} />
    case 'west-scorpio':
      return <WestScorpioSvg mood={mood} className={className} />
    case 'west-sagittarius':
      return <WestSagittariusSvg mood={mood} className={className} />
    case 'west-capricorn':
      return <WestCapricornSvg mood={mood} className={className} />
    case 'west-aquarius':
      return <WestAquariusSvg mood={mood} className={className} />
    case 'west-pisces':
    default:
      return <WestPiscesSvg mood={mood} className={className} />
  }
}
