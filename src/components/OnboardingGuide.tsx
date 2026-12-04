import {
  BookHeart,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Flame,
  Gamepad2,
  Mic,
  Music,
  PenTool,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ThemeId } from '../data/themes'
import { playCuteSfx, speakChinese, VOICE_PRESETS, type VoicePresetId } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import type { AppTab } from './HomeView'
import { MascotTieuLam, type MascotMood } from './MascotTieuLam'
import { SpeakButton } from './SpeakButton'
import { ThemeSwitcher } from './ThemeSwitcher'

interface OnboardingGuideProps {
  open: boolean
  theme: ThemeId
  petId: string
  soundEnabled: boolean
  voicePreset: VoicePresetId
  onClose: () => void
  onChangeTheme: (theme: ThemeId) => void
  onSelectVoicePreset: (preset: Exclude<VoicePresetId, 'custom'>) => void
  onOpenVoiceSelector: () => void
  onStartTab: (tab: AppTab, topicId?: string) => void
}

const TOTAL_STEPS = 4

const STEP_MASCOT: { mood: MascotMood; message: string; subMessage: string }[] = [
  {
    mood: 'happy',
    message: 'Chào bạn mới! Mình là Tiểu Lam, bạn đồng hành học tiếng Trung của bạn nè~',
    subMessage: 'Chỉ mất 30 giây xem qua cách học siêu dễ trên web nhé!',
  },
  {
    mood: 'thinking',
    message: 'Trang web có 5 góc học tập nhỏ nhắn nhưng siêu đầy đủ!',
    subMessage: 'Bạn có thể học theo thứ tự hoặc chọn góc mình thích bất cứ lúc nào.',
  },
  {
    mood: 'excited',
    message: 'Màu chữ Pinyin là gợi ý 4 thanh điệu — và bạn còn đổi được nhiều chất giọng nữa!',
    subMessage: 'Thử bấm chọn giọng & nghe mẫu ngay bên dưới nhé~',
  },
  {
    mood: 'cheering',
    message: 'Xong rồi! Bạn thích học trong không khí nào nhất hôm nay?',
    subMessage: 'Đổi giao diện bất kỳ lúc nào ở góc trên hoặc trang chủ nha!',
  },
]

const TONE_LEGEND = [
  { tone: 1, label: 'Thanh 1 (ā)', desc: 'Ngang cao đều', cls: 'tone-color-1 bg-sky-50 border-sky-200' },
  { tone: 2, label: 'Thanh 2 (á)', desc: 'Đi lên như dấu sắc', cls: 'tone-color-2 bg-emerald-50 border-emerald-200' },
  { tone: 3, label: 'Thanh 3 (ǎ)', desc: 'Trầm xuống rồi lên', cls: 'tone-color-3 bg-violet-50 border-violet-200' },
  { tone: 4, label: 'Thanh 4 (à)', desc: 'Giáng mạnh dứt khoát', cls: 'tone-color-4 bg-rose-50 border-rose-200' },
]

const LEARNING_MODES: {
  tab: AppTab
  title: string
  desc: string
  icon: typeof BookOpen
}[] = [
  {
    tab: 'flashcards',
    title: 'Thẻ nhớ 3D (Flashcards)',
    desc: 'Chạm để lật thẻ, nghe phát âm chuẩn/chậm, xem âm Hán-Việt & mẹo nhớ chữ.',
    icon: BookOpen,
  },
  {
    tab: 'quiz',
    title: 'Trò chơi & Kiểm tra',
    desc: 'Luyện nghe chọn đáp án và mini-game Ghép Đôi Mây Xanh tích điểm XP.',
    icon: Gamepad2,
  },
  {
    tab: 'writing',
    title: 'Tập viết chữ Hán',
    desc: 'Vẽ theo nét mẫu mờ trên lưới ô vuông 米字格 và xem 6 quy tắc viết chuẩn.',
    icon: PenTool,
  },
  {
    tab: 'pinyin',
    title: 'Phát âm Pinyin & 4 Thanh',
    desc: 'Xem biểu đồ thanh điệu, luyện tai nghe và bấm bảng Thanh mẫu / Vận mẫu.',
    icon: Music,
  },
  {
    tab: 'notebook',
    title: 'Sổ tay từ vựng',
    desc: 'Tìm kiếm toàn bộ 72 từ vựng, lưu từ yêu thích và theo dõi tiến độ.',
    icon: BookHeart,
  },
]

