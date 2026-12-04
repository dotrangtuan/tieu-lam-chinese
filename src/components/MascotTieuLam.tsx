import { useState } from 'react'
import { getPetById } from '../data/pets'
import type { ThemeId } from '../data/themes'
import { PetAvatar, type PetMood } from './PetAvatar'

export type MascotMood = PetMood

interface MascotTieuLamProps {
  mood?: MascotMood
  size?: 'sm' | 'md' | 'lg'
  theme?: ThemeId
  petId?: string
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

export function MascotTieuLam({
  mood = 'happy',
  size = 'md',
  theme = 'sky',
  petId = 'tieu-lam',
  message,
  subMessage,
  onClick,
  className = '',
}: MascotTieuLamProps) {
  const [hopping, setHopping] = useState(false)
  const pet = getPetById(petId)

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
        title={`Nhấn vào ${pet.name} để nhận cổ vũ nhé!`}
        className={`group relative shrink-0 rounded-full focus:outline-none ${SIZE_MAP[size]} ${
          hopping ? 'animate-happy-hop' : 'animate-float-slow'
        }`}
      >
        <span
          className="absolute inset-1 rounded-full blur-md transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${pet.hoodColor}88` }}
        />
        <PetAvatar petId={pet.id} mood={mood} theme={theme} className="relative h-full w-full" />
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
