import {
  BookHeart,
  BookOpen,
  Cloud,
  Flame,
  Gamepad2,
  Heart,
  HelpCircle,
  Home,
  MessageCircle,
  Mic,
  Music,
  PawPrint,
  PenTool,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { CommunityModal, type CommunityTab } from './components/CommunityModal'
import { FlashcardView } from './components/FlashcardView'
import { HomeView, type AppTab } from './components/HomeView'
import { NotebookView } from './components/NotebookView'
import { OnboardingGuide } from './components/OnboardingGuide'
import { PetSelectorModal } from './components/PetSelectorModal'
import { PinyinView } from './components/PinyinView'
import { QuizView } from './components/QuizView'
import { SkyBackdrop } from './components/SkyBackdrop'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { VoiceSelectorModal } from './components/VoiceSelectorModal'
import { WritingView } from './components/WritingView'
import { getPetById } from './data/pets'
import { THEMES } from './data/themes'
import { useCommunity } from './hooks/useCommunity'
import { getLevelInfo, useLearningProgress } from './hooks/useLearningProgress'
import { playCuteSfx, subscribeAudioStatus, type AudioStatus } from './utils/audio'

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'flashcards', label: 'Thẻ nhớ', icon: BookOpen },
  { id: 'quiz', label: 'Trò chơi', icon: Gamepad2 },
  { id: 'writing', label: 'Tập viết', icon: PenTool },
  { id: 'pinyin', label: 'Phát âm', icon: Music },
  { id: 'notebook', label: 'Sổ tay', icon: BookHeart },
]

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home')
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all')
  const [writingWordId, setWritingWordId] = useState<string | undefined>(undefined)

  const {
    progress,
    addXp,
    toggleMastered,
    toggleFavorite,
    markWritten,
    toggleSound,
    toggleToneColors,
    setTheme,
    markGuideSeen,
    setVoicePreset,
    setCustomVoice,
    setPetId,
    resetProgress,
  } = useLearningProgress()

  const levelInfo = getLevelInfo(progress.xp)
  const currentTabLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Trang chủ'
  const community = useCommunity(progress.petId, levelInfo.level, currentTabLabel)

  const [guideOpen, setGuideOpen] = useState<boolean>(() => !progress.hasSeenGuide)
  const [voiceModalOpen, setVoiceModalOpen] = useState(false)
  const [petModalOpen, setPetModalOpen] = useState(false)
  const [communityOpen, setCommunityOpen] = useState<boolean>(() => Boolean(community.invitedOnLoad))
  const [communityInitialTab, setCommunityInitialTab] = useState<CommunityTab>(() =>
    community.invitedOnLoad ? 'private' : 'global'
  )
  const [audioErrorMsg, setAudioErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    return subscribeAudioStatus((status: AudioStatus) => {
      if (status.state === 'error' && status.message) {
        setAudioErrorMsg(status.message)
      } else if (status.state === 'speaking') {
        setAudioErrorMsg(null)
      }
    })
  }, [])

  const handleCloseGuide = () => {
    setGuideOpen(false)
    markGuideSeen()
  }

  const handleOpenGuide = () => {
    playCuteSfx('click', progress.soundEnabled)
    setGuideOpen(true)
  }

  const handleOpenVoiceSelector = () => {
    playCuteSfx('click', progress.soundEnabled)
    setVoiceModalOpen(true)
  }

  const handleOpenPetSelector = () => {
    playCuteSfx('click', progress.soundEnabled)
    setPetModalOpen(true)
  }

  const handleOpenCommunity = (tab: CommunityTab = 'global') => {
    playCuteSfx('click', progress.soundEnabled)
    setCommunityInitialTab(tab)
    setCommunityOpen(true)
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices()
    }
  }, [])

  const handleNavigate = (tab: AppTab, topicId?: string, wordId?: string) => {
    if (topicId) setSelectedTopicId(topicId)
    if (wordId) setWritingWordId(wordId)
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleGoToWriting = (wordId: string) => {
    setWritingWordId(wordId)
    setActiveTab('writing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentTheme = THEMES[progress.theme]
  const currentPet = getPetById(progress.petId)

  const renderBrandIcon = () => {
    if (progress.theme === 'christmas') {
      return <Sparkles className="h-5 w-5 text-white sm:h-6 sm:w-6" />
    }
    if (progress.theme === 'tet') {
      return <span className="text-lg leading-none sm:text-xl">🏮</span>
    }
    if (progress.theme === 'valentine') {
      return <Heart className="h-5 w-5 fill-white/95 text-white sm:h-6 sm:w-6" />
    }
    return <Cloud className="h-5 w-5 fill-white/90 text-white sm:h-6 sm:w-6" />
  }

  return (
    <div className="relative flex min-h-screen flex-col pb-24 xl:pb-12">
      <SkyBackdrop theme={progress.theme} />

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b-2 border-sky-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex shrink-0 items-center gap-2 text-left transition-transform hover:scale-[1.02]"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 text-white sm:h-11 sm:w-11"
              style={{
                background:
                  'linear-gradient(135deg, var(--btn-primary-from), var(--btn-primary-to))',
                borderColor: 'var(--btn-primary-border)',
                boxShadow: '0 4px 0 var(--btn-primary-border)',
              }}
            >
              {renderBrandIcon()}
            </div>
            <div>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-[family-name:var(--font-display)] text-sm font-black tracking-tight text-sky-900 sm:text-xl">
                  Tiểu Lam
                </span>
                <span className="hidden rounded-lg bg-sky-100 px-2 py-0.5 font-[family-name:var(--font-hanzi)] text-xs font-black text-sky-600 sm:inline">
                  中文
                </span>
              </div>
              <p className="hidden text-[11px] font-bold whitespace-nowrap text-sky-500 2xl:block">
                {currentTheme.shortName} {currentTheme.emoji} • {currentPet.badgeEmoji} {currentPet.name}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Menu chính" className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playCuteSfx('click', progress.soundEnabled)
                    handleNavigate(item.id)
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-2xl px-2.5 py-2 text-xs font-extrabold transition-all 2xl:px-3.5 2xl:text-sm ${
                    active ? 'btn-sky' : 'text-sky-700 hover:bg-sky-50 hover:text-sky-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Community, Pet, Theme, Stats & Utility Controls */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenCommunity('global')}
              title="Số người đang học & Phòng chat cộng đồng"
              aria-label={`Đang có ${community.totalOnlineLearners} người đang học, mở chat cộng đồng`}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-black text-emerald-700 transition hover:bg-emerald-100 sm:gap-1.5 sm:px-2.5 sm:py-1.5"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>{community.totalOnlineLearners}</span>
              <span className="hidden sm:inline">đang học</span>
            </button>

            <button
              type="button"
              onClick={handleOpenPetSelector}
              title={`Đổi thú cưng đồng hành (đang chọn: ${currentPet.name})`}
              aria-label="Đổi thú cưng"
              className="inline-flex shrink-0 items-center gap-1 rounded-2xl border-2 border-sky-200 bg-white px-2 py-1 text-xs font-extrabold text-sky-700 transition hover:bg-sky-50 sm:px-2.5 sm:py-1.5"
            >
              <PawPrint className="hidden h-3.5 w-3.5 text-sky-500 sm:inline" />
              <span className="text-sm leading-none">{currentPet.badgeEmoji}</span>
            </button>

            <ThemeSwitcher
              theme={progress.theme}
              soundEnabled={progress.soundEnabled}
              onChangeTheme={setTheme}
              variant="dropdown"
            />

            <div
              title="Chuỗi ngày học liên tiếp"
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-2xl border-2 border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-black text-amber-600 md:inline-flex"
            >
              <Flame className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>{progress.streak}</span>
            </div>

            <div
              title="Tổng điểm kinh nghiệm"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-2xl border-2 border-sky-200 bg-sky-50 px-2 py-1 text-xs font-black text-sky-700 sm:px-2.5 sm:py-1.5"
            >
              <Star className="h-3.5 w-3.5 fill-sky-400 text-sky-500 sm:h-4 sm:w-4" />
              <span>{progress.xp}</span>
              <span className="hidden sm:inline">XP</span>
            </div>

            <button
              type="button"
              onClick={handleOpenVoiceSelector}
              title="Chọn giọng phát âm tiếng Trung"
              aria-label="Chọn giọng phát âm"
              className="hidden rounded-2xl border-2 border-sky-200 bg-white p-2 text-sky-600 transition hover:bg-sky-50 sm:inline-flex"
            >
              <Mic className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              title={progress.soundEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
              className="hidden rounded-2xl border-2 border-sky-200 bg-white p-2 text-sky-600 transition hover:bg-sky-50 md:inline-flex"
            >
              {progress.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenGuide}
              title="Hướng dẫn sử dụng web"
              aria-label="Mở hướng dẫn sử dụng"
              className="rounded-2xl border-2 border-sky-200 bg-white p-1.5 text-sky-600 transition hover:bg-sky-50 sm:p-2"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6">
        {activeTab === 'home' && (
          <HomeView
            progress={progress}
            totalOnlineLearners={community.totalOnlineLearners}
            onNavigate={handleNavigate}
            onChangeTheme={setTheme}
            onOpenGuide={handleOpenGuide}
            onOpenVoiceSelector={handleOpenVoiceSelector}
            onOpenPetSelector={handleOpenPetSelector}
            onOpenCommunity={handleOpenCommunity}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardView
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            progress={progress}
            onAddXp={addXp}
            onToggleMastered={toggleMastered}
            onToggleFavorite={toggleFavorite}
            onGoToWriting={handleGoToWriting}
            onOpenVoiceSelector={handleOpenVoiceSelector}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            progress={progress}
            onAddXp={addXp}
            onToggleMastered={toggleMastered}
          />
        )}

        {activeTab === 'writing' && (
          <WritingView
            key={writingWordId ?? 'default'}
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            initialWordId={writingWordId}
            progress={progress}
            onAddXp={addXp}
            onMarkWritten={markWritten}
          />
        )}

        {activeTab === 'pinyin' && (
          <PinyinView
            progress={progress}
            onAddXp={addXp}
            onOpenVoiceSelector={handleOpenVoiceSelector}
          />
        )}

        {activeTab === 'notebook' && (
          <NotebookView
            progress={progress}
            onToggleMastered={toggleMastered}
            onToggleFavorite={toggleFavorite}
            onToggleSound={toggleSound}
            onToggleToneColors={toggleToneColors}
            onChangeTheme={setTheme}
            onOpenGuide={handleOpenGuide}
            onOpenVoiceSelector={handleOpenVoiceSelector}
            onResetProgress={resetProgress}
            onGoToWriting={handleGoToWriting}
          />
        )}
      </main>

      {/* Floating Desktop Community Chat Button */}
      <button
        type="button"
        onClick={() => handleOpenCommunity('global')}
        className="btn-sky fixed right-5 bottom-5 z-30 hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-black shadow-lg xl:inline-flex"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Chat Tổng & Bạn Bè ({community.totalOnlineLearners})</span>
        {community.totalUnread > 0 && (
          <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-black text-white">
            {community.totalUnread}
          </span>
        )}
      </button>

      {/* Footer */}
      <footer className="mt-10 hidden text-center text-xs font-bold text-sky-600/80 xl:block">
        Tiểu Lam 中文 • Giao diện {currentTheme.name} {currentTheme.emoji} • Học tiếng Trung dễ thương mỗi ngày
      </footer>

      {/* Mobile & Tablet Bottom Dock */}
      <nav
        aria-label="Menu di động"
        className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-md items-center justify-around rounded-3xl border-2 border-sky-200 bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(14,165,233,0.22)] backdrop-blur-md xl:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playCuteSfx('click', progress.soundEnabled)
                handleNavigate(item.id)
              }}
              className={`flex flex-col items-center rounded-2xl px-2.5 py-1.5 text-[10px] font-extrabold transition ${
                active ? 'bg-sky-500 text-white shadow-sm' : 'text-sky-600'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="mt-0.5">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {guideOpen && (
        <OnboardingGuide
          open={guideOpen}
          theme={progress.theme}
          petId={progress.petId}
          soundEnabled={progress.soundEnabled}
          voicePreset={progress.voicePreset}
          onClose={handleCloseGuide}
          onChangeTheme={setTheme}
          onSelectVoicePreset={setVoicePreset}
          onOpenVoiceSelector={handleOpenVoiceSelector}
          onStartTab={(tab, topicId) => handleNavigate(tab, topicId)}
        />
      )}

      {voiceModalOpen && (
        <VoiceSelectorModal
          open={voiceModalOpen}
          theme={progress.theme}
          petId={progress.petId}
          soundEnabled={progress.soundEnabled}
          voicePreset={progress.voicePreset}
          voiceURI={progress.voiceURI}
          onClose={() => setVoiceModalOpen(false)}
          onSelectPreset={setVoicePreset}
          onSelectCustomVoice={setCustomVoice}
        />
      )}

      {petModalOpen && (
        <PetSelectorModal
          open={petModalOpen}
          selectedPetId={progress.petId}
          theme={progress.theme}
          soundEnabled={progress.soundEnabled}
          onClose={() => setPetModalOpen(false)}
          onSelectPet={setPetId}
        />
      )}

      {communityOpen && (
        <CommunityModal
          key={communityInitialTab}
          open={communityOpen}
          initialTab={communityInitialTab}
          theme={progress.theme}
          soundEnabled={progress.soundEnabled}
          connected={community.connected}
          clientId={community.clientId}
          friendCode={community.friendCode}
          activePetId={progress.petId}
          nickname={community.nickname}
          friends={community.friends}
          onlineLearners={community.onlineLearners}
          totalOnlineLearners={community.totalOnlineLearners}
          globalMessages={community.globalMessages}
          activeFriendCode={community.activeFriendCode}
          currentPrivateMessages={community.currentPrivateMessages}
          unreadByCode={community.unreadByCode}
          onClose={() => setCommunityOpen(false)}
          onChangeNickname={community.setNickname}
          onOpenPetSelector={handleOpenPetSelector}
          onAddFriendByCode={community.addFriendByCode}
          onSelectFriend={community.selectFriend}
          onSendGlobal={community.sendGlobalMessage}
          onSendPrivate={community.sendPrivateMessage}
        />
      )}

      {audioErrorMsg && (
        <div
          role="alert"
          className="animate-pop-in fixed inset-x-4 bottom-20 z-40 mx-auto flex max-w-sm items-start gap-2.5 rounded-2xl border-2 border-rose-200 bg-white/95 p-3.5 text-xs font-bold text-rose-900 shadow-lg sm:inset-x-auto sm:right-4 xl:bottom-16"
        >
          <span className="flex-1 leading-relaxed">{audioErrorMsg}</span>
          <button
            type="button"
            onClick={() => {
              setAudioErrorMsg(null)
              setVoiceModalOpen(true)
            }}
            className="shrink-0 rounded-xl bg-sky-500 px-2.5 py-1 font-extrabold text-white"
          >
            Chọn giọng
          </button>
          <button
            type="button"
            aria-label="Đóng thông báo lỗi âm thanh"
            onClick={() => setAudioErrorMsg(null)}
            className="shrink-0 text-slate-400 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default App
