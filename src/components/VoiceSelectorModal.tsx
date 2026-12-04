import { AlertCircle, CheckCircle2, Info, Mic, Sparkles, Volume2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ThemeId } from '../data/themes'
import {
  getAudioStatus,
  getChineseVoices,
  playCuteSfx,
  resolveVoiceConfig,
  speakChinese,
  subscribeAudioStatus,
  VOICE_PRESETS,
  type AudioStatus,
  type ChineseVoiceInfo,
  type VoicePresetId,
} from '../utils/audio'
import { MascotTieuLam } from './MascotTieuLam'

interface VoiceSelectorModalProps {
  open: boolean
  theme: ThemeId
  petId: string
  soundEnabled: boolean
  voicePreset: VoicePresetId
  voiceURI: string | null
  onClose: () => void
  onSelectPreset: (preset: Exclude<VoicePresetId, 'custom'>) => void
  onSelectCustomVoice: (voiceURI: string) => void
}

const SAMPLE_PHRASES = [
  { hanzi: '你好，我是小蓝！', label: 'Chào hỏi: 你好，我是小蓝！' },
  { hanzi: '今天天气真好，我们一起学习吧！', label: 'Câu dài: 今天天气真好...' },
  { hanzi: '谢谢你，明天见！', label: 'Cảm ơn: 谢谢你，明天见！' },
]

