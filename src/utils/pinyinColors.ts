export const TONE_COLOR_CLASSES: Record<number, string> = {
  1: 'text-sky-600',
  2: 'text-emerald-600',
  3: 'text-violet-600',
  4: 'text-rose-500',
  0: 'text-slate-500',
}

export const TONE_BADGE_CLASSES: Record<number, string> = {
  1: 'bg-sky-100 text-sky-700 border-sky-200',
  2: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  3: 'bg-violet-100 text-violet-700 border-violet-200',
  4: 'bg-rose-100 text-rose-700 border-rose-200',
  0: 'bg-slate-100 text-slate-600 border-slate-200',
}

export const TONE_LABELS: Record<number, string> = {
  1: 'Thanh 1 (ā)',
  2: 'Thanh 2 (á)',
  3: 'Thanh 3 (ǎ)',
  4: 'Thanh 4 (à)',
  0: 'Thanh nhẹ',
}

export function splitPinyinSyllables(pinyin: string): string[] {
  return pinyin.trim().split(/\s+/)
}
