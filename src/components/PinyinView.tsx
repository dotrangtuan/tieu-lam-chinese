import { CheckCircle2, Headphones, Mic, Sparkles, Volume2, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PINYIN_SOUNDS, TONES_INFO, TONE_SAMPLE_SETS } from '../data/pinyin'
import type { LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { MascotTieuLam } from './MascotTieuLam'

interface PinyinViewProps {
  progress: LearningProgress
  onAddXp: (amount: number) => void
  onOpenVoiceSelector: () => void
}

export function PinyinView({ progress, onAddXp, onOpenVoiceSelector }: PinyinViewProps) {
  const [activeSetIdx, setActiveSetIdx] = useState(0)
  const [selectedSoundGroup, setSelectedSoundGroup] = useState<'all' | 'initial' | 'final'>('all')
  const [activeSoundTip, setActiveSoundTip] = useState(PINYIN_SOUNDS[0])

  // Mini Tone Ear-Training Challenge
  const allToneItems = useMemo(
    () => TONE_SAMPLE_SETS.flatMap((s) => s.items),
    []
  )
  const [challengeTarget, setChallengeTarget] = useState(() => allToneItems[1])
  const [challengePickedTone, setChallengePickedTone] = useState<number | null>(null)
  const [challengeStreak, setChallengeStreak] = useState(0)

  const currentSet = TONE_SAMPLE_SETS[activeSetIdx]

  const filteredSounds = useMemo(() => {
    if (selectedSoundGroup === 'all') return PINYIN_SOUNDS
    return PINYIN_SOUNDS.filter((s) => s.group === selectedSoundGroup)
  }, [selectedSoundGroup])

  const startNewToneChallenge = () => {
    const next = allToneItems[Math.floor(Math.random() * allToneItems.length)]
    setChallengeTarget(next)
    setChallengePickedTone(null)
    speakChinese(next.hanzi, 0.85)
  }

  const handlePickChallengeTone = (toneNum: number) => {
    if (challengePickedTone !== null) return
    setChallengePickedTone(toneNum)
    if (toneNum === challengeTarget.tone) {
      setChallengeStreak((s) => s + 1)
      onAddXp(8)
      playCuteSfx('correct', progress.soundEnabled)
    } else {
      setChallengeStreak(0)
      playCuteSfx('wrong', progress.soundEnabled)
    }
  }

  return (
    <div className="space-y-6 animate-pop-in">
      {/* 4 Tones Visualizer */}
      <section className="card-sky rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-black text-sky-900 sm:text-2xl">
              4 Thanh Điệu Tiếng Trung 🎵
            </h2>
            <p className="text-sm font-semibold text-sky-700/80">
              Tiếng Trung có 4 thanh điệu chính (và 1 thanh nhẹ). Chạm vào từng âm bên dưới để nghe sự khác biệt!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenVoiceSelector}
              className="btn-cloud inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold"
            >
              <Mic className="h-3.5 w-3.5 text-sky-500" />
              Đổi giọng đọc
            </button>
            {TONE_SAMPLE_SETS.map((s, idx) => (
              <button
                key={s.base}
                type="button"
                onClick={() => {
                  playCuteSfx('click', progress.soundEnabled)
                  setActiveSetIdx(idx)
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                  activeSetIdx === idx
                    ? 'btn-sky'
                    : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TONES_INFO.map((t, idx) => {
            const sample = currentSet.items[idx]
            return (
              <button
                key={t.tone}
                type="button"
                onClick={() => speakChinese(sample.hanzi, 0.85)}
                className={`group flex flex-col justify-between rounded-3xl border-2 p-4 text-left transition-all hover:-translate-y-1 hover:shadow-md ${t.bgClass} ${t.borderClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-black uppercase ${t.textClass}`}>{t.name}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                    <Volume2 className={`h-4 w-4 ${t.textClass}`} />
                  </span>
                </div>

                {/* SVG Tone Pitch Curve */}
                <div className="my-3 rounded-2xl border border-white bg-white/90 p-2">
                  <svg viewBox="0 0 120 84" className="h-16 w-full">
                    <line x1="10" y1="20" x2="110" y2="20" stroke="#E0F2FE" strokeWidth="1" />
                    <line x1="10" y1="46" x2="110" y2="46" stroke="#E0F2FE" strokeWidth="1" />
                    <line x1="10" y1="72" x2="110" y2="72" stroke="#E0F2FE" strokeWidth="1" />
                    <path
                      d={t.svgPath}
                      fill="none"
                      stroke={t.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="flex items-baseline justify-between rounded-2xl bg-white/90 px-3 py-2">
                  <div>
                    <span className="font-[family-name:var(--font-hanzi)] text-2xl font-black text-sky-950">
                      {sample.hanzi}
                    </span>
                    <span className={`ml-2 text-lg font-black ${t.textClass}`}>{sample.pinyin}</span>
                  </div>
                  <span className="text-xs font-extrabold text-sky-700">{sample.meaning}</span>
                </div>

                <div className="mt-2.5 space-y-1">
                  <div className="text-xs font-extrabold text-sky-900">{t.contour}</div>
                  <p className="text-[11px] font-semibold leading-relaxed text-sky-700">{t.viTip}</p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Ear Training Mini-Challenge */}
      <section className="card-sky rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-700">
              <Headphones className="h-3.5 w-3.5" />
              Luyện Tai Nghe Thanh Điệu • Chuỗi đúng: {challengeStreak} 🔥
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-black text-sky-900">
              Nghe phát âm và đoán xem đó là Thanh mấy nhé!
            </h3>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => speakChinese(challengeTarget.hanzi, 0.85)}
                className="btn-sky inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-extrabold"
              >
                <Volume2 className="h-4 w-4" />
                Nghe âm thanh
              </button>
              <button
                type="button"
                onClick={startNewToneChallenge}
                className="btn-cloud inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-extrabold"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                Đổi âm khác
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[1, 2, 3, 4].map((num) => {
              const isPicked = challengePickedTone === num
              const isCorrect = num === challengeTarget.tone
              let btnClass = 'btn-cloud'
              if (challengePickedTone !== null) {
                if (isCorrect) {
                  btnClass = 'border-2 border-emerald-500 bg-emerald-50 text-emerald-800'
                } else if (isPicked) {
                  btnClass = 'border-2 border-rose-400 bg-rose-50 text-rose-800'
                } else {
                  btnClass = 'border-2 border-sky-100 bg-white/60 opacity-60'
                }
              }

              return (
                <button
                  key={num}
                  type="button"
                  disabled={challengePickedTone !== null}
                  onClick={() => handlePickChallengeTone(num)}
                  className={`flex flex-col items-center justify-center rounded-2xl px-4 py-3 text-center transition ${btnClass}`}
                >
                  <span className="text-sm font-black">Thanh {num}</span>
                  <span className="text-xs font-bold text-sky-600">
                    {TONES_INFO[num - 1].mark}
                  </span>
                  {challengePickedTone !== null && isCorrect && (
                    <CheckCircle2 className="mt-1 h-4 w-4 text-emerald-500" />
                  )}
                  {challengePickedTone !== null && isPicked && !isCorrect && (
                    <XCircle className="mt-1 h-4 w-4 text-rose-500" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {challengePickedTone !== null && (
          <div className="animate-pop-in mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-900">
            <span>
              Đáp án là{' '}
              <strong className="font-[family-name:var(--font-hanzi)] text-lg">
                {challengeTarget.hanzi}
              </strong>{' '}
              ({challengeTarget.pinyin} — {challengeTarget.meaning}, Thanh {challengeTarget.tone})!
            </span>
            <button
              type="button"
              onClick={startNewToneChallenge}
              className="font-extrabold text-sky-600 underline hover:text-sky-800"
            >
              Câu tiếp theo →
            </button>
          </div>
        )}
      </section>

      {/* Initials & Finals Interactive Soundboard */}
      <section className="card-sky rounded-3xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-black text-sky-900">
              Bảng Thanh Mẫu & Vận Mẫu Pinyin 🔤
            </h2>
            <p className="text-xs font-semibold text-sky-700/80 sm:text-sm">
              Bấm vào từng ô để nghe phát âm mẫu và xem mẹo đọc chuẩn cho người Việt!
            </p>
          </div>

          <div className="flex gap-1.5">
            {(
              [
                ['all', 'Tất cả'],
                ['initial', 'Thanh mẫu (Phụ âm)'],
                ['final', 'Vận mẫu (Nguyên âm)'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedSoundGroup(key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                  selectedSoundGroup === key
                    ? 'bg-sky-500 text-white'
                    : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Tip Banner */}
        <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3.5">
          <MascotTieuLam
            mood="happy"
            size="sm"
            theme={progress.theme}
            petId={progress.petId}
            message={`Âm "${activeSoundTip.symbol}" (ví dụ: ${activeSoundTip.sampleHanzi} - ${activeSoundTip.samplePinyin})`}
            subMessage={activeSoundTip.viTip}
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7">
          {filteredSounds.map((sound) => {
            const active = activeSoundTip.symbol === sound.symbol
            return (
              <button
                key={sound.symbol}
                type="button"
                onClick={() => {
                  setActiveSoundTip(sound)
                  speakChinese(sound.sampleHanzi, 0.85)
                }}
                className={`flex flex-col items-center rounded-2xl border-2 p-3 transition-all ${
                  active
                    ? 'border-sky-500 border-b-4 bg-sky-100 text-sky-900 shadow-sm'
                    : 'btn-cloud'
                }`}
              >
                <span className="text-lg font-black text-sky-900">{sound.symbol}</span>
                <span className="mt-0.5 font-[family-name:var(--font-hanzi)] text-sm font-bold text-sky-500">
                  {sound.sampleHanzi} ({sound.samplePinyin})
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
