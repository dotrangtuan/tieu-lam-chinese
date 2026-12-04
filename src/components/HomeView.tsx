import {
  BookOpen,
  Flame,
  Gamepad2,
  HelpCircle,
  MessageCircle,
  Mic,
  PawPrint,
  PenTool,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react'
import { useState } from 'react'
import { TOPICS, VOCAB_WORDS } from '../data/curriculum'
import { getPetById, PETS } from '../data/pets'
import { THEMES, type ThemeId } from '../data/themes'
import { DAILY_XP_GOAL, getLevelInfo, type LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx, VOICE_PRESETS } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import type { CommunityTab } from './CommunityModal'
import { MascotTieuLam } from './MascotTieuLam'
import { SpeakButton } from './SpeakButton'
import { ThemeSwitcher } from './ThemeSwitcher'

export type AppTab = 'home' | 'flashcards' | 'quiz' | 'writing' | 'pinyin' | 'notebook'

interface HomeViewProps {
  progress: LearningProgress
  totalOnlineLearners: number
  onNavigate: (tab: AppTab, topicId?: string, wordId?: string) => void
  onChangeTheme: (theme: ThemeId) => void
  onOpenGuide: () => void
  onOpenVoiceSelector: () => void
  onOpenPetSelector: () => void
  onOpenCommunity: (tab?: CommunityTab) => void
}

function getWordOfTheDay() {
  const now = new Date()
  const daySeed = now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate()
  return VOCAB_WORDS[daySeed % VOCAB_WORDS.length]
}

const WORD_OF_THE_DAY = getWordOfTheDay()

export function HomeView({
  progress,
  totalOnlineLearners,
  onNavigate,
  onChangeTheme,
  onOpenGuide,
  onOpenVoiceSelector,
  onOpenPetSelector,
  onOpenCommunity,
}: HomeViewProps) {
  const [quoteIdx, setQuoteIdx] = useState(0)

  const levelInfo = getLevelInfo(progress.xp)
  const dailyPct = Math.min(100, Math.round((progress.dailyXp / DAILY_XP_GOAL) * 100))
  const wordOfTheDay = WORD_OF_THE_DAY
  const activeTheme = THEMES[progress.theme]
  const activePet = getPetById(progress.petId)
  const activeQuotes = [activePet.greeting, ...activeTheme.encouragements]
  const currentQuote = activeQuotes[quoteIdx % activeQuotes.length]
  const activePresetLabel =
    VOICE_PRESETS.find((v) => v.id === progress.voicePreset)?.name || 'Giọng tùy chọn'

  const handleBoopMascot = () => {
    playCuteSfx('flip', progress.soundEnabled)
    setQuoteIdx((i) => (i + 1) % activeQuotes.length)
  }

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Hero Banner */}
      <section className="card-sky relative overflow-hidden rounded-3xl p-5 sm:p-7">
        <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-sky-100/80" />
        <div className="pointer-events-none absolute -bottom-10 left-1/3 h-28 w-28 rounded-full bg-sky-50/90" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-extrabold text-sky-600">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{activeTheme.badgeText}</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenCommunity('learners')}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700 transition hover:bg-emerald-100"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>{totalOnlineLearners} người đang học trực tuyến</span>
              </button>
            </div>

            <div>
              <h1 className="font-[family-name:var(--font-display)] text-2xl font-black tracking-tight text-sky-950 sm:text-3xl">
                {activeTheme.heroGreeting}
              </h1>
              <p className="mt-1 text-xs font-bold text-sky-700/85 sm:text-sm">
                {activeTheme.heroSub}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <MascotTieuLam
                mood={dailyPct >= 100 ? 'cheering' : 'happy'}
                size="md"
                theme={progress.theme}
                petId={progress.petId}
                message={currentQuote}
                subMessage={`${activePet.badgeEmoji} ${activePet.name} (${activePet.chineseName}) • Nhấn để đổi lời chúc`}
                onClick={handleBoopMascot}
              />
            </div>

            {/* Theme Quick Picker Bar */}
            <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-3">
              <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-sky-600">
                Chọn giao diện theo mùa lễ hội 🎨
              </div>
              <ThemeSwitcher
                theme={progress.theme}
                soundEnabled={progress.soundEnabled}
                onChangeTheme={onChangeTheme}
                variant="pills"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  playCuteSfx('click', progress.soundEnabled)
                  onNavigate('flashcards', progress.theme === 'sky' ? 'all' : 'festivals')
                }}
                className="btn-sky inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold"
              >
                <BookOpen className="h-4 w-4" />
                {progress.theme === 'sky' ? 'Học Thẻ Ngay' : 'Học Từ Lễ Hội Ngay'}
              </button>
              <button
                type="button"
                onClick={onOpenPetSelector}
                className="btn-cloud inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
              >
                <PawPrint className="h-4 w-4 text-sky-500" />
                Đổi Pet ({PETS.length})
              </button>
              <button
                type="button"
                onClick={() => onOpenCommunity('global')}
                className="btn-cloud inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                Chat Tổng & Bạn Bè
              </button>
              <button
                type="button"
                onClick={() => {
                  playCuteSfx('click', progress.soundEnabled)
                  onNavigate('quiz', 'all')
                }}
                className="btn-cloud inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
              >
                <Gamepad2 className="h-4 w-4 text-sky-500" />
                Mini-Game
              </button>
              <button
                type="button"
                onClick={onOpenVoiceSelector}
                className="btn-cloud inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
              >
                <Mic className="h-4 w-4 text-sky-500" />
                Giọng: {activePresetLabel}
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="btn-cloud inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold"
              >
                <HelpCircle className="h-4 w-4 text-sky-500" />
                Hướng dẫn
              </button>
            </div>
          </div>

          {/* Daily Stats & Word of the Day Mini Bento */}
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-[400px] lg:grid-cols-1">
            <div className="rounded-2xl border-2 border-sky-100 bg-gradient-to-br from-sky-50 to-white p-4">
              <div className="flex items-center justify-between text-xs font-extrabold text-sky-700">
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="h-4 w-4 text-amber-500" />
                  Cấp {levelInfo.level}: {levelInfo.title}
                </span>
                <span className="text-sky-500">{progress.xp} XP</span>
              </div>

              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-sky-700">
                  <span>Mục tiêu hôm nay</span>
                  <span>
                    {progress.dailyXp} / {DAILY_XP_GOAL} XP
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-sky-200 bg-sky-100/80 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-sky-100 bg-white px-2 py-1.5">
                  <div className="flex items-center justify-center gap-1 text-sm font-black text-amber-500">
                    <Flame className="h-4 w-4 fill-amber-400" />
                    {progress.streak}
                  </div>
                  <div className="text-[11px] font-bold text-sky-700">Chuỗi ngày</div>
                </div>
                <div className="rounded-xl border border-sky-100 bg-white px-2 py-1.5">
                  <div className="flex items-center justify-center gap-1 text-sm font-black text-emerald-500">
                    <Star className="h-4 w-4 fill-emerald-400" />
                    {progress.masteredIds.length}/{VOCAB_WORDS.length}
                  </div>
                  <div className="text-[11px] font-bold text-sky-700">Đã thuộc</div>
                </div>
                <div className="rounded-xl border border-sky-100 bg-white px-2 py-1.5">
                  <div className="flex items-center justify-center gap-1 text-sm font-black text-sky-500">
                    <PenTool className="h-4 w-4" />
                    {progress.writtenIds.length}
                  </div>
                  <div className="text-[11px] font-bold text-sky-700">Chữ đã viết</div>
                </div>
              </div>
            </div>

            {/* Word of the day + Seasonal greeting */}
            <div className="rounded-2xl border-2 border-sky-200/80 bg-white p-4 shadow-sm space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-700">
                    {activeTheme.emoji}{' '}
                    {progress.theme === 'sky' ? 'Từ vựng hôm nay' : 'Câu chúc theo mùa'}
                  </span>
                  <SpeakButton
                    text={progress.theme === 'sky' ? wordOfTheDay.hanzi : activeTheme.bannerWord.hanzi}
                    size="sm"
                    label="Nghe"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-[family-name:var(--font-hanzi)] text-3xl font-black text-sky-900">
                      {progress.theme === 'sky' ? wordOfTheDay.hanzi : activeTheme.bannerWord.hanzi}
                    </div>
                    {progress.theme === 'sky' ? (
                      <ColoredPinyin
                        pinyin={wordOfTheDay.pinyin}
                        tones={wordOfTheDay.tones}
                        showColors={progress.showToneColors}
                        className="mt-0.5 text-sm"
                      />
                    ) : (
                      <div className="mt-0.5 text-sm font-extrabold text-sky-600">
                        {activeTheme.bannerWord.pinyin}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-sky-800">
                      {progress.theme === 'sky' ? wordOfTheDay.meaning : activeTheme.bannerWord.meaning}
                    </div>
                    {progress.theme === 'sky' && (
                      <div className="text-xs font-bold text-sky-500">
                        Hán-Việt: {wordOfTheDay.hanViet}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics Curriculum Path */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-black text-sky-900 sm:text-2xl">
              Lộ Trình {TOPICS.length} Chủ Đề Dễ Thương {activeTheme.emoji}
            </h2>
            <p className="text-sm font-semibold text-sky-700/80">
              Chọn một chủ đề bạn thích để lật thẻ nhớ, chơi trắc nghiệm hoặc tập viết chữ Hán!
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => {
            const words = VOCAB_WORDS.filter((w) => w.topicId === topic.id)
            const masteredCount = words.filter((w) => progress.masteredIds.includes(w.id)).length
            const pct = Math.round((masteredCount / words.length) * 100)

            return (
              <div
                key={topic.id}
                className="card-sky group flex flex-col justify-between rounded-3xl p-5 transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl border-2 text-2xl shadow-sm ${topic.accentBg} ${topic.accentBorder}`}
                    >
                      {topic.emoji}
                    </div>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
                      {masteredCount}/{words.length} từ
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <div className="text-xs font-extrabold tracking-wide text-sky-500">
                      {topic.chineseTitle}
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-black text-sky-900">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-sky-700/80">
                      {topic.description}
                    </p>
                  </div>

                  {/* Preview chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {words.slice(0, 4).map((w) => (
                      <span
                        key={w.id}
                        className="rounded-xl border border-sky-100 bg-sky-50/70 px-2 py-0.5 font-[family-name:var(--font-hanzi)] text-xs font-bold text-sky-800"
                      >
                        {w.hanzi}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3 pt-2">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        playCuteSfx('click', progress.soundEnabled)
                        onNavigate('flashcards', topic.id)
                      }}
                      className="btn-sky rounded-xl px-2 py-2 text-xs font-extrabold"
                    >
                      Thẻ nhớ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playCuteSfx('click', progress.soundEnabled)
                        onNavigate('quiz', topic.id)
                      }}
                      className="btn-cloud rounded-xl px-2 py-2 text-xs font-extrabold"
                    >
                      Kiểm tra
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playCuteSfx('click', progress.soundEnabled)
                        onNavigate('writing', topic.id, words[0]?.id)
                      }}
                      className="btn-cloud rounded-xl px-2 py-2 text-xs font-extrabold"
                    >
                      Tập viết
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
