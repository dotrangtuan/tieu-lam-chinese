import { splitPinyinSyllables, TONE_COLOR_CLASSES } from '../utils/pinyinColors'

interface ColoredPinyinProps {
  pinyin: string
  tones?: number[]
  showColors?: boolean
  className?: string
}

export function ColoredPinyin({
  pinyin,
  tones = [],
  showColors = true,
  className = '',
}: ColoredPinyinProps) {
  const syllables = splitPinyinSyllables(pinyin)

  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-1.5 ${className}`}>
      {syllables.map((syl, idx) => {
        const tone = tones[idx]
        const colorClass =
          showColors && tone !== undefined ? TONE_COLOR_CLASSES[tone] || 'text-sky-700' : 'text-sky-700'
        return (
          <span key={`${syl}-${idx}`} className={`font-bold tracking-wide ${colorClass}`}>
            {syl}
          </span>
        )
      })}
    </span>
  )
}
