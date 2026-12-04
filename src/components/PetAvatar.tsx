import { useState } from 'react'
import { getPetById } from '../data/pets'
import type { ThemeId } from '../data/themes'
import { MarvelSvgById } from './petArt/MarvelHeroSvgs'
import { ZodiacCnSvgById } from './petArt/ZodiacCnSvgs'
import { ZodiacWestSvgById } from './petArt/ZodiacWestSvgs'

export type PetMood = 'happy' | 'excited' | 'thinking' | 'sad' | 'cheering'

interface PetAvatarProps {
  petId?: string
  mood?: PetMood
  theme?: ThemeId
  className?: string
}

/**
 * Pets backed by dedicated 3D semi-realistic studio portraits in public/pets/<id>.jpg.
 * All remaining pets render species-distinct anatomical SVG portraits.
 */
const PHOTO_PET_IDS = new Set<string>([
  'tieu-lam',
  'cn-rat',
  'cn-ox',
  'cn-tiger',
  'cn-rabbit',
  'cn-dragon',
  'mv-iron',
  'mv-thor',
  'mv-hulk',
  'mv-groot',
])

const THEME_RING_CLASSES: Record<ThemeId, string> = {
  sky: 'border-sky-300 ring-1 ring-sky-200/80 shadow-sky-200/70',
  christmas: 'border-emerald-400 ring-1 ring-red-300/80 shadow-red-200/70',
  tet: 'border-amber-400 ring-1 ring-red-300/80 shadow-amber-200/70',
  valentine: 'border-rose-400 ring-1 ring-pink-200/80 shadow-pink-200/70',
}

export function PetAvatar({
  petId = 'tieu-lam',
  mood = 'happy',
  theme = 'sky',
  className = 'h-full w-full',
}: PetAvatarProps) {
  const pet = getPetById(petId)
  const [failedPetId, setFailedPetId] = useState<string | null>(null)

  const hasPhoto = PHOTO_PET_IDS.has(pet.id) && failedPetId !== pet.id
  const ringClass =
    pet.id === 'tieu-lam'
      ? THEME_RING_CLASSES[theme]
      : mood === 'cheering' || mood === 'excited'
        ? 'border-amber-300 ring-1 ring-amber-200/80 shadow-amber-200/60'
        : 'border-white/90 ring-1 ring-sky-200/70 shadow-sky-200/50'

  if (hasPhoto) {
    const imgSrc = `${import.meta.env.BASE_URL}pets/${pet.id}.jpg`
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full border-2 bg-sky-50 shadow-md ${ringClass} ${className}`}
      >
        <img
          key={pet.id}
          src={imgSrc}
          alt={pet.name}
          decoding="async"
          onError={() => setFailedPetId(pet.id)}
          className={`h-full w-full object-cover object-center transition-transform duration-300 ${
            mood === 'excited' || mood === 'cheering' ? 'scale-[1.04]' : 'scale-100'
          }`}
        />
      </div>
    )
  }

  if (PHOTO_PET_IDS.has(pet.id) && failedPetId === pet.id) {
    return (
      <div
        role="img"
        aria-label={pet.name}
        className={`flex shrink-0 items-center justify-center rounded-full border-2 bg-gradient-to-br from-sky-50 to-sky-100 text-2xl shadow-md ${ringClass} ${className}`}
      >
        {pet.badgeEmoji}
      </div>
    )
  }

  if (pet.category === 'zodiac-cn') {
    return <ZodiacCnSvgById petId={pet.id} mood={mood} className={className} />
  }

  if (pet.category === 'zodiac-west') {
    return <ZodiacWestSvgById petId={pet.id} mood={mood} className={className} />
  }

  if (pet.category === 'marvel') {
    return <MarvelSvgById petId={pet.id} mood={mood} className={className} />
  }

  return <ZodiacCnSvgById petId="cn-dog" mood={mood} className={className} />
}
