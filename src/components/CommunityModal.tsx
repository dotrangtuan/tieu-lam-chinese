import { MessageCircle, Send, UserPlus, Users, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { QUICK_CHINESE_CHIPS, type ChatMessage, type StudyPeer } from '../data/community'
import { getPetById } from '../data/pets'
import type { ThemeId } from '../data/themes'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { PetAvatar } from './PetAvatar'

export type CommunityTab = 'global' | 'private' | 'learners'

interface CommunityModalProps {
  open: boolean
  initialTab?: CommunityTab
  theme: ThemeId
  soundEnabled: boolean
  activePetId: string
  nickname: string
  friends: StudyPeer[]
  peers: StudyPeer[]
  globalMessages: ChatMessage[]
  privateChats: Record<string, ChatMessage[]>
  unreadByFriend: Record<string, number>
  openTabsCount: number
  totalOnlineLearners: number
  onClose: () => void
  onChangeNickname: (name: string) => void
  onOpenPetSelector: () => void
  onAddFriend: (peerOrName: StudyPeer | string) => string | null
  onMarkFriendRead: (friendId: string) => void
  onSendGlobal: (text: string) => void
  onSendPrivate: (friendId: string, text: string) => void
}

function formatTime(ts: number): string {
  const d = new Date(ts)
  return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

export function CommunityModal({
  open,
  initialTab = 'global',
  theme,
  soundEnabled,
  activePetId,
  nickname,
  friends,
  peers,
  globalMessages,
  privateChats,
  unreadByFriend,
  openTabsCount,
  totalOnlineLearners,
  onClose,
  onChangeNickname,
  onOpenPetSelector,
  onAddFriend,
  onMarkFriendRead,
  onSendGlobal,
  onSendPrivate,
}: CommunityModalProps) {
  const [tab, setTab] = useState<CommunityTab>(initialTab)
  const [selectedFriendId, setSelectedFriendId] = useState<string>(friends[0]?.id || 'peer-minh-anh')
  const [inputText, setInputText] = useState('')
  const [newFriendInput, setNewFriendInput] = useState('')
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(nickname)

  const feedEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      feedEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [open, tab, globalMessages.length, privateChats, selectedFriendId])

  if (!open) return null

  const activeFriend = friends.find((f) => f.id === selectedFriendId) || friends[0]
  const currentMessages =
    tab === 'global' ? globalMessages : activeFriend ? privateChats[activeFriend.id] || [] : []

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!inputText.trim()) return
    playCuteSfx('click', soundEnabled)
    if (tab === 'global') {
      onSendGlobal(inputText)
    } else if (tab === 'private' && activeFriend) {
      onSendPrivate(activeFriend.id, inputText)
    }
    setInputText('')
  }

  const handleChipClick = (hanzi: string) => {
    playCuteSfx('click', soundEnabled)
    if (tab === 'global') {
      onSendGlobal(hanzi)
    } else if (tab === 'private' && activeFriend) {
      onSendPrivate(activeFriend.id, hanzi)
    }
  }

  const handleAddFriendSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFriendInput.trim()) return
    playCuteSfx('correct', soundEnabled)
    const id = onAddFriend(newFriendInput)
    setNewFriendInput('')
    if (id) {
      setSelectedFriendId(id)
      setTab('private')
    }
  }

  const handleOpenPrivateWith = (peer: StudyPeer) => {
    playCuteSfx('click', soundEnabled)
    const id = onAddFriend(peer)
    if (id) {
      setSelectedFriendId(id)
      onMarkFriendRead(id)
      setTab('private')
    }
  }

  const myPet = getPetById(activePetId)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-sky animate-pop-in relative flex h-[88vh] max-h-[760px] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-white"
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 bg-sky-50/75 px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              {totalOnlineLearners} đang học
            </span>
            <h2 id="community-modal-title" className="text-sm font-black text-sky-950 sm:text-base">
              Cộng Đồng Học Tiếng Trung 💬
            </h2>
            <span className="hidden rounded-full border border-sky-200 bg-white px-2.5 py-0.5 text-[10px] font-bold text-sky-600 md:inline">
              {openTabsCount} tab thực + Bạn học AI luyện giao tiếp
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cộng đồng & chat"
            className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
          >
            <span>Đóng</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 px-5 py-2.5 sm:px-6">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                playCuteSfx('click', soundEnabled)
                setTab('global')
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                tab === 'global' ? 'btn-sky' : 'btn-cloud'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat Tổng
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSfx('click', soundEnabled)
                setTab('private')
                if (activeFriend) onMarkFriendRead(activeFriend.id)
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                tab === 'private' ? 'btn-sky' : 'btn-cloud'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat Riêng ({friends.length})
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSfx('click', soundEnabled)
                setTab('learners')
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                tab === 'learners' ? 'btn-sky' : 'btn-cloud'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Đang Học ({totalOnlineLearners})
            </button>
          </div>

          {/* Your Profile Strip */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                onClose()
                onOpenPetSelector()
              }}
              title="Đổi Pet đại diện"
              className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1 font-extrabold text-sky-800 hover:bg-sky-100"
            >
              <span className="h-5 w-5">
                <PetAvatar petId={activePetId} theme={theme} />
              </span>
              <span>{myPet.badgeEmoji}</span>
            </button>

            {editingName ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  onChangeNickname(nameDraft)
                  setEditingName(false)
                }}
                className="flex items-center gap-1"
              >
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  maxLength={20}
                  className="w-24 rounded-lg border border-sky-300 px-2 py-1 text-xs font-bold text-sky-900 outline-none"
                />
                <button type="submit" className="rounded-lg bg-sky-500 px-2 py-1 font-bold text-white">
                  Lưu
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setNameDraft(nickname)
                  setEditingName(true)
                }}
                className="rounded-xl border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-800 hover:bg-sky-50"
              >
                Tên: {nickname} ✏️
              </button>
            )}
          </div>
        </div>

        {/* Body Content */}
        {tab === 'learners' ? (
          <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4">
              <div className="text-sm font-black text-emerald-900">
                🟢 Hiện có {totalOnlineLearners} người đang truy cập & học tiếng Trung
              </div>
              <p className="mt-0.5 text-xs font-bold text-emerald-700">
                Gồm {openTabsCount} phiên trình duyệt đang mở đồng bộ trực tiếp và các bạn học đang ôn luyện các chủ đề bên dưới. Nhấn <strong>Nhắn riêng 💬</strong> để tập giao tiếp tiếng Trung 1-1!
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {peers.map((peer) => {
                const pet = getPetById(peer.petId)
                const alreadyFriend = friends.some((f) => f.id === peer.id)
                return (
                  <div
                    key={peer.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border-2 border-sky-100 bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-12 w-12 shrink-0">
                        <PetAvatar petId={peer.petId} theme={theme} />
                        <span
                          className={`absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white ${
                            peer.isOnline ? 'bg-emerald-500' : 'bg-slate-300'
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-black text-sky-950">{peer.name}</span>
                          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold text-sky-700">
                            Cấp {peer.level}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-sky-600">
                          {pet.badgeEmoji} Pet: {pet.name}
                        </div>
                        <p className="truncate text-[11px] font-semibold text-sky-700/80">{peer.bio}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenPrivateWith(peer)}
                      className="btn-sky shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold"
                    >
                      {alreadyFriend ? 'Nhắn riêng' : 'Kết bạn 💬'}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
            {/* Friends Sidebar in Private Chat */}
            {tab === 'private' && (
              <aside className="w-full shrink-0 border-b border-sky-100 bg-sky-50/40 p-3 md:w-64 md:border-r md:border-b-0 flex flex-col gap-2.5 overflow-y-auto">
                <form onSubmit={handleAddFriendSubmit} className="flex gap-1.5">
                  <input
                    type="text"
                    value={newFriendInput}
                    onChange={(e) => setNewFriendInput(e.target.value)}
                    placeholder="Tên bạn mới..."
                    className="min-w-0 flex-1 rounded-xl border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-bold text-sky-900 placeholder:text-sky-400 focus:border-sky-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    title="Thêm bạn để chat riêng"
                    className="btn-sky inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-extrabold"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                  </button>
                </form>

                <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-x-visible">
                  {friends.map((f) => {
                    const active = activeFriend?.id === f.id
                    const unread = unreadByFriend[f.id] || 0
                    const pet = getPetById(f.petId)
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          playCuteSfx('click', soundEnabled)
                          setSelectedFriendId(f.id)
                          onMarkFriendRead(f.id)
                        }}
                        className={`flex shrink-0 items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-left transition ${
                          active
                            ? 'border-sky-400 bg-white shadow-sm'
                            : 'border-transparent hover:bg-white/70'
                        }`}
                      >
                        <div className="relative h-9 w-9 shrink-0">
                          <PetAvatar petId={f.petId} theme={theme} />
                          <span
                            className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white ${
                              f.isOnline ? 'bg-emerald-500' : 'bg-slate-300'
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-black text-sky-950">{f.name}</span>
                            {unread > 0 && (
                              <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-black text-white">
                                {unread}
                              </span>
                            )}
                          </div>
                          <div className="truncate text-[10px] font-bold text-sky-500">
                            {pet.badgeEmoji} {f.topic}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </aside>
            )}

            {/* Chat Feed + Input */}
            <div className="flex flex-1 flex-col overflow-hidden">
              {tab === 'private' && activeFriend && (
                <div className="flex items-center justify-between border-b border-sky-100 bg-white px-4 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sky-900">
                      Đang chat riêng với {activeFriend.name}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                      {activeFriend.isOnline ? 'Trực tuyến' : 'Ngoại tuyến'}
                    </span>
                  </div>
                  <span className="hidden text-[11px] font-bold text-sky-500 sm:inline">
                    {activeFriend.bio}
                  </span>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto bg-sky-50/35 p-4">
                {currentMessages.map((m) => {
                  const isSelf = Boolean(m.isSelf)
                  return (
                    <div
                      key={m.id}
                      className={`flex items-end gap-2.5 ${isSelf ? 'flex-row-reverse' : ''}`}
                    >
                      <div className="h-9 w-9 shrink-0">
                        <PetAvatar petId={m.senderPetId} theme={theme} />
                      </div>
                      <div
                        className={`max-w-[78%] rounded-2xl border px-3.5 py-2.5 shadow-sm ${
                          isSelf
                            ? 'border-sky-400 bg-sky-500 text-white'
                            : 'border-sky-100 bg-white text-sky-950'
                        }`}
                      >
                        <div
                          className={`flex items-center justify-between gap-3 text-[10px] font-extrabold ${
                            isSelf ? 'text-sky-100' : 'text-sky-500'
                          }`}
                        >
                          <span>{m.senderName}</span>
                          <span>{formatTime(m.timestamp)}</span>
                        </div>
                        <p className="mt-0.5 text-xs font-bold leading-relaxed sm:text-sm">
                          {m.text}
                        </p>

                        {m.chineseText && (
                          <div
                            className={`mt-2 flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs ${
                              isSelf ? 'bg-sky-600/70 text-white' : 'bg-sky-50 text-sky-900'
                            }`}
                          >
                            <div>
                              <div className="font-[family-name:var(--font-hanzi)] font-black">
                                {m.chineseText}
                              </div>
                              {m.pinyin && (
                                <div className="text-[11px] font-bold opacity-85">{m.pinyin}</div>
                              )}
                              {m.viHint && (
                                <div className="text-[10px] font-semibold opacity-80">{m.viHint}</div>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakChinese(m.chineseText!, 0.9)}
                              title="Nghe phát âm tiếng Trung"
                              className={`rounded-lg p-1.5 transition ${
                                isSelf ? 'bg-white/20 hover:bg-white/30' : 'bg-white hover:bg-sky-100'
                              }`}
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
                <div ref={feedEndRef} />
              </div>

              {/* Quick Chinese Practice Chips + Composer */}
              <div className="border-t border-sky-100 bg-white p-3 space-y-2">
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {QUICK_CHINESE_CHIPS.map((c) => (
                    <button
                      key={c.hanzi}
                      type="button"
                      onClick={() => handleChipClick(c.hanzi)}
                      title={`${c.pinyin} — ${c.vi}`}
                      className="shrink-0 rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-extrabold text-sky-800 hover:bg-sky-100"
                    >
                      <span className="font-[family-name:var(--font-hanzi)]">{c.hanzi}</span>{' '}
                      <span className="text-[10px] text-sky-500">{c.vi}</span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSend} className="flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      tab === 'global'
                        ? 'Nhắn vào Chat Tổng (gõ tiếng Việt hoặc tiếng Trung)...'
                        : `Nhắn riêng cho ${activeFriend?.name || 'bạn bè'}...`
                    }
                    className="flex-1 rounded-2xl border-2 border-sky-200 bg-sky-50/40 px-4 py-2 text-xs font-bold text-sky-900 placeholder:text-sky-400 focus:border-sky-400 focus:bg-white focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="btn-sky inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span className="hidden sm:inline">Gửi</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
