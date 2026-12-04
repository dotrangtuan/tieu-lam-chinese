import { GlossyEye, StudioBackdrop } from './petSvgHelpers'
import { useSvgIds } from './useSvgIds'
import type { RealisticPetSvgProps } from './useSvgIds'

export function CnSnakeSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Rắn Ngọc">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#d1fae5"
        outerColor="#6ee7b7"
        ringColor="#10b981"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('scales')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="52%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <linearGradient id={id('belly')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Coiled S-shaped snake body */}
        <path
          d="M24 128 C18 108 32 95 66 96 C100 97 118 108 112 126 C108 138 30 140 24 128 Z"
          fill={`url(#${id('scales')})`}
          stroke="#064e3b"
          strokeWidth="2"
        />
        {/* Segmented ventral belly plates */}
        <path
          d="M36 122 C42 108 98 108 104 124 C86 130 52 130 36 122 Z"
          fill={`url(#${id('belly')})`}
          stroke="#ca8a04"
          strokeWidth="1.2"
        />
        <path d="M46 116 L94 116 M42 121 L98 121" stroke="#eab308" strokeWidth="1.2" opacity="0.7" />
        {/* Neck */}
        <path
          d="M52 104 C50 86 58 72 70 72 C82 72 90 86 88 104 Z"
          fill={`url(#${id('scales')})`}
          stroke="#064e3b"
          strokeWidth="2"
        />
        {/* Lucky red & gold charm collar */}
        <path d="M53 96 Q70 103 87 96" fill="none" stroke="#dc2626" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="70" cy="103" r="4.8" fill="#fbbf24" stroke="#b45309" strokeWidth="1.2" />
        {/* Sculpted Viper Head (diamond-oval snout, distinct from round bear!) */}
        <path
          d="M36 58 C34 40 50 28 70 28 C90 28 106 40 104 58 C102 72 86 80 70 80 C54 80 38 72 36 58 Z"
          fill={`url(#${id('scales')})`}
          stroke="#064e3b"
          strokeWidth="2"
        />
        {/* Forehead jade crest pattern & scale highlights */}
        <path d="M54 36 Q70 43 86 36" fill="none" stroke="#a7f3d0" strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />
        <ellipse cx="52" cy="54" rx="11" ry="8" fill="#6ee7b7" opacity="0.35" />
        <ellipse cx="88" cy="54" rx="11" ry="8" fill="#6ee7b7" opacity="0.35" />
        {/* Golden amber slit-pupil reptile eyes */}
        <GlossyEye cx={54} cy={52} rx={6.2} ry={6.5} irisColor="#f59e0b" mood={mood} slitPupil />
        <GlossyEye cx={86} cy={52} rx={6.2} ry={6.5} irisColor="#f59e0b" mood={mood} slitPupil />
        {/* Nostrils & gentle mouth */}
        <circle cx="64" cy="63" r="1.4" fill="#064e3b" />
        <circle cx="76" cy="63" r="1.4" fill="#064e3b" />
        <path d="M58 69 Q70 74 82 69" fill="none" stroke="#064e3b" strokeWidth="1.8" strokeLinecap="round" />
        {/* Pink forked tongue */}
        <path d="M70 72 L70 83 L66 87 M70 83 L74 87" fill="none" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function CnHorseSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Ngựa Phi">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#fef3c7"
        outerColor="#fed7aa"
        ringColor="#f59e0b"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('coat')} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={id('mane')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#290f02" />
        </linearGradient>
        <linearGradient id={id('muzzle')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d6a76c" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Flowing dark chestnut mane cascading down the neck */}
        <path
          d="M84 26 C104 34 114 64 110 104 C102 100 94 112 88 124 L62 120 L74 34 Z"
          fill={`url(#${id('mane')})`}
        />
        {/* Arched equine neck & chest */}
        <path
          d="M36 140 C38 102 48 80 54 68 L90 76 C96 96 100 118 104 140 Z"
          fill={`url(#${id('coat')})`}
          stroke="#451a03"
          strokeWidth="2"
        />
        {/* Leather bridle strap & golden horseshoe medallion */}
        <path d="M45 104 Q72 114 96 102" fill="none" stroke="#451a03" strokeWidth="5" />
        <path d="M65 113 C65 121 76 121 76 113" fill="none" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        {/* Pointed horse ears */}
        <path d="M48 38 L42 15 L60 28 Z" fill={`url(#${id('coat')})`} stroke="#451a03" strokeWidth="2" strokeLinejoin="round" />
        <path d="M47 34 L45 20 L55 28 Z" fill="#fed7aa" />
        <path d="M84 36 L94 14 L74 26 Z" fill={`url(#${id('coat')})`} stroke="#451a03" strokeWidth="2" strokeLinejoin="round" />
        <path d="M82 32 L90 19 L77 26 Z" fill="#fed7aa" />
        {/* Elongated 3/4 Horse Head & Muzzle (authentic equine profile!) */}
        <path
          d="M46 34 C54 24 78 24 88 38 C93 48 86 64 80 76 C75 88 64 95 52 93 C40 90 36 78 40 66 C43 56 42 42 46 34 Z"
          fill={`url(#${id('coat')})`}
          stroke="#451a03"
          strokeWidth="2"
        />
        {/* Soft pale muzzle & white horse blaze up forehead */}
        <path
          d="M62 32 C66 44 58 62 56 72 L46 72 C48 58 55 44 62 32 Z"
          fill="#fffbeb"
          opacity="0.92"
        />
        <ellipse cx="56" cy="81" rx="16" ry="12" fill={`url(#${id('muzzle')})`} stroke="#78350f" strokeWidth="1.4" />
        {/* Forelock tuft */}
        <path d="M62 24 Q72 34 65 44 Q58 34 62 24 Z" fill={`url(#${id('mane')})`} />
        {/* Nostrils & horse smile */}
        <ellipse cx="49" cy="79" rx="2.6" ry="3.4" transform="rotate(-15 49 79)" fill="#451a03" />
        <ellipse cx="62" cy="80" rx="2.4" ry="3.2" transform="rotate(15 62 80)" fill="#451a03" />
        <path d="M47 87 Q56 91 64 87" fill="none" stroke="#451a03" strokeWidth="1.8" strokeLinecap="round" />
        {/* Warm chestnut equine eyes */}
        <GlossyEye cx={52} cy={52} rx={5.2} ry={5.6} irisColor="#451a03" mood={mood} />
        <GlossyEye cx={76} cy={53} rx={5} ry={5.4} irisColor="#451a03" mood={mood} />
      </g>
    </svg>
  )
}

