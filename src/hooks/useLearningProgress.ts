import { useCallback, useEffect, useState } from 'react'

export interface LearningProgress {
  xp: number
  dailyXp: number
  streak: number
  lastActiveDate: string
  masteredIds: string[]
  favoriteIds: string[]
  writtenIds: string[]
  soundEnabled: boolean
  showToneColors: boolean
}

const STORAGE_KEY = 'tieu-lam-chinese-progress-v1'

function getTodayDateStr(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getYesterdayDateStr(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const DEFAULT_PROGRESS: LearningProgress = {
  xp: 0,
  dailyXp: 0,
  streak: 1,
  lastActiveDate: getTodayDateStr(),
  masteredIds: [],
  favoriteIds: [],
  writtenIds: [],
  soundEnabled: true,
  showToneColors: true,
}

function loadInitialProgress(): LearningProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<LearningProgress>
    const today = getTodayDateStr()
    const yesterday = getYesterdayDateStr()

    let streak = parsed.streak ?? 1
    let dailyXp = parsed.dailyXp ?? 0
    if (parsed.lastActiveDate !== today) {
      dailyXp = 0
      if (parsed.lastActiveDate === yesterday) {
        streak = streak + 1
      } else if (parsed.lastActiveDate) {
        streak = 1
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streak,
      dailyXp,
      lastActiveDate: today,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : [],
      writtenIds: Array.isArray(parsed.writtenIds) ? parsed.writtenIds : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export const DAILY_XP_GOAL = 100

export function getLevelInfo(xp: number) {
  const titles = [
    'Mây Nhỏ Tập Sự',
    'Gấu Mây Chăm Chỉ',
    'Sao Trời Xanh Biếc',
    'Sứ Giả Hán Ngữ',
    'Học Bá Thiên Thanh',
  ]
  const xpPerLevel = 120
  const level = Math.floor(xp / xpPerLevel) + 1
  const currentLevelXp = xp % xpPerLevel
  const title = titles[Math.min(level - 1, titles.length - 1)]
  return {
    level,
    title,
    currentLevelXp,
    xpPerLevel,
    percent: Math.round((currentLevelXp / xpPerLevel) * 100),
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(loadInitialProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors
    }
  }, [progress])

  const addXp = useCallback((amount: number) => {
    if (amount <= 0) return
    const today = getTodayDateStr()
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      dailyXp: (prev.lastActiveDate === today ? prev.dailyXp : 0) + amount,
      lastActiveDate: today,
    }))
  }, [])

  const toggleMastered = useCallback((wordId: string, forceState?: boolean) => {
    setProgress((prev) => {
      const exists = prev.masteredIds.includes(wordId)
      const shouldAdd = forceState !== undefined ? forceState : !exists
      if (shouldAdd && !exists) {
        return {
          ...prev,
          masteredIds: [...prev.masteredIds, wordId],
        }
      }
      if (!shouldAdd && exists) {
        return {
          ...prev,
          masteredIds: prev.masteredIds.filter((id) => id !== wordId),
        }
      }
      return prev
    })
  }, [])

  const toggleFavorite = useCallback((wordId: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteIds.includes(wordId)
      return {
        ...prev,
        favoriteIds: exists
          ? prev.favoriteIds.filter((id) => id !== wordId)
          : [...prev.favoriteIds, wordId],
      }
    })
  }, [])

  const markWritten = useCallback((wordId: string) => {
    setProgress((prev) => {
      if (prev.writtenIds.includes(wordId)) return prev
      return {
        ...prev,
        writtenIds: [...prev.writtenIds, wordId],
      }
    })
  }, [])

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
  }, [])

  const toggleToneColors = useCallback(() => {
    setProgress((prev) => ({ ...prev, showToneColors: !prev.showToneColors }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      lastActiveDate: getTodayDateStr(),
    })
  }, [])

  return {
    progress,
    addXp,
    toggleMastered,
    toggleFavorite,
    markWritten,
    toggleSound,
    toggleToneColors,
    resetProgress,
  }
}
