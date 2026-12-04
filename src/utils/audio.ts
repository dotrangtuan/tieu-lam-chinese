// Web Speech API (Natural Chinese voice ranking & multi-voice presets) + Cute Web Audio SFX

export type VoicePresetId = 'auto-female' | 'cute-female' | 'warm-male' | 'taiwan-soft' | 'custom'

export interface VoicePresetMeta {
  id: Exclude<VoicePresetId, 'custom'>
  name: string
  emoji: string
  description: string
  genderHint: 'female' | 'male'
}

export const VOICE_PRESETS: VoicePresetMeta[] = [
  {
    id: 'auto-female',
    name: 'Nữ Tự Nhiên',
    emoji: '🌸',
    description: 'Ưu tiên giọng nữ phổ thông rõ ràng, tự nhiên nhất trên thiết bị',
    genderHint: 'female',
  },
  {
    id: 'cute-female',
    name: 'Tiểu Lam Dễ Thương',
    emoji: '☁️',
    description: 'Giọng nữ trẻ trung, tông cao nhẹ nhàng dễ thương',
    genderHint: 'female',
  },
  {
    id: 'warm-male',
    name: 'Nam Trầm Ấm',
    emoji: '🎧',
    description: 'Ưu tiên giọng nam phổ thông (hoặc hạ tông trầm ấm nếu máy chưa cài giọng nam)',
    genderHint: 'male',
  },
  {
    id: 'taiwan-soft',
    name: 'Đài Loan Ngọt Ngào',
    emoji: '🧋',
    description: 'Giọng phổ thông Đài Loan nhẹ nhàng, mềm mại',
    genderHint: 'female',
  },
]

export interface ChineseVoiceInfo {
  voice: SpeechSynthesisVoice
  voiceURI: string
  name: string
  lang: string
  gender: 'female' | 'male' | 'unknown'
  regionLabel: string
  quality: 'natural' | 'standard' | 'robotic'
  score: number
}

interface AudioPreferences {
  preset: VoicePresetId
  voiceURI: string | null
}

let currentAudioPrefs: AudioPreferences = {
  preset: 'auto-female',
  voiceURI: null,
}

export function setAudioPreferences(prefs: AudioPreferences) {
  currentAudioPrefs = prefs
}

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export type SfxType = 'click' | 'correct' | 'wrong' | 'flip' | 'levelup'

export function playCuteSfx(type: SfxType, enabled: boolean) {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  const playTone = (
    freq: number,
    startTime: number,
    duration: number,
    wave: OscillatorType = 'sine',
    volume = 0.09
  ) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = wave
    osc.frequency.setValueAtTime(freq, startTime)
    gain.gain.setValueAtTime(0.001, startTime)
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(startTime)
    osc.stop(startTime + duration + 0.02)
  }

  switch (type) {
    case 'click':
      playTone(680, now, 0.07, 'sine', 0.05)
      break
    case 'flip':
      playTone(520, now, 0.08, 'triangle', 0.06)
      playTone(760, now + 0.04, 0.09, 'sine', 0.05)
      break
    case 'correct':
      playTone(523.25, now, 0.14, 'sine', 0.09)
      playTone(659.25, now + 0.08, 0.14, 'sine', 0.09)
      playTone(783.99, now + 0.16, 0.24, 'sine', 0.1)
      break
    case 'wrong':
      playTone(320, now, 0.16, 'triangle', 0.07)
      playTone(255, now + 0.11, 0.22, 'triangle', 0.07)
      break
    case 'levelup':
      playTone(523.25, now, 0.12, 'sine', 0.09)
      playTone(659.25, now + 0.09, 0.12, 'sine', 0.09)
      playTone(783.99, now + 0.18, 0.14, 'sine', 0.09)
      playTone(1046.5, now + 0.27, 0.32, 'sine', 0.11)
      break
  }
}