export function OnboardingGuide({
  open,
  theme,
  petId,
  soundEnabled,
  voicePreset,
  onClose,
  onChangeTheme,
  onSelectVoicePreset,
  onOpenVoiceSelector,
  onStartTab,
}: OnboardingGuideProps) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const mascot = STEP_MASCOT[step]

  const goStep = (next: number) => {
    playCuteSfx('click', soundEnabled)
    setStep(Math.max(0, Math.min(TOTAL_STEPS - 1, next)))
  }

  const handleFinish = (tab?: AppTab) => {
    playCuteSfx('levelup', soundEnabled)
    onClose()
    if (tab) {
      onStartTab(tab)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-guide-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-sky animate-pop-in relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-white"
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/70 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1 text-xs font-black text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Hướng dẫn nhanh
            </span>
            <span id="onboarding-guide-title" className="text-xs font-extrabold text-sky-700">
              Bước {step + 1} / {TOTAL_STEPS}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playCuteSfx('click', soundEnabled)
              onClose()
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
          >
            <span>Bỏ qua</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Step Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
          <MascotTieuLam
            mood={mascot.mood}
            size="sm"
            theme={theme}
            petId={petId}
            message={mascot.message}
            subMessage={mascot.subMessage}
          />

          {/* STEP 1: Welcome & Quick Overview */}
          {step === 0 && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-4 text-center">
                  <div className="text-2xl">📚</div>
                  <div className="mt-1.5 text-sm font-black text-sky-900">7 Chủ đề • 72 Từ</div>
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    Từ chào hỏi, đồ ăn tới lễ hội, có sẵn âm Hán-Việt & mẹo nhớ.
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-4 text-center">
                  <div className="text-2xl">🔊</div>
                  <div className="mt-1.5 text-sm font-black text-sky-900">Nghe & Tập viết</div>
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    Phát âm giọng chuẩn/chậm và luyện viết chữ Hán ngay trên màn hình.
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-amber-100 bg-amber-50/70 p-4 text-center">
                  <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-500">
                    <Flame className="h-5 w-5 fill-amber-400" />
                  </div>
                  <div className="mt-1.5 text-sm font-black text-sky-900">Tích XP mỗi ngày</div>
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    Mục tiêu 100 XP/ngày. Tiến độ tự động lưu ngay trên trình duyệt!
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-200 bg-white px-4 py-3 text-xs font-bold text-sky-800 space-y-1">
                <div>
                  💡 <span className="font-black">Gợi ý bắt đầu:</span> Nếu bạn mới tinh, hãy ghé qua tab{' '}
                  <strong className="text-sky-600">Phát âm</strong> 2 phút trước, rồi lật{' '}
                  <strong className="text-sky-600">Thẻ nhớ</strong> chủ đề <em>Chào hỏi & Làm quen</em> nhé!
                </div>
                <div>
                  🐾 <span className="font-black">Thú cưng & Cộng đồng:</span> Bấm biểu tượng{' '}
                  <strong>🐾</strong> để chọn 33 Pet (12 Con Giáp, Cung Hoàng Đạo, Marvel) và bấm{' '}
                  <strong>🟢 đang học / Chat</strong> để vào Chat Tổng & Chat Riêng với bạn bè!
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: 5 Learning Modes */}
          {step === 1 && (
            <div className="grid gap-2.5">
              {LEARNING_MODES.map((m) => {
                const Icon = m.icon
                return (
                  <div
                    key={m.tab}
                    className="flex items-center justify-between gap-3 rounded-2xl border-2 border-sky-100 bg-sky-50/55 px-3.5 py-2.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-sky-900">{m.title}</div>
                        <div className="text-xs font-semibold text-sky-700">{m.desc}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFinish(m.tab)}
                      className="shrink-0 rounded-xl border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
                    >
                      Mở →
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* STEP 3: Tone Colors & Try Audio */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-sky-600">
                    Ví dụ tương tác — bấm để nghe thử
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-hanzi)] text-4xl font-black text-sky-950">
                      你好
                    </span>
                    <ColoredPinyin pinyin="nǐ hǎo" tones={[3, 3]} showColors className="text-xl" />
                    <span className="text-sm font-extrabold text-sky-800">= Xin chào</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <SpeakButton text="你好" variant="sky" label="Nghe chuẩn" />
                  <SpeakButton text="你好" slow variant="cloud" label="Đọc chậm" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {TONE_LEGEND.map((item) => (
                  <div
                    key={item.tone}
                    className={`rounded-2xl border-2 px-3 py-2 ${item.cls}`}
                  >
                    <div className="text-xs font-black sm:text-sm">{item.label}</div>
                    <div className="text-[11px] font-bold text-slate-700">{item.desc}</div>
                  </div>
                ))}
              </div>

              {/* How to change voice + Live Quick Voice Picker */}
              <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-900">
                    <Mic className="h-3.5 w-3.5 text-sky-500" />
                    Cách đổi giọng đọc (thử ngay tại đây):
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSfx('click', soundEnabled)
                      onClose()
                      onOpenVoiceSelector()
                    }}
                    className="rounded-xl border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-sky-700 hover:bg-sky-50"
                  >
                    Mở bảng giọng đầy đủ 🎙️
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {VOICE_PRESETS.map((preset) => {
                    const active = voicePreset === preset.id
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          playCuteSfx('click', soundEnabled)
                          onSelectVoicePreset(preset.id)
                          speakChinese('你好，我是小蓝！', 0.92, undefined, undefined, {
                            preset: preset.id,
                            voiceURI: null,
                          })
                        }}
                        className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition ${
                          active ? 'btn-sky' : 'btn-cloud'
                        }`}
                      >
                        <span>{preset.emoji}</span>
                        <span>{preset.name}</span>
                      </button>
                    )
                  })}
                </div>

                <p className="text-[11px] font-bold leading-relaxed text-sky-700">
                  Mọi lúc đang học, chỉ cần bấm biểu tượng <strong>Micro (🎙️)</strong> trên thanh trên cùng,
                  nút <strong>Giọng</strong> ở Trang chủ hoặc <strong>Đổi giọng</strong> trong Thẻ nhớ / Phát âm / Sổ tay để đổi giữa giọng nữ, giọng dễ thương, giọng nam trầm ấm hoặc giọng Đài Loan.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: Theme Picker & Launch */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wide text-sky-700">
                  Thử đổi giao diện ngay tại đây ✨
                </div>
                <ThemeSwitcher
                  theme={theme}
                  soundEnabled={soundEnabled}
                  onChangeTheme={onChangeTheme}
                  variant="pills"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleFinish('flashcards')}
                  className="btn-sky flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold"
                >
                  <BookOpen className="h-4 w-4" />
                  Học Thẻ Nhớ Ngay!
                </button>
                <button
                  type="button"
                  onClick={() => handleFinish('home')}
                  className="btn-cloud flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold"
                >
                  Khám phá Trang Chủ ☁️
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Footer */}
        <div className="flex items-center justify-between border-t border-sky-100 bg-white px-5 py-3.5 sm:px-7">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => goStep(step - 1)}
            className="btn-cloud inline-flex items-center gap-1 rounded-2xl px-3.5 py-2 text-xs font-extrabold disabled:opacity-40 sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            Trước
          </button>

          {/* Step Dots */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Các bước hướng dẫn">
            {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Bước ${idx + 1}`}
                onClick={() => goStep(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === step ? 'w-7 bg-sky-500' : 'w-2.5 bg-sky-200 hover:bg-sky-300'
                }`}
              />
            ))}
          </div>

          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              onClick={() => goStep(step + 1)}
              className="btn-sky inline-flex items-center gap-1 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm"
            >
              Tiếp theo
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleFinish()}
              className="btn-mint inline-flex items-center gap-1 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm"
            >
              Bắt đầu thôi! 🌟
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