export function CnGoatSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Dê Mây">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#f0fdf4"
        outerColor="#bae6fd"
        ringColor="#38bdf8"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('wool')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id={id('horn')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e7d3b0" />
          <stop offset="100%" stopColor="#a17b50" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Fluffy cloud-wool chest & shoulders */}
        <path
          d="M28 140 C26 114 40 96 70 96 C100 96 114 114 112 140 Z"
          fill={`url(#${id('wool')})`}
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
        {/* Drooping wide goat ears extending outward */}
        <path d="M38 52 C18 54 14 74 26 82 C34 86 42 74 42 62 Z" fill="#fef3c7" stroke="#b49a78" strokeWidth="1.8" />
        <path d="M102 52 C122 54 126 74 114 82 C106 86 98 74 98 62 Z" fill="#fef3c7" stroke="#b49a78" strokeWidth="1.8" />
        {/* Ridged curving goat horns */}
        <path d="M54 34 C46 14 30 16 28 30 C36 26 44 28 48 40 Z" fill={`url(#${id('horn')})`} stroke="#785a3a" strokeWidth="1.6" />
        <path d="M86 34 C94 14 110 16 112 30 C104 26 96 28 92 40 Z" fill={`url(#${id('horn')})`} stroke="#785a3a" strokeWidth="1.6" />
        {/* Narrower oval goat head */}
        <path
          d="M42 46 C42 30 98 30 98 46 C100 66 90 92 70 94 C50 92 40 66 42 46 Z"
          fill="#fefce8"
          stroke="#b49a78"
          strokeWidth="1.8"
        />
        {/* Curly cloud-wool forehead crest */}
        <path
          d="M42 42 Q48 28 58 34 Q68 25 78 34 Q90 28 96 42 Q84 48 70 46 Q54 48 42 42 Z"
          fill={`url(#${id('wool')})`}
          stroke="#cbd5e1"
          strokeWidth="1.4"
        />
        {/* Little goat beard tuft */}
        <path d="M64 92 L70 105 L76 92 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
        {/* Cute pale goat eyes & Y-shaped pink snout */}
        <GlossyEye cx={55} cy={59} rx={5.2} ry={5.3} irisColor="#ca8a04" mood={mood} />
        <GlossyEye cx={85} cy={59} rx={5.2} ry={5.3} irisColor="#ca8a04" mood={mood} />
        <path d="M65 73 Q70 78 75 73" fill="none" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M70 76 L70 83 M64 85 Q70 88 76 85" fill="none" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
        {/* Mint ribbon collar with lucky clover bell */}
        <path d="M48 102 Q70 112 92 102" fill="none" stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="70" cy="110" r="4.5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.2" />
      </g>
    </svg>
  )
}