// Apple Eloquence legacy voices sound very robotic and precede "Tingting" alphabetically
const ROBOTIC_VOICE_PATTERNS = [
  'eddy',
  'flo',
  'grandma',
  'grandpa',
  'reed',
  'rocko',
  'sandy',
  'shelley',
]

const FEMALE_VOICE_PATTERNS = [
  'xiaoxiao',
  'xiaoyi',
  'xiaoshuang',
  'xiaochen',
  'xiaohan',
  'xiaomeng',
  'xiaomo',
  'xiaoqiu',
  'xiaorui',
  'xiaoxuan',
  'xiaoyan',
  'xiaoyou',
  'hsiaochen',
  'hsiaoyu',
  'tingting',
  'ting-ting',
  'huihui',
  'yaoyao',
  'meijia',
  'mei-jia',
  'sinji',
  'sin-ji',
  'lili',
  'google 普通话',
  'google 國語',
  'flo',
  'grandma',
  'sandy',
  'shelley',
]

const MALE_VOICE_PATTERNS = [
  'yunxi',
  'yunjian',
  'yunyang',
  'yunfeng',
  'yunhao',
  'yunxia',
  'yunye',
  'yunze',
  'yunjhe',
  'kangkang',
  'danny',
  'zhiyu',
  'wanlung',
  'eddy',
  'grandpa',
  'reed',
  'rocko',
]

function detectRegionLabel(lang: string): string {
  const norm = lang.toLowerCase().replace('_', '-')
  if (norm.includes('tw') || norm.includes('hant')) return 'Đài Loan (zh-TW)'
  if (norm.includes('hk') || norm.includes('yue')) return 'Hồng Kông (zh-HK)'
  return 'Phổ thông (zh-CN)'
}

function classifyVoice(v: SpeechSynthesisVoice): ChineseVoiceInfo {
  const lower = v.name.toLowerCase()
  const normLang = v.lang.toLowerCase().replace('_', '-')

  const isRobotic = ROBOTIC_VOICE_PATTERNS.some((p) => lower.includes(p))
  const isNatural =
    lower.includes('natural') ||
    lower.includes('online') ||
    lower.includes('neural') ||
    lower.includes('siri') ||
    lower.includes('enhanced') ||
    lower.includes('premium') ||
    lower.includes('google')

  let gender: 'female' | 'male' | 'unknown' = 'unknown'
  if (FEMALE_VOICE_PATTERNS.some((p) => lower.includes(p))) {
    gender = 'female'
  } else if (MALE_VOICE_PATTERNS.some((p) => lower.includes(p))) {
    gender = 'male'
  }

  let score = 0
  if (isRobotic) score -= 200
  if (isNatural) score += 100
  if (lower.includes('xiaoxiao') || lower.includes('yunxi') || lower.includes('xiaoyi')) score += 30
  if (lower.includes('tingting') || lower.includes('ting-ting')) score += 40
  if (lower.includes('meijia') || lower.includes('mei-jia')) score += 35
  if (normLang === 'zh-cn' || normLang.startsWith('zh-hans')) score += 25
  else if (normLang === 'zh-tw') score += 10

  return {
    voice: v,
    voiceURI: v.voiceURI,
    name: v.name,
    lang: v.lang,
    gender,
    regionLabel: detectRegionLabel(v.lang),
    quality: isRobotic ? 'robotic' : isNatural ? 'natural' : 'standard',
    score,
  }
}

export function getChineseVoices(): ChineseVoiceInfo[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return []
  const voices = window.speechSynthesis.getVoices()
  return voices
    .filter((v) => {
      const l = v.lang.toLowerCase().replace('_', '-')
      return l.startsWith('zh') || l.startsWith('cmn')
    })
    .map(classifyVoice)
    .sort((a, b) => b.score - a.score)
}

export interface ResolvedVoiceConfig {
  voiceInfo: ChineseVoiceInfo | null
  pitch: number
  rateMultiplier: number
  usedPitchFallbackForMale: boolean
}

