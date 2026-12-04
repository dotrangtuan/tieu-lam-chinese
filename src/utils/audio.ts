// Web Speech API + Cute Web Audio Sound Effects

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
      playTone(523.25, now, 0.14, 'sine', 0.09) // C5
      playTone(659.25, now + 0.08, 0.14, 'sine', 0.09) // E5
      playTone(783.99, now + 0.16, 0.24, 'sine', 0.1) // G5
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

export function pickChineseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return null

  return (
    voices.find((v) => v.lang === 'zh-CN' && v.localService) ||
    voices.find((v) => v.lang === 'zh-CN') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh-hans')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ||
    null
  )
}

export function speakChinese(
  text: string,
  rate = 0.92,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.()
    return false
  }

  try {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = rate
    utterance.pitch = 1.05

    const voice = pickChineseVoice()
    if (voice) {
      utterance.voice = voice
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