export function CnMonkeySvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Khỉ Vàng">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#fef9c3"
        outerColor="#93c5fd"
        ringColor="#f59e0b"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('fur')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id={id('skin')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fdba74" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Curled golden monkey tail rising behind right shoulder */}
        <path
          d="M95 124 C122 118 128 94 114 84 C105 78 98 86 105 93"
          fill="none"
          stroke={`url(#${id('fur')})`}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Fuzzy monkey shoulders */}
        <path d="M36 140 C36 108 50 94 70 94 C90 94 104 108 104 140 Z" fill={`url(#${id('fur')})`} stroke="#78350f" strokeWidth="1.8" />
        <ellipse cx="70" cy="122" rx="18" ry="18" fill={`url(#${id('skin')})`} />
        {/* Large protruding rounded side ears */}
        <circle cx="30" cy="58" r="14" fill={`url(#${id('fur')})`} stroke="#78350f" strokeWidth="1.8" />
        <circle cx="30" cy="58" r="8.5" fill={`url(#${id('skin')})`} />
        <circle cx="110" cy="58" r="14" fill={`url(#${id('fur')})`} stroke="#78350f" strokeWidth="1.8" />
        <circle cx="110" cy="58" r="8.5" fill={`url(#${id('skin')})`} />
        {/* Round primate head + spiky hair tuft */}
        <ellipse cx="70" cy="60" rx="34" ry="31" fill={`url(#${id('fur')})`} stroke="#78350f" strokeWidth="1.8" />
        <path d="M62 30 Q70 16 78 30 Q74 26 70 31 Q66 26 62 30 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.4" />
        {/* Iconic heart-shaped monkey face mask */}
        <path
          d="M44 54 C44 39 58 37 70 46 C82 37 96 39 96 54 C96 72 86 88 70 88 C54 88 44 72 44 54 Z"
          fill={`url(#${id('skin')})`}
        />
        {/* Monkey eyes & protruding wide smile */}
        <GlossyEye cx={57} cy={55} rx={5.4} ry={5.7} irisColor="#451a03" mood={mood} />
        <GlossyEye cx={83} cy={55} rx={5.4} ry={5.7} irisColor="#451a03" mood={mood} />
        <ellipse cx="48" cy="66" rx="5" ry="2.8" fill="#fb7185" opacity="0.45" />
        <ellipse cx="92" cy="66" rx="5" ry="2.8" fill="#fb7185" opacity="0.45" />
        <path d="M66 64 Q67 66 68 64 M72 64 Q73 66 74 64" fill="none" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M58 74 Q70 83 82 74" fill="none" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
        {/* Tiny golden peach scarf */}
        <path d="M48 97 Q70 107 92 97" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function CnRoosterSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Gà Trống">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#fef3c7"
        outerColor="#bae6fd"
        ringColor="#f97316"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('plumage')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
        <linearGradient id={id('comb')} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Iridescent teal-emerald sickle tail feathers behind shoulder */}
        <path d="M88 94 C118 68 128 84 114 112" fill="none" stroke="#0d9488" strokeWidth="9" strokeLinecap="round" />
        <path d="M90 102 C122 86 130 104 112 126" fill="none" stroke="#0369a1" strokeWidth="8" strokeLinecap="round" />
        {/* Feathered chest & scalloped golden neck hackles */}
        <path
          d="M32 140 C30 104 44 82 70 82 C96 82 108 104 106 140 Z"
          fill={`url(#${id('plumage')})`}
          stroke="#d97706"
          strokeWidth="1.8"
        />
        <path
          d="M46 88 Q54 96 62 88 Q70 96 78 88 Q86 96 94 88"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Crimson 3-lobe scalloped rooster comb on top */}
        <path
          d="M52 36 C48 20 62 15 66 28 C70 14 84 16 82 30 C92 22 98 32 88 42 Z"
          fill={`url(#${id('comb')})`}
          stroke="#991b1b"
          strokeWidth="1.6"
        />
        {/* Oval bird head */}
        <ellipse cx="70" cy="60" rx="28" ry="26" fill={`url(#${id('plumage')})`} stroke="#d97706" strokeWidth="1.8" />
        {/* Twin red wattles under chin */}
        <path d="M62 76 C58 90 68 92 70 80 C72 92 82 90 78 76 Z" fill={`url(#${id('comb')})`} stroke="#991b1b" strokeWidth="1.4" />
        {/* Crisp golden triangular rooster beak */}
        <path d="M61 63 L70 58 L79 63 L70 75 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M62 63 Q70 67 78 63" fill="none" stroke="#92400e" strokeWidth="1.4" />
        {/* Sharp bird eyes */}
        <GlossyEye cx={54} cy={55} rx={5.2} ry={5.4} irisColor="#1e293b" mood={mood} />
        <GlossyEye cx={86} cy={55} rx={5.2} ry={5.4} irisColor="#1e293b" mood={mood} />
        <ellipse cx="47" cy="64" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.4" />
        <ellipse cx="93" cy="64" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.4" />
      </g>
    </svg>
  )
}

