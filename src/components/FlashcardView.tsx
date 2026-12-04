import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Heart,
  Lightbulb,
  Mic,
  PenTool,
  RotateCw,
  Shuffle,
  Sparkles,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { TOPICS, VOCAB_WORDS, type VocabWord } from '../data/curriculum'
import type { LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import { SpeakButton } from './SpeakButton'

interface FlashcardViewProps {
  selectedTopicId: string
  onSelectTopic: (topicId: string) => void
  progress: LearningProgress
  onAddXp: (amount: number) => void
  onToggleMastered: (wordId: string, forceState?: boolean) => void
  onToggleFavorite: (wordId: string) => void
  onGoToWriting: (wordId: string) => void
  onOpenVoiceSelector: () => void
}

export function FlashcardView({
  selectedTopicId,
  onSelectTopic,
  progress,
  onAddXp,
  onToggleMastered,
  onToggleFavorite,
  onGoToWriting,
  onOpenVoiceSelector,
}: FlashcardViewProps) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [showPinyinFront, setShowPinyinFront] = useState(true)
  const [cuteFont, setCuteFont] = useState(false)
  const [onlyUnmastered, setOnlyUnmastered] = useState(false)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const baseDeck = useMemo(() => {
    let list =
      selectedTopicId === 'all'
        ? VOCAB_WORDS
        : VOCAB_WORDS.filter((w) => w.topicId === selectedTopicId)
    if (onlyUnmastered) {
      list = list.filter((w) => !progress.masteredIds.includes(w.id))
    }
    if (onlyFavorites) {
      list = list.filter((w) => progress.favoriteIds.includes(w.id))
    }
    return list
  }, [selectedTopicId, onlyUnmastered, onlyFavorites, progress.masteredIds, progress.favoriteIds])

  const deck: VocabWord[] = useMemo(() => {
    if (!shuffledOrder) return baseDeck
    const map = new Map(baseDeck.map((w) => [w.id, w]))
    const ordered = shuffledOrder.map((id) => map.get(id)).filter(Boolean) as VocabWord[]
    const missing = baseDeck.filter((w) => !shuffledOrder.includes(w.id))
    return [...ordered, ...missing]
  }, [baseDeck, shuffledOrder])

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0
  const currentWord = deck[safeIndex]

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg)
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev))
    }, 2000)
  }, [])

  const goNext = useCallback(() => {
    if (deck.length <= 1) return
    playCuteSfx('click', progress.soundEnabled)
    setFlipped(false)
    setIndex((prev) => (prev + 1) % deck.length)
  }, [deck.length, progress.soundEnabled])

  const goPrev = useCallback(() => {
    if (deck.length <= 1) return
    playCuteSfx('click', progress.soundEnabled)
    setFlipped(false)
    setIndex((prev) => (prev - 1 + deck.length) % deck.length)
  }, [deck.length, progress.soundEnabled])

  const handleFlip = useCallback(() => {
    playCuteSfx('flip', progress.soundEnabled)
    setFlipped((f) => !f)
  }, [progress.soundEnabled])

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.code === 'Space') {
        e.preventDefault()
        handleFlip()
      } else if (e.key === 'ArrowRight') {
        goNext()
      } else if (e.key === 'ArrowLeft') {
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleFlip, goNext, goPrev])

  const handleShuffle = () => {
    playCuteSfx('flip', progress.soundEnabled)
    const ids = [...baseDeck.map((w) => w.id)]
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[ids[i], ids[j]] = [ids[j], ids[i]]
    }
    setShuffledOrder(ids)
    setIndex(0)
    setFlipped(false)
    showToast('Đã trộn thẻ ngẫu nhiên! 🔀')
  }

  const handleMarkMastered = () => {
    if (!currentWord) return
    const wasMastered = progress.masteredIds.includes(currentWord.id)
    onToggleMastered(currentWord.id, true)
    const gained = wasMastered ? 3 : 10
    onAddXp(gained)
    playCuteSfx('correct', progress.soundEnabled)
    showToast(wasMastered ? `Ôn tập siêu tốt! +${gained} XP ✨` : `Đã thuộc từ mới! +${gained} XP 🌟`)
    if (deck.length > 1) {
      setTimeout(() => {
        setFlipped(false)
        setIndex((prev) => (prev + 1) % deck.length)
      }, 280)
    }
  }

  const handleMarkLearning = () => {
    if (!currentWord) return
    onToggleMastered(currentWord.id, false)
    playCuteSfx('click', progress.soundEnabled)
    showToast('Đã đánh dấu ôn thêm nhé! 💪')
    goNext()
  }

  return (
    <div className="space-y-5 animate-pop-in">
      {/* Topic Selector */}
      <div className="card-sky-soft rounded-3xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onSelectTopic('all')
              setIndex(0)
              setFlipped(false)
              setShuffledOrder(null)
            }}
            className={`rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
              selectedTopicId === 'all'
                ? 'btn-sky'
                : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
            }`}
          >
            🌈 Tất cả ({VOCAB_WORDS.length})
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                onSelectTopic(t.id)
                setIndex(0)
                setFlipped(false)
                setShuffledOrder(null)
              }}
              className={`rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
                selectedTopicId === t.id
                  ? 'btn-sky'
                  : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
              }`}
            >
              {t.emoji} {t.title}
            </button>
          ))}
        </div>

        {/* Filter & Display Toggles */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPinyinFront((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                showPinyinFront
                  ? 'border-sky-300 bg-sky-100 text-sky-800'
                  : 'border-sky-200 bg-white text-sky-600'
              }`}
            >
              {showPinyinFront ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {showPinyinFront ? 'Hiện Pinyin' : 'Ẩn Pinyin'}
            </button>
            <button
              type="button"
              onClick={() => setCuteFont((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                cuteFont
                  ? 'border-sky-300 bg-sky-100 text-sky-800'
                  : 'border-sky-200 bg-white text-sky-600'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {cuteFont ? 'Font Dễ Thương' : 'Font Chuẩn'}
            </button>
            <button
              type="button"
              onClick={() => {
                setOnlyUnmastered((v) => !v)
                setIndex(0)
                setFlipped(false)
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                onlyUnmastered
                  ? 'border-amber-300 bg-amber-100 text-amber-800'
                  : 'border-sky-200 bg-white text-sky-600'
              }`}
            >
              Chưa thuộc
            </button>
            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((v) => !v)
                setIndex(0)
                setFlipped(false)
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                onlyFavorites
                  ? 'border-rose-300 bg-rose-100 text-rose-700'
                  : 'border-sky-200 bg-white text-sky-600'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              Yêu thích
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenVoiceSelector}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
            >
              <Mic className="h-3.5 w-3.5 text-sky-500" />
              Đổi giọng
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Trộn thẻ
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {!currentWord ? (
        <div className="card-sky mx-auto max-w-lg rounded-3xl p-8 text-center">
          <div className="text-5xl">☁️✨</div>
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-black text-sky-900">
            Không có thẻ nào khớp bộ lọc này!
          </h3>
          <p className="mt-1 text-sm font-semibold text-sky-700">
            Có thể bạn đã thuộc hết các từ trong chủ đề này rồi đó, siêu quá đi!
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false)
              setOnlyFavorites(false)
            }}
            className="btn-sky mt-4 rounded-2xl px-5 py-2.5 text-sm font-extrabold"
          >
            Xem lại tất cả từ
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          {/* Card Progress Bar + Toast */}
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-extrabold text-sky-700">
              Thẻ {safeIndex + 1} / {deck.length}
            </span>
            {toastMsg ? (
              <span className="animate-pop-in rounded-full bg-sky-500 px-3.5 py-1 text-xs font-extrabold text-white shadow">
                {toastMsg}
              </span>
            ) : (
              <span className="text-xs font-bold text-sky-500">
                Mẹo: Nhấn thẻ hoặc phím Space để lật
              </span>
            )}
          </div>

          {/* 3D Flip Card */}
          <div className="perspective-1000">
            <div
              onClick={handleFlip}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleFlip()
              }}
              className={`preserve-3d relative min-h-[370px] w-full cursor-pointer transition-transform duration-500 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Side */}
              <div className="card-sky backface-hidden absolute inset-0 flex flex-col justify-between rounded-[2rem] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-700">
                      {TOPICS.find((t) => t.id === currentWord.topicId)?.emoji}{' '}
                      {TOPICS.find((t) => t.id === currentWord.topicId)?.title}
                    </span>
                    {progress.masteredIds.includes(currentWord.id) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã thuộc
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      playCuteSfx('click', progress.soundEnabled)
                      onToggleFavorite(currentWord.id)
                    }}
                    title="Thêm vào mục yêu thích"
                    className="rounded-full border border-sky-100 bg-sky-50 p-2 text-rose-400 transition hover:scale-110"
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        progress.favoriteIds.includes(currentWord.id)
                          ? 'fill-rose-400 text-rose-500'
                          : 'text-sky-300'
                      }`}
                    />
                  </button>
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div
                    className={`select-none text-6xl font-black tracking-wide text-sky-950 sm:text-7xl ${
                      cuteFont
                        ? 'font-[family-name:var(--font-hanzi-cute)]'
                        : 'font-[family-name:var(--font-hanzi)]'
                    }`}
                  >
                    {currentWord.hanzi}
                  </div>

                  {showPinyinFront ? (
                    <ColoredPinyin
                      pinyin={currentWord.pinyin}
                      tones={currentWord.tones}
                      showColors={progress.showToneColors}
                      className="mt-3 text-2xl"
                    />
                  ) : (
                    <div className="mt-3 rounded-xl bg-sky-50 px-4 py-1 text-xs font-bold text-sky-500">
                      Pinyin đang ẩn — thử đoán phát âm nhé!
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-2.5">
                    <SpeakButton text={currentWord.hanzi} variant="sky" label="Phát âm" />
                    <SpeakButton text={currentWord.hanzi} slow variant="cloud" label="Đọc chậm" />
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-sky-500">
                  <RotateCw className="h-3.5 w-3.5" />
                  Chạm vào thẻ để xem nghĩa & mẹo nhớ
                </div>
              </div>

              {/* Back Side */}
              <div className="card-sky backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[2rem] bg-gradient-to-b from-white to-sky-50/70 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="font-[family-name:var(--font-hanzi)] text-2xl font-black text-sky-900">
                      {currentWord.hanzi}
                    </span>
                    <ColoredPinyin
                      pinyin={currentWord.pinyin}
                      tones={currentWord.tones}
                      showColors={progress.showToneColors}
                      className="text-base"
                    />
                  </div>
                  <SpeakButton text={currentWord.hanzi} size="sm" label="Nghe" />
                </div>

                <div className="my-auto space-y-3.5">
                  <div className="text-center">
                    <div className="text-2xl font-black text-sky-900 sm:text-3xl">
                      {currentWord.meaning}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
                        Hán-Việt: {currentWord.hanViet}
                      </span>
                      <span className="rounded-full bg-cyan-100 px-3 py-1 text-cyan-800">
                        Bộ: {currentWord.radical} • {currentWord.strokeCount} nét
                      </span>
                    </div>
                  </div>

                  {/* Mnemonic */}
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3 text-left">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <p className="text-xs font-bold leading-relaxed text-amber-900 sm:text-sm">
                        <span className="font-black">Mẹo nhớ: </span>
                        {currentWord.mnemonic}
                      </p>
                    </div>
                  </div>

                  {/* Example Sentence */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation()
                      speakChinese(currentWord.example.hanzi, 0.9)
                    }}
                    className="rounded-2xl border border-sky-200 bg-white p-3 text-left transition hover:bg-sky-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold tracking-wide text-sky-500 uppercase">
                        Ví dụ giao tiếp (chạm để nghe)
                      </span>
                      <SpeakButton text={currentWord.example.hanzi} size="sm" />
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-hanzi)] text-base font-extrabold text-sky-900">
                      {currentWord.example.hanzi}
                    </div>
                    <div className="text-xs font-bold text-sky-600">{currentWord.example.pinyin}</div>
                    <div className="text-xs font-semibold text-sky-800">{currentWord.example.vi}</div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-sky-500">
                  <RotateCw className="h-3.5 w-3.5" />
                  Chạm để quay lại mặt trước
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={goPrev}
              className="btn-cloud inline-flex items-center gap-1 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
            >
              <ChevronLeft className="h-4 w-4" />
              Trước
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleMarkLearning}
                className="btn-cloud rounded-2xl px-4 py-2.5 text-xs font-extrabold text-amber-700 sm:text-sm"
              >
                Chưa nhớ 😅
              </button>
              <button
                type="button"
                onClick={() => {
                  playCuteSfx('click', progress.soundEnabled)
                  onGoToWriting(currentWord.id)
                }}
                className="btn-cloud inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-extrabold sm:text-sm"
              >
                <PenTool className="h-4 w-4 text-sky-500" />
                Tập viết
              </button>
              <button
                type="button"
                onClick={handleMarkMastered}
                className="btn-mint inline-flex items-center gap-1.5 rounded-2xl px-5 py-2.5 text-xs font-extrabold sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                Đã thuộc! (+10 XP)
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="btn-cloud inline-flex items-center gap-1 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
            >
              Tiếp
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
