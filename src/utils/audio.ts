// Multi-engine Chinese Audio: Bundled Tingting/Meijia AAC clips + Web Speech API + Web Audio SFX
import { AUDIO_TEXT_IDS } from '../data/audioManifest'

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
    description: 'Giọng nữ phổ thông Tingting rõ ràng, tự nhiên trên mọi trình duyệt',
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
    description: 'Giọng nam AI (nếu trình duyệt có) hoặc tông trầm ấm dễ nghe',
    genderHint: 'male',
  },
  {
    id: 'taiwan-soft',
    name: 'Đài Loan Ngọt Ngào',
    emoji: '🧋',
    description: 'Giọng nữ Đài Loan Meijia mềm mại, nhẹ nhàng',
    genderHint: 'female',
  },
]

export interface ChineseVoiceInfo {
  voice: SpeechSynthesisVoice
  voiceURI: string
  name: string
  lang: string
  localService: boolean
  gender: 'female' | 'male' | 'unknown'
  regionLabel: string
  quality: 'natural' | 'standard' | 'robotic'
  score: number
}

export interface AudioStatus {
  state: 'idle' | 'speaking' | 'error'
  engine?: 'bundled' | 'speech'
  voiceName?: string
  message?: string
}

interface AudioPreferences {
  preset: VoicePresetId
  voiceURI: string | null
}

let currentAudioPrefs: AudioPreferences = {
  preset: 'auto-female',
  voiceURI: null,
}

let activeUtterance: SpeechSynthesisUtterance | null = null
let activeAudioEl: HTMLAudioElement | null = null
let pendingSpeakTimer: number | null = null
let stallWatchTimer: number | null = null
let intentionalCancel = false
let webSpeechUnavailable = false

const failedVoiceURIs = new Set<string>()

let lastAudioStatus: AudioStatus = { state: 'idle' }
const statusListeners = new Set<(status: AudioStatus) => void>()

function updateAudioStatus(next: AudioStatus) {
  lastAudioStatus = next
  statusListeners.forEach((cb) => cb(next))
}

export function getAudioStatus(): AudioStatus {
  return lastAudioStatus
}

export function subscribeAudioStatus(cb: (status: AudioStatus) => void): () => void {
  statusListeners.add(cb)
  return () => statusListeners.delete(cb)
}

export function setAudioPreferences(prefs: AudioPreferences) {
  currentAudioPrefs = prefs
}

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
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
  } catch {
    return null
  }
}

export type SfxType = 'click' | 'correct' | 'wrong' | 'flip' | 'levelup'

export function playCuteSfx(type: SfxType, enabled: boolean) {
  if (!enabled) return
  try {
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
  } catch {
    // Ignore audio context errors so speech playback is never blocked
  }
}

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

function normalizeBcp47(lang: string): string {
  const cleaned = lang.trim().replace(/_/g, '-')
  if (!cleaned || cleaned.toLowerCase() === 'zh') return 'zh-CN'
  return cleaned
}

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
  if (v.localService) score += 15
  if (lower.includes('xiaoxiao') || lower.includes('yunxi') || lower.includes('xiaoyi')) score += 30
  if (lower.includes('tingting') || lower.includes('ting-ting')) score += 45
  if (lower.includes('meijia') || lower.includes('mei-jia')) score += 35
  if (normLang === 'zh-cn' || normLang.startsWith('zh-hans')) score += 25
  else if (normLang === 'zh-tw') score += 10

  return {
    voice: v,
    voiceURI: v.voiceURI,
    name: v.name,
    lang: v.lang,
    localService: v.localService,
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
  bundledFolder: 'tingting' | 'meijia'
  displayLabel: string
}