export function CnDogSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Cún Shiba">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#fef3c7"
        outerColor="#bae6fd"
        ringColor="#f59e0b"
        mood={mood}
      />
      <defs>
        <linearGradient id={id('shiba')} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Wagging curled Shiba tail peeking right */}
        <path d="M98 118 C118 112 122 88 106 86 C96 85 96 98 103 101" fill="none" stroke="#f59e0b" strokeWidth="9" strokeLinecap="round" />
        {/* Chest with white urajiro bib */}
        <path d="M36 140 C36 106 50 92 70 92 C90 92 104 106 104 140 Z" fill={`url(#${id('shiba')})`} stroke="#9a3412" strokeWidth="1.8" />
        <path d="M52 100 C56 124 84 124 88 100 Z" fill="#fffbeb" />
        {/* Red Shiba bandana/collar & golden bell */}
        <path d="M46 98 Q70 110 94 98" fill="none" stroke="#ef4444" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="70" cy="107" r="4.8" fill="#fde047" stroke="#b45309" strokeWidth="1.3" />
        {/* Erect pointed triangular Shiba ears */}
        <path d="M36 52 L28 18 L56 36 Z" fill={`url(#${id('shiba')})`} stroke="#9a3412" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M38 46 L34 25 L50 38 Z" fill="#fef3c7" />
        <path d="M104 52 L112 18 L84 36 Z" fill={`url(#${id('shiba')})`} stroke="#9a3412" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M102 46 L106 25 L90 38 Z" fill="#fef3c7" />
        {/* Plush chubby canine cheeks & dome */}
        <path
          d="M34 62 C34 38 50 30 70 30 C90 30 106 38 106 62 C108 78 92 92 70 92 C48 92 32 78 34 62 Z"
          fill={`url(#${id('shiba')})`}
          stroke="#9a3412"
          strokeWidth="1.8"
        />
        {/* White Shiba Urajiro cheek/muzzle marking */}
        <path
          d="M36 66 C44 62 56 64 70 58 C84 64 96 62 104 66 C104 82 88 92 70 92 C52 92 36 82 36 66 Z"
          fill="#fffbeb"
        />
        {/* Characteristic cream Shiba eyebrow dots */}
        <ellipse cx="55" cy="44" rx="4.2" ry="2.6" fill="#fef3c7" />
        <ellipse cx="85" cy="44" rx="4.2" ry="2.6" fill="#fef3c7" />
        {/* Puppy eyes, glossy black nose & happy tongue */}
        <GlossyEye cx={54} cy={55} rx={5.3} ry={5.5} irisColor="#451a03" mood={mood} />
        <GlossyEye cx={86} cy={55} rx={5.3} ry={5.5} irisColor="#451a03" mood={mood} />
        <ellipse cx="70" cy="65" rx="6.2" ry="4.5" fill="#1e293b" />
        <ellipse cx="68.5" cy="63.5" rx="2.2" ry="1.1" fill="rgba(255,255,255,0.65)" />
        <path d="M62 73 Q66 77 70 72 Q74 77 78 73" fill="none" stroke="#451a03" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M66 74 C66 83 74 83 74 74 Z" fill="#fb7185" />
      </g>
    </svg>
  )
}

