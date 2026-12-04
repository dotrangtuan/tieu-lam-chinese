import { CheckCircle2, Heart, HelpCircle, Mic, PenTool, RotateCcw, Search, Volume2, VolumeX } from 'lucide-react'
import { useMemo, useState } from 'react'
import { TOPICS, VOCAB_WORDS } from '../data/curriculum'
import type { ThemeId } from '../data/themes'
import type { LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import { SpeakButton } from './SpeakButton'
import { ThemeSwitcher } from './ThemeSwitcher'

interface NotebookViewProps {
  progress: LearningProgress
  onToggleMastered: (wordId: string) => void
  onToggleFavorite: (wordId: string) => void
  onToggleSound: () => void
  onToggleToneColors: () => void
  onChangeTheme: (theme: ThemeId) => void
  onOpenGuide: () => void
  onOpenVoiceSelector: () => void
  onResetProgress: () => void
  onGoToWriting: (wordId: string) => void
}

export function NotebookView({
  progress,
  onToggleMastered,
  onToggleFavorite,
  onToggleSound,
  onToggleToneColors,
  onChangeTheme,
  onOpenGuide,
  onOpenVoiceSelector,
  onResetProgress,
  onGoToWriting,
}: NotebookViewProps) {
  const [search, setSearch] = useState('')
  const [topicFilter, setTopicFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'mastered' | 'learning' | 'favorite'>('all')
  const [confirmReset, setConfirmReset] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return VOCAB_WORDS.filter((w) => {
      if (topicFilter !== 'all' && w.topicId !== topicFilter) return false
      if (statusFilter === 'mastered' && !progress.masteredIds.includes(w.id)) return false
      if (statusFilter === 'learning' && progress.masteredIds.includes(w.id)) return false
      if (statusFilter === 'favorite' && !progress.favoriteIds.includes(w.id)) return false
      if (!q) return true
      return (
        w.hanzi.includes(q) ||
        w.pinyin.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.hanViet.toLowerCase().includes(q)
      )
    })
  }, [search, topicFilter, statusFilter, progress.masteredIds, progress.favoriteIds])

  return (
    <div className="space-y-5 animate-pop-in">
      {/* Search, Filters & Settings */}
      <div className="card-sky rounded-3xl p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-black text-sky-900">
              Sổ Tay Từ Vựng 📒
            </h2>
            <p className="text-xs font-semibold text-sky-700/80 sm:text-sm">
              Tra cứu nhanh {VOCAB_WORDS.length} từ vựng, nghe phát âm và quản lý giao diện học tập.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="btn-cloud inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold"
            >
              {progress.soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-sky-500" />
                  Hiệu ứng: Bật
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                  Hiệu ứng: Tắt
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleToneColors}
              className={`btn-cloud inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold ${
                progress.showToneColors ? 'text-sky-700' : 'text-slate-500'
              }`}
            >
              🎨 Màu thanh điệu: {progress.showToneColors ? 'Bật' : 'Tắt'}
            </button>
            <button
              type="button"
              onClick={onOpenVoiceSelector}
              className="btn-cloud inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold"
            >
              <Mic className="h-3.5 w-3.5 text-sky-500" />
              Giọng đọc
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="btn-cloud inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold"
            >
              <HelpCircle className="h-3.5 w-3.5 text-sky-500" />
              Xem hướng dẫn
            </button>
          </div>
        </div>

        {/* Theme Switcher inside Notebook Settings */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-100 bg-sky-50/70 p-3">
          <span className="text-xs font-extrabold text-sky-700">Giao diện lễ hội:</span>
          <ThemeSwitcher
            theme={progress.theme}
            soundEnabled={progress.soundEnabled}
            onChangeTheme={onChangeTheme}
            variant="pills"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sky-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chữ Hán, Pinyin, nghĩa Việt..."
              className="w-full rounded-2xl border-2 border-sky-200 bg-sky-50/50 py-2.5 pr-4 pl-10 text-sm font-bold text-sky-900 placeholder:text-sky-400 focus:border-sky-400 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              aria-label="Lọc theo chủ đề"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full rounded-2xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-sky-800 focus:border-sky-400 focus:outline-none"
            >
              <option value="all">🌈 Tất cả {TOPICS.length} chủ đề</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.emoji} {t.title}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Lọc theo trạng thái"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'mastered' | 'learning' | 'favorite')
              }
              className="w-full rounded-2xl border-2 border-sky-200 bg-white px-3.5 py-2.5 text-sm font-bold text-sky-800 focus:border-sky-400 focus:outline-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="mastered">🌟 Đã thuộc ({progress.masteredIds.length})</option>
              <option value="learning">🌱 Đang học</option>
              <option value="favorite">💖 Yêu thích ({progress.favoriteIds.length})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Word Cards List */}
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((word) => {
          const mastered = progress.masteredIds.includes(word.id)
          const favorite = progress.favoriteIds.includes(word.id)
          const topic = TOPICS.find((t) => t.id === word.topicId)

          return (
            <div
              key={word.id}
              className="card-sky-soft flex flex-col justify-between rounded-3xl p-4 transition hover:border-sky-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 min-w-[3.5rem] items-center justify-center rounded-2xl border border-sky-200 bg-sky-50 px-2 font-[family-name:var(--font-hanzi)] text-2xl font-black text-sky-900">
                    {word.hanzi}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <ColoredPinyin
                        pinyin={word.pinyin}
                        tones={word.tones}
                        showColors={progress.showToneColors}
                        className="text-sm"
                      />
                      <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold text-sky-700">
                        {topic?.emoji} {word.hanViet}
                      </span>
                    </div>
                    <div className="mt-0.5 text-base font-black text-sky-900">{word.meaning}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <SpeakButton text={word.hanzi} size="sm" />
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSfx('click', progress.soundEnabled)
                      onToggleFavorite(word.id)
                    }}
                    title="Yêu thích"
                    className="rounded-xl border border-sky-100 bg-white p-1.5"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorite ? 'fill-rose-400 text-rose-500' : 'text-sky-300'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-sky-100 pt-2.5 text-xs">
                <div className="truncate font-semibold text-sky-700">
                  Ví dụ: <span className="font-[family-name:var(--font-hanzi)]">{word.example.hanzi}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onGoToWriting(word.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-700 hover:bg-sky-50"
                  >
                    <PenTool className="h-3 w-3" />
                    Viết
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSfx('click', progress.soundEnabled)
                      onToggleMastered(word.id)
                    }}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 font-extrabold ${
                      mastered
                        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
                        : 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {mastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card-sky rounded-3xl p-8 text-center text-sm font-bold text-sky-700">
          Không tìm thấy từ nào phù hợp với từ khóa “{search}”.
        </div>
      )}

      {/* Reset Progress Section */}
      <div className="flex justify-end pt-2">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-sky-600 hover:text-rose-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại tiến độ học
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-800">
            <span>Xóa toàn bộ XP & từ đã thuộc?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress()
                setConfirmReset(false)
              }}
              className="rounded-xl bg-rose-500 px-3 py-1 font-extrabold text-white"
            >
              Xác nhận
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-xl bg-white px-3 py-1 font-extrabold text-sky-800"
            >
              Hủy
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
