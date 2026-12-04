import { Volume2, Snail } from 'lucide-react'
import { useState } from 'react'
import { speakChinese } from '../utils/audio'

interface SpeakButtonProps {
  text: string
  rate?: number
  label?: string
  slow?: boolean
  size?: 'sm' | 'md'
  variant?: 'sky' | 'cloud'
  className?: string
}

export function SpeakButton({
  text,
  rate,
  label,
  slow = false,
  size = 'md',
  variant = 'cloud',
  className = '',
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false)

  const effectiveRate = rate ?? (slow ? 0.65 : 0.92)

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation()
    speakChinese(
      text,
      effectiveRate,
      () => setSpeaking(true),
      () => setSpeaking(false)
    )
  }

  const sizeClass =
    size === 'sm' ? 'px-2.5 py-1.5 text-xs rounded-xl gap-1' : 'px-3.5 py-2 text-sm rounded-2xl gap-1.5'

  const variantClass =
    variant === 'sky'
      ? 'btn-sky'
      : 'btn-cloud'

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title={slow ? 'Nghe chậm (0.65x)' : 'Nghe phát âm chuẩn'}
      className={`inline-flex items-center justify-center font-bold ${sizeClass} ${variantClass} ${
        speaking ? 'ring-4 ring-sky-300/60' : ''
      } ${className}`}
    >
      {slow ? (
        <Snail className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      ) : (
        <Volume2
          className={`${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} ${
            speaking ? 'animate-pulse' : ''
          }`}
        />
      )}
      {label && <span>{label}</span>}
    </button>
  )
}