export function CnPigSvg({ mood = 'happy', className = '' }: RealisticPetSvgProps) {
  const id = useSvgIds()
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Bé Heo Hồng">
      <StudioBackdrop
        idBg={id('bg')}
        idClip={id('clip')}
        innerColor="#ffe4e6"
        outerColor="#bae6fd"
        ringColor="#f472b6"
        mood={mood}
      />
      <defs>
        <radialGradient id={id('skin')} cx="45%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#fbcfe8" />
          <stop offset="70%" stopColor="#f9a8d4" />
          <stop offset="100%" stopColor="#ec4899" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id('clip')})`}>
        {/* Curly little pig tail on right */}
        <path d="M102 120 C116 116 120 102 110 100 C104 99 104 108 112 108" fill="none" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
        {/* Plump piglet body & front hooves */}
        <path d="M30 140 C30 104 46 92 70 92 C94 92 110 104 110 140 Z" fill={`url(#${id('skin')})`} stroke="#be185d" strokeWidth="1.8" />
        <ellipse cx="52" cy="126" rx="7" ry="10" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.4" />
        <ellipse cx="88" cy="126" rx="7" ry="10" fill="#fbcfe8" stroke="#be185d" strokeWidth="1.4" />
        {/* Folded triangular pig ears */}
        <path d="M36 48 C22 36 28 20 48 30 L50 42 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M104 48 C118 36 112 20 92 30 L90 42 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Wide oval pig head */}
        <ellipse cx="70" cy="62" rx="37" ry="32" fill={`url(#${id('skin')})`} stroke="#be185d" strokeWidth="1.8" />
        {/* Prominent glossy pig snout disk */}
        <ellipse cx="70" cy="69" rx="16" ry="11.5" fill="#f472b6" stroke="#be185d" strokeWidth="1.8" />
        <ellipse cx="64.5" cy="68.5" rx="2.7" ry="4" fill="#831843" />
        <ellipse cx="75.5" cy="68.5" rx="2.7" ry="4" fill="#831843" />
        <ellipse cx="66" cy="62" rx="6" ry="2" fill="rgba(255,255,255,0.45)" />
        {/* Eyes & happy smile */}
        <GlossyEye cx={50} cy={54} rx={5.2} ry={5.4} irisColor="#4a044e" mood={mood} />
        <GlossyEye cx={90} cy={54} rx={5.2} ry={5.4} irisColor="#4a044e" mood={mood} />
        <path d="M58 84 Q70 90 82 84" fill="none" stroke="#9d174d" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function ZodiacCnSvgById({ petId, mood, className }: RealisticPetSvgProps & { petId: string }) {
  switch (petId) {
    case 'cn-snake':
      return <CnSnakeSvg mood={mood} className={className} />
    case 'cn-horse':
      return <CnHorseSvg mood={mood} className={className} />
    case 'cn-goat':
      return <CnGoatSvg mood={mood} className={className} />
    case 'cn-monkey':
      return <CnMonkeySvg mood={mood} className={className} />
    case 'cn-rooster':
      return <CnRoosterSvg mood={mood} className={className} />
    case 'cn-dog':
      return <CnDogSvg mood={mood} className={className} />
    case 'cn-pig':
    default:
      return <CnPigSvg mood={mood} className={className} />
  }
}