export function VoiceSelectorModal({
  open,
  theme,
  petId,
  soundEnabled,
  voicePreset,
  voiceURI,
  onClose,
  onSelectPreset,
  onSelectCustomVoice,
}: VoiceSelectorModalProps) {
  const [voices, setVoices] = useState<ChineseVoiceInfo[]>(() => getChineseVoices())
  const [sampleIdx, setSampleIdx] = useState(0)
  const [showRobotic, setShowRobotic] = useState(false)
  const [audioStatus, setAudioStatus] = useState<AudioStatus>(() => getAudioStatus())

  useEffect(() => {
    if (!open) return
    const unsub = subscribeAudioStatus(setAudioStatus)
    const refresh = () => setVoices(getChineseVoices())
    refresh()
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', refresh)
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose()
      }
      window.addEventListener('keydown', onKeyDown)
      return () => {
        unsub()
        window.speechSynthesis.removeEventListener('voiceschanged', refresh)
        window.removeEventListener('keydown', onKeyDown)
      }
    }
    return () => unsub()
  }, [open, onClose])

  if (!open) return null

  const resolved = resolveVoiceConfig({ preset: voicePreset, voiceURI })
  const naturalVoices = voices.filter((v) => v.quality !== 'robotic')
  const roboticVoices = voices.filter((v) => v.quality === 'robotic')
  const sampleText = SAMPLE_PHRASES[sampleIdx].hanzi

  const genderLabel = (g: ChineseVoiceInfo['gender']) =>
    g === 'female' ? 'Giọng Nữ' : g === 'male' ? 'Giọng Nam' : 'Giọng Chuẩn'

  const handlePreviewPreset = (presetId: Exclude<VoicePresetId, 'custom'>) => {
    playCuteSfx('click', soundEnabled)
    onSelectPreset(presetId)
    speakChinese(sampleText, 0.92, undefined, undefined, { preset: presetId, voiceURI: null })
  }

  const handlePreviewCustom = (uri: string) => {
    playCuteSfx('click', soundEnabled)
    onSelectCustomVoice(uri)
    speakChinese(sampleText, 0.92, undefined, undefined, { preset: 'custom', voiceURI: uri })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-selector-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-sky animate-pop-in relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-white"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/70 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3 py-1 text-xs font-black text-white">
              <Mic className="h-3.5 w-3.5" />
              Chọn Giọng Phát Âm
            </span>
            <h2 id="voice-selector-title" className="text-xs font-extrabold text-sky-800 sm:text-sm">
              Nhiều chất giọng tiếng Trung
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chọn giọng"
            className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
          >
            <span>Đóng</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          <MascotTieuLam
            mood="happy"
            size="sm"
            theme={theme}
            petId={petId}
            message={`Đang dùng giọng: ${resolved.displayLabel}`}
            subMessage={
              resolved.usedPitchFallbackForMale
                ? 'Đã tích hợp âm thanh trực tiếp (hạ tông trầm ấm) để chạy mượt trên mọi trình duyệt 🎧'
                : 'Âm thanh phát trực tiếp từ bộ giọng chuẩn tích hợp — luôn hoạt động kể cả khi trình duyệt không có TTS!'
            }
          />

          {/* Test Sample Phrase Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-sky-700">Câu nghe thử:</span>
              <select
                aria-label="Chọn câu nghe thử"
                value={sampleIdx}
                onChange={(e) => setSampleIdx(Number(e.target.value))}
                className="rounded-xl border border-sky-200 bg-white px-2.5 py-1 text-xs font-bold text-sky-900 outline-none"
              >
                {SAMPLE_PHRASES.map((p, idx) => (
                  <option key={p.hanzi} value={idx}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => speakChinese(sampleText, 0.92)}
              className="btn-sky inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold"
            >
              <Volume2 className={`h-3.5 w-3.5 ${audioStatus.state === 'speaking' ? 'animate-pulse' : ''}`} />
              {audioStatus.state === 'speaking' ? 'Đang phát...' : 'Nghe thử giọng hiện tại'}
            </button>
          </div>

          {audioStatus.state === 'error' && audioStatus.message && (
            <div className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
              <span>{audioStatus.message}</span>
            </div>
          )}

          {/* 4 Quick Voice Presets */}
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wide text-sky-600">
              4 Chất giọng nhanh ✨ (chạm để đổi & nghe ngay)
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {VOICE_PRESETS.map((preset) => {
                const active = voicePreset === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePreviewPreset(preset.id)}
                    className={`flex items-start justify-between gap-2 rounded-2xl border-2 p-3.5 text-left transition-all ${
                      active
                        ? 'border-sky-500 border-b-4 bg-sky-50 shadow-sm'
                        : 'btn-cloud'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-black text-sky-900">
                        <span>{preset.emoji}</span>
                        <span>{preset.name}</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold leading-snug text-sky-700">
                        {preset.description}
                      </p>
                    </div>
                    {active && <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-500" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Specific Device / Browser Voices */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wide text-sky-600">
                Giọng tiếng Trung có sẵn trên trình duyệt/máy ({naturalVoices.length})
              </span>
              {roboticVoices.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowRobotic((s) => !s)}
                  className="text-[11px] font-bold text-sky-500 underline hover:text-sky-700"
                >
                  {showRobotic ? 'Ẩn giọng cổ điển' : `Hiện ${roboticVoices.length} giọng cổ điển`}
                </button>
              )}
            </div>

            {naturalVoices.length === 0 && !showRobotic ? (
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs font-bold text-sky-700">
                Trình duyệt chưa báo cáo danh sách giọng chi tiết — web sẽ dùng giọng `zh-CN` mặc định của hệ thống.
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {(showRobotic ? voices : naturalVoices).map((item) => {
                  const isSelected =
                    (voicePreset === 'custom' && voiceURI === item.voiceURI) ||
                    (voicePreset !== 'custom' && resolved.voiceInfo?.voiceURI === item.voiceURI)

                  return (
                    <button
                      key={item.voiceURI}
                      type="button"
                      onClick={() => handlePreviewCustom(item.voiceURI)}
                      className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-left transition ${
                        isSelected
                          ? 'border-sky-500 bg-sky-100/80 text-sky-950'
                          : 'border-sky-100 bg-white text-sky-900 hover:border-sky-300 hover:bg-sky-50/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs font-black">{item.name}</span>
                          {item.quality === 'natural' && (
                            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                              <Sparkles className="h-2.5 w-2.5" />
                              Tự nhiên
                            </span>
                          )}
                          {item.quality === 'robotic' && (
                            <span className="shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                              Cổ điển
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-[11px] font-bold text-sky-600">
                          {genderLabel(item.gender)} • {item.regionLabel}
                        </div>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-sky-500" />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Helpful Tip for Ultra-Natural Voices */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs font-semibold leading-relaxed text-amber-900">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <span className="font-black">Mẹo nghe giọng AI siêu mượt miễn phí: </span>
                Trình duyệt <strong>Microsoft Edge</strong> có sẵn hàng loạt giọng AI Neural miễn phí như{' '}
                <em>Xiaoxiao (nữ)</em>, <em>Yunxi (nam)</em>, <em>Xiaoyi (nữ trẻ)</em> nghe tự nhiên như người bản xứ.
                Nếu bạn dùng <strong>macOS (Chrome/Safari)</strong>, có thể vào{' '}
                <em>System Settings → Accessibility → Spoken Content → System Voice</em> để tải thêm giọng tiếng Trung chất lượng cao (<em>Siri / Tingting Nâng cao</em>).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