export function resolveVoiceConfig(prefs: AudioPreferences = currentAudioPrefs): ResolvedVoiceConfig {
  const all = getChineseVoices()
  const nonRobotic = all.filter((v) => v.quality !== 'robotic')
  const pool = nonRobotic.length > 0 ? nonRobotic : all
  const mandarinPool = pool.filter((v) => {
    const l = v.lang.toLowerCase().replace('_', '-')
    return l.includes('cn') || l.includes('hans') || l === 'zh'
  })
  const cnOrAll = mandarinPool.length > 0 ? mandarinPool : pool

  if (prefs.preset === 'custom' && prefs.voiceURI) {
    const exact = all.find((v) => v.voiceURI === prefs.voiceURI)
    if (exact) {
      const isTw = exact.lang.toLowerCase().replace('_', '-').includes('tw')
      return {
        voiceInfo: exact,
        pitch: 1.0,
        rateMultiplier: 1.0,
        usedPitchFallbackForMale: false,
        bundledFolder: isTw ? 'meijia' : 'tingting',
        displayLabel: `${exact.name} (${exact.regionLabel})`,
      }
    }
  }

  if (prefs.preset === 'taiwan-soft') {
    const tw = pool.find((v) => v.lang.toLowerCase().replace('_', '-').includes('tw')) || null
    return {
      voiceInfo: tw || cnOrAll[0] || null,
      pitch: 1.02,
      rateMultiplier: 0.98,
      usedPitchFallbackForMale: false,
      bundledFolder: 'meijia',
      displayLabel: tw ? `${tw.name} (Giọng Nữ • Đài Loan zh-TW)` : 'Meijia (Giọng Nữ • Đài Loan zh-TW)',
    }
  }

  if (prefs.preset === 'warm-male') {
    const nativeMale = cnOrAll.find((v) => v.gender === 'male') || pool.find((v) => v.gender === 'male') || null
    if (nativeMale) {
      return {
        voiceInfo: nativeMale,
        pitch: 0.98,
        rateMultiplier: 0.98,
        usedPitchFallbackForMale: false,
        bundledFolder: 'tingting',
        displayLabel: `${nativeMale.name} (Giọng Nam • ${nativeMale.regionLabel})`,
      }
    }
    return {
      voiceInfo: cnOrAll[0] || null,
      pitch: 0.84,
      rateMultiplier: 0.9,
      usedPitchFallbackForMale: true,
      bundledFolder: 'tingting',
      displayLabel: 'Giọng Nam Trầm Ấm (tông trầm từ giọng Phổ thông)',
    }
  }

  if (prefs.preset === 'cute-female') {
    const cute =
      cnOrAll.find(
        (v) => v.name.toLowerCase().includes('xiaoyi') || v.name.toLowerCase().includes('xiaoshuang')
      ) ||
      cnOrAll.find((v) => v.gender === 'female') ||
      cnOrAll[0] ||
      null
    return {
      voiceInfo: cute,
      pitch: 1.12,
      rateMultiplier: 1.04,
      usedPitchFallbackForMale: false,
      bundledFolder: 'tingting',
      displayLabel: cute
        ? `${cute.name} (Tiểu Lam Dễ Thương • ${cute.regionLabel})`
        : 'Tingting (Tiểu Lam Dễ Thương • zh-CN)',
    }
  }

  // Default: 'auto-female'
  const female = cnOrAll.find((v) => v.gender === 'female') || cnOrAll[0] || null
  return {
    voiceInfo: female,
    pitch: 1.0,
    rateMultiplier: 1.0,
    usedPitchFallbackForMale: false,
    bundledFolder: 'tingting',
    displayLabel: female
      ? `${female.name} (Giọng Nữ • ${female.regionLabel})`
      : 'Tingting (Giọng Nữ • Phổ thông zh-CN)',
  }
}

function stopCurrentPlayback() {
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer)
    pendingSpeakTimer = null
  }
  if (stallWatchTimer !== null) {
    window.clearTimeout(stallWatchTimer)
    stallWatchTimer = null
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause()
      activeAudioEl.currentTime = 0
    } catch {
      // ignore
    }
    activeAudioEl = null
  }
}