export function resolveVoiceConfig(prefs: AudioPreferences = currentAudioPrefs): ResolvedVoiceConfig {
  const all = getChineseVoices()
  if (all.length === 0) {
    return {
      voiceInfo: null,
      pitch: 1.0,
      rateMultiplier: 1.0,
      usedPitchFallbackForMale: false,
    }
  }

  // If user chose an explicit voice URI
  if (prefs.preset === 'custom' && prefs.voiceURI) {
    const exact = all.find((v) => v.voiceURI === prefs.voiceURI)
    if (exact) {
      return {
        voiceInfo: exact,
        pitch: 1.0,
        rateMultiplier: 1.0,
        usedPitchFallbackForMale: false,
      }
    }
  }

  const nonRobotic = all.filter((v) => v.quality !== 'robotic')
  const pool = nonRobotic.length > 0 ? nonRobotic : all
  const mandarinPool = pool.filter((v) => {
    const l = v.lang.toLowerCase().replace('_', '-')
    return l.includes('cn') || l.includes('hans') || l === 'zh'
  })
  const cnOrAll = mandarinPool.length > 0 ? mandarinPool : pool

  if (prefs.preset === 'taiwan-soft') {
    const tw = pool.find((v) => v.lang.toLowerCase().replace('_', '-').includes('tw'))
    return {
      voiceInfo: tw || cnOrAll[0],
      pitch: 1.02,
      rateMultiplier: 0.98,
      usedPitchFallbackForMale: false,
    }
  }

  if (prefs.preset === 'warm-male') {
    const nativeMale = cnOrAll.find((v) => v.gender === 'male') || pool.find((v) => v.gender === 'male')
    if (nativeMale) {
      return {
        voiceInfo: nativeMale,
        pitch: 0.98,
        rateMultiplier: 0.98,
        usedPitchFallbackForMale: false,
      }
    }
    // Graceful pitch-down fallback when OS lacks a non-robotic male Chinese voice
    return {
      voiceInfo: cnOrAll[0],
      pitch: 0.78,
      rateMultiplier: 0.95,
      usedPitchFallbackForMale: true,
    }
  }

  if (prefs.preset === 'cute-female') {
    const cute =
      cnOrAll.find((v) => v.name.toLowerCase().includes('xiaoyi') || v.name.toLowerCase().includes('xiaoshuang')) ||
      cnOrAll.find((v) => v.gender === 'female') ||
      cnOrAll[0]
    return {
      voiceInfo: cute,
      pitch: 1.14,
      rateMultiplier: 1.02,
      usedPitchFallbackForMale: false,
    }
  }

  // Default: 'auto-female'
  const female = cnOrAll.find((v) => v.gender === 'female') || cnOrAll[0]
  return {
    voiceInfo: female,
    pitch: 1.0,
    rateMultiplier: 1.0,
    usedPitchFallbackForMale: false,
  }
}

export function speakChinese(
  text: string,
  rate = 0.92,
  onStart?: () => void,
  onEnd?: () => void,
  overridePrefs?: AudioPreferences
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.()
    return false
  }

  try {
    window.speechSynthesis.cancel()
    const resolved = resolveVoiceConfig(overridePrefs ?? currentAudioPrefs)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = resolved.voiceInfo?.lang || 'zh-CN'
    utterance.rate = Math.max(0.55, Math.min(1.4, rate * resolved.rateMultiplier))
    utterance.pitch = resolved.pitch

    if (resolved.voiceInfo) {
      utterance.voice = resolved.voiceInfo.voice
    }

    utterance.onstart = () => onStart?.()
    utterance.onend = () => onEnd?.()
    utterance.onerror = () => onEnd?.()

    window.speechSynthesis.speak(utterance)
    return true
  } catch {
    onEnd?.()
    return false
  }
}