function getBundledClipUrl(text: string, folder: 'tingting' | 'meijia'): string | null {
  const id = AUDIO_TEXT_IDS[text.trim()]
  if (!id) return null
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}audio/${folder}/${id}.m4a`
}

function playBundledAudio(
  text: string,
  rate: number,
  prefs: AudioPreferences,
  resolved: ResolvedVoiceConfig,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  const url = getBundledClipUrl(text, resolved.bundledFolder)
  if (!url) return false

  try {
    const audio = new Audio(url)
    activeAudioEl = audio

    const isSlow = rate < 0.82
    let playbackRate = rate
    let preservePitch = true

    if (!isSlow) {
      if (prefs.preset === 'warm-male') {
        preservePitch = false
        playbackRate = 0.86
      } else if (prefs.preset === 'cute-female') {
        preservePitch = false
        playbackRate = 1.08
      } else {
        playbackRate = Math.min(1.15, Math.max(0.85, rate / 0.92))
      }
    } else {
      preservePitch = true
      playbackRate = Math.max(0.65, rate)
    }

    audio.playbackRate = playbackRate
    audio.preservesPitch = preservePitch
    ;(audio as unknown as { webkitPreservesPitch?: boolean }).webkitPreservesPitch = preservePitch

    let finished = false
    const done = () => {
      if (finished) return
      finished = true
      if (activeAudioEl === audio) {
        activeAudioEl = null
      }
      onEnd?.()
    }

    audio.onplay = () => {
      updateAudioStatus({
        state: 'speaking',
        engine: 'bundled',
        voiceName: resolved.displayLabel,
      })
      onStart?.()
    }

    audio.onended = () => {
      updateAudioStatus({
        state: 'idle',
        engine: 'bundled',
        voiceName: resolved.displayLabel,
      })
      done()
    }

    audio.onerror = () => {
      updateAudioStatus({
        state: 'error',
        message: 'Không thể phát file âm thanh tích hợp trên trình duyệt này.',
      })
      done()
    }

    const playPromise = audio.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        updateAudioStatus({
          state: 'error',
          message: 'Trình duyệt đang chặn tự động phát âm thanh — hãy bấm lại vào nút Loa.',
        })
        done()
      })
    }
    return true
  } catch {
    return false
  }
}

export function speakChinese(
  text: string,
  rate = 0.92,
  onStart?: () => void,
  onEnd?: () => void,
  overridePrefs?: AudioPreferences
): boolean {
  if (typeof window === 'undefined') {
    onEnd?.()
    return false
  }

  stopCurrentPlayback()
  const prefs = overridePrefs ?? currentAudioPrefs
  const resolved = resolveVoiceConfig(prefs)
  const hasBundled = Boolean(getBundledClipUrl(text, resolved.bundledFolder))

  // Prefer bundled Tingting/Meijia .m4a clips when Web Speech is unavailable or when using standard presets
  // unless browser provides a cloud Neural voice (e.g. Edge Xiaoxiao/Yunxi, Chrome Google)
  const hasNeuralWebSpeech =
    resolved.voiceInfo?.quality === 'natural' &&
    !failedVoiceURIs.has(resolved.voiceInfo.voiceURI) &&
    !webSpeechUnavailable

  const shouldTryWebSpeechFirst =
    'speechSynthesis' in window &&
    !webSpeechUnavailable &&
    (prefs.preset === 'custom'
      ? resolved.voiceInfo !== null && !failedVoiceURIs.has(resolved.voiceInfo.voiceURI)
      : hasNeuralWebSpeech || !hasBundled)

  if (!shouldTryWebSpeechFirst && hasBundled) {
    return playBundledAudio(text, rate, prefs, resolved, onStart, onEnd)
  }

  if (!('speechSynthesis' in window)) {
    if (hasBundled) {
      return playBundledAudio(text, rate, prefs, resolved, onStart, onEnd)
    }
    updateAudioStatus({
      state: 'error',
      message: 'Trình duyệt không hỗ trợ phát âm tiếng Trung.',
    })
    onEnd?.()
    return false
  }

  try {
    const synth = window.speechSynthesis

    const runUtterance = (voiceInfo: ChineseVoiceInfo | null, allowBundledFallback: boolean) => {
      intentionalCancel = false
      const label = voiceInfo ? voiceInfo.name : 'Browser Default (zh-CN)'
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = voiceInfo ? normalizeBcp47(voiceInfo.lang) : 'zh-CN'
      utterance.rate = Math.max(0.55, Math.min(1.4, rate * resolved.rateMultiplier))
      utterance.pitch = resolved.pitch
      if (voiceInfo) {
        utterance.voice = voiceInfo.voice
      }

      activeUtterance = utterance
      let started = false
      let settled = false

      const finish = () => {
        if (settled) return
        settled = true
        if (stallWatchTimer !== null) {
          window.clearTimeout(stallWatchTimer)
          stallWatchTimer = null
        }
        if (activeUtterance === utterance) {
          activeUtterance = null
        }
        onEnd?.()
      }

      const handleFailure = (reason: string) => {
        if (settled) return
        settled = true
        if (stallWatchTimer !== null) {
          window.clearTimeout(stallWatchTimer)
          stallWatchTimer = null
        }
        if (voiceInfo) {
          failedVoiceURIs.add(voiceInfo.voiceURI)
        }
        if (reason === 'ended-before-start' || reason === 'timeout') {
          webSpeechUnavailable = true
        }
        if (activeUtterance === utterance) {
          activeUtterance = null
        }

        if (allowBundledFallback && hasBundled) {
          playBundledAudio(text, rate, prefs, resolved, onStart, onEnd)
          return
        }

        updateAudioStatus({
          state: 'error',
          voiceName: label,
          message: `Không phát được giọng trình duyệt (${reason}).`,
        })
        onEnd?.()
      }

      utterance.onstart = () => {
        started = true
        if (stallWatchTimer !== null) {
          window.clearTimeout(stallWatchTimer)
          stallWatchTimer = null
        }
        updateAudioStatus({
          state: 'speaking',
          engine: 'speech',
          voiceName: label,
        })
        onStart?.()
      }

      utterance.onend = () => {
        if (!started) {
          handleFailure('ended-before-start')
          return
        }
        updateAudioStatus({
          state: 'idle',
          engine: 'speech',
          voiceName: label,
        })
        finish()
      }

      utterance.onerror = (ev) => {
        const errCode = ev.error || 'unknown'
        if (intentionalCancel && (errCode === 'canceled' || errCode === 'interrupted')) {
          finish()
          return
        }
        handleFailure(errCode)
      }

      if (synth.paused) {
        synth.resume()
      }

      stallWatchTimer = window.setTimeout(() => {
        stallWatchTimer = null
        if (!started && !settled) {
          handleFailure('timeout')
        }
      }, 900)

      synth.speak(utterance)
    }

    const needsCancel = synth.speaking || synth.pending
    if (needsCancel) {
      intentionalCancel = true
      synth.cancel()
      pendingSpeakTimer = window.setTimeout(() => {
        pendingSpeakTimer = null
        runUtterance(resolved.voiceInfo, true)
      }, 65)
    } else {
      runUtterance(resolved.voiceInfo, true)
    }

    return true
  } catch {
    if (hasBundled) {
      return playBundledAudio(text, rate, prefs, resolved, onStart, onEnd)
    }
    onEnd?.()
    return false
  }
}
