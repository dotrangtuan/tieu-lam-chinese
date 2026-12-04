import { Check, Copy, Link2, MessageCircle, Send, UserPlus, Users, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { QUICK_CHINESE_CHIPS } from '../data/community'
import { getPetById } from '../data/pets'
import type { ThemeId } from '../data/themes'
import type { FriendContact, OnlineLearner, RealtimeMessage } from '../hooks/useCommunity'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { PetAvatar } from './PetAvatar'

export type CommunityTab = 'global' | 'private' | 'learners'

interface CommunityModalProps {
  open: boolean
  initialTab?: CommunityTab
  theme: ThemeId
  soundEnabled: boolean
  connected: boolean
  clientId: string
  friendCode: string
  activePetId: string
  nickname: string
  friends: FriendContact[]
  onlineLearners: OnlineLearner[]
  totalOnlineLearners: number
  globalMessages: RealtimeMessage[]
  activeFriendCode: string
  currentPrivateMessages: RealtimeMessage[]
  unreadByCode: Record<string, number>
  onClose: () => void
  onChangeNickname: (name: string) => void
  onOpenPetSelector: () => void
  onAddFriendByCode: (code: string, name?: string, petId?: string) => string | null
  onSelectFriend: (code: string) => void
  onSendGlobal: (text: string) => Promise<void>
  onSendPrivate: (friendCode: string, text: string) => Promise<void>
}

function formatTime(ts?: number): string {
  if (!ts) return ''
  return new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

export function CommunityModal({
  open,
  initialTab = 'global',
  theme,
  soundEnabled,
  connected,
  clientId,
  friendCode,
  activePetId,
  nickname,
  friends,
  onlineLearners,
  totalOnlineLearners,
  globalMessages,
  activeFriendCode,
  currentPrivateMessages,
  unreadByCode,
  onClose,
  onChangeNickname,
  onOpenPetSelector,
  onAddFriendByCode,
  onSelectFriend,
  onSendGlobal,
  onSendPrivate,
}: CommunityModalProps) {
  const [tab, setTab] = useState<CommunityTab>(initialTab)
  const [inputText, setInputText] = useState('')
  const [friendCodeInput, setFriendCodeInput] = useState('')
  const [friendError, setFriendError] = useState<string | null>(null)
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(nickname)
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [sending, setSending] = useState(false)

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
  }, [open, tab, globalMessages.length, currentPrivateMessages.length, activeFriendCode])

  if (!open) return null

  const activeFriend =
    friends.find((f) => f.friendCode === activeFriendCode) || friends[0]
  const currentMessages = tab === 'global' ? globalMessages : currentPrivateMessages

  const onlineCodes = new Set(onlineLearners.map((l) => l.friendCode))

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!inputText.trim() || sending) return
    playCuteSfx('click', soundEnabled)
    const msg = inputText
    setInputText('')
    setSending(true)
    try {
      if (tab === 'global') {
        await onSendGlobal(msg)
      } else if (tab === 'private' && activeFriend) {
        await onSendPrivate(activeFriend.friendCode, msg)
      }
    } finally {
      setSending(false)
    }
  }

  const handleChipClick = async (hanzi: string) => {
    if (sending) return
    playCuteSfx('click', soundEnabled)
    setSending(true)
    try {
      if (tab === 'global') {
        await onSendGlobal(hanzi)
      } else if (tab === 'private' && activeFriend) {
        await onSendPrivate(activeFriend.friendCode, hanzi)
      }
    } finally {
      setSending(false)
    }
  }

  const handleAddFriendSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = friendCodeInput.trim().toUpperCase()
    if (!clean) return
    if (clean === friendCode) {
      setFriendError('Đây là mã của chính bạn đó!')
      return
    }
    const added = onAddFriendByCode(clean)
    if (!added) {
      setFriendError('Mã bạn bè có dạng TL-XXXXXX (ví dụ: TL-7K9M2P)')
      return
    }
    playCuteSfx('correct', soundEnabled)
    setFriendError(null)
    setFriendCodeInput('')
    setTab('private')
  }

  const handleConnectPeer = (peer: OnlineLearner) => {
    if (peer.friendCode === friendCode) return
    playCuteSfx('click', soundEnabled)
    const added = onAddFriendByCode(peer.friendCode, peer.name, peer.petId)
    if (added) {
      onSelectFriend(added)
      setTab('private')
    }
  }

  const copyMyCode = () => {
    navigator.clipboard?.writeText(friendCode).catch(() => {})
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 1800)
  }

  const copyInviteLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?addFriend=${encodeURIComponent(
      friendCode
    )}&name=${encodeURIComponent(nickname)}`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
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
        className="card-sky animate-pop-in relative flex h-[88vh] max-h-[780px] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-white"
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 bg-sky-50/75 px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">
              <span
                className={`h-2 w-2 rounded-full ${
                  connected ? 'animate-pulse bg-emerald-500' : 'bg-amber-400'
                }`}
              />
              {totalOnlineLearners} đang học
            </span>
            <h2 id="community-modal-title" className="text-sm font-black text-sky-950 sm:text-base">
              Cộng Đồng Học Tiếng Trung (Realtime) 💬
            </h2>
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

        {/* Sub-navigation Tabs + My Friend Code */}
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
                if (activeFriend) onSelectFriend(activeFriend.friendCode)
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

          {/* Profile & Shareable Friend Code */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => {
                onClose()
                onOpenPetSelector()
              }}
              title="Đổi Pet đại diện"
              className="flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-2 py-1 font-extrabold text-sky-800 hover:bg-sky-100"
            >
              <span className="inline-block h-5 w-5 shrink-0">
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
                  maxLength={24}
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
                {nickname} ✏️
              </button>
            )}

            <button
              type="button"
              onClick={copyMyCode}
              title="Sao chép mã bạn bè để gửi cho bạn"
              className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1 font-black text-sky-700 hover:bg-sky-100"
            >
              <span>{friendCode}</span>
              {copiedCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            </button>

            <button
              type="button"
              onClick={copyInviteLink}
              title="Sao chép link mời kết bạn trực tiếp"
              className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-700 hover:bg-sky-50"
            >
              <Link2 className="h-3 w-3" />
              <span>{copiedLink ? 'Đã chép link!' : 'Mời bạn'}</span>
            </button>
          </div>
        </div>

        {/* Body Content */}
        {tab === 'learners' ? (
          <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4">
              <div className="text-sm font-black text-emerald-900">
                🟢 Hiện có {totalOnlineLearners} người đang học trực tuyến (Firebase Realtime)
              </div>
              <p className="mt-0.5 text-xs font-bold text-emerald-700">
                Bấm <strong>Mời bạn</strong> ở góc trên để gửi link kết bạn hoặc nhập mã{' '}
                <code className="rounded bg-white px-1.5 py-0.5">{friendCode}</code> ở mục Chat Riêng để nhắn tin thật 1-1 qua mọi thiết bị!
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {onlineLearners.map((peer) => {
                const isSelf = peer.clientId === clientId || peer.friendCode === friendCode
                const pet = getPetById(peer.petId)
                const alreadyFriend = friends.some((f) => f.friendCode === peer.friendCode)
                return (
                  <div
                    key={peer.clientId}
                    className="flex items-center justify-between gap-3 rounded-2xl border-2 border-sky-100 bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0">
                        <PetAvatar petId={peer.petId} theme={theme} />
                        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-black text-sky-950">
                            {peer.name} {isSelf ? '(Bạn)' : ''}
                          </span>
                          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold text-sky-700">
                            Cấp {peer.level}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-sky-600">
                          {pet.badgeEmoji} {pet.name} • {peer.friendCode}
                        </div>
                        <p className="truncate text-[11px] font-semibold text-sky-700/80">
                          Đang mở: {peer.topic}
                        </p>
                      </div>
                    </div>

                    {!isSelf && (
                      <button
                        type="button"
                        onClick={() => handleConnectPeer(peer)}
                        className="btn-sky shrink-0 rounded-xl px-3 py-1.5 text-xs font-extrabold"
                      >
                        {alreadyFriend ? 'Nhắn riêng' : 'Kết bạn 💬'}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
            {/* Friends Sidebar in Private Chat */}
            {tab === 'private' && (
              <aside className="flex w-full shrink-0 flex-col gap-2.5 overflow-y-auto border-b border-sky-100 bg-sky-50/40 p-3 md:w-68 md:border-r md:border-b-0">
                <form onSubmit={handleAddFriendSubmit} className="space-y-1">
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={friendCodeInput}
                      onChange={(e) => {
                        setFriendCodeInput(e.target.value)
                        setFriendError(null)
                      }}
                      placeholder="Nhập mã TL-XXXXXX..."
                      className="min-w-0 flex-1 rounded-xl border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-bold uppercase text-sky-900 placeholder:normal-case placeholder:text-sky-400 focus:border-sky-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      title="Thêm bạn theo mã TL-XXXXXX"
                      className="btn-sky inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-extrabold"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {friendError && (
                    <p className="text-[10px] font-bold text-rose-600">{friendError}</p>
                  )}
                </form>

                <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-x-visible">
                  {friends.map((f) => {
                    const active = activeFriend?.friendCode === f.friendCode
                    const unread = unreadByCode[f.friendCode] || 0
                    const isOnline = f.isAi || onlineCodes.has(f.friendCode)
                    const pet = getPetById(f.petId)
                    return (
                      <button
                        key={f.friendCode}
                        type="button"
                        onClick={() => {
                          playCuteSfx('click', soundEnabled)
                          onSelectFriend(f.friendCode)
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
                              isOnline ? 'bg-emerald-500' : 'bg-slate-300'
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
                            {pet.badgeEmoji} {f.isAi ? 'Trợ lý AI luyện nói' : f.friendCode}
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
                      {activeFriend.isAi
                        ? 'AI 24/7'
                        : onlineCodes.has(activeFriend.friendCode)
                          ? 'Đang online'
                          : 'Ngoại tuyến (lưu tin nhắn)'}
                    </span>
                  </div>
                  <span className="hidden text-[11px] font-bold text-sky-500 sm:inline">
                    {activeFriend.friendCode}
                  </span>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto bg-sky-50/35 p-4">
                {currentMessages.length === 0 && (
                  <div className="mx-auto my-8 max-w-sm rounded-2xl border-2 border-dashed border-sky-200 bg-white/80 p-5 text-center text-xs font-bold text-sky-700">
                    {tab === 'global'
                      ? 'Phòng Chat Tổng đang chờ lời chào đầu tiên của bạn! Bấm thử câu "你好！ Xin chào!" bên dưới nhé~ 👋'
                      : `Chưa có tin nhắn nào với ${activeFriend?.name}. Gửi "你好！" để bắt đầu trò chuyện ngay!`}
                  </div>
                )}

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
              <div className="space-y-2 border-t border-sky-100 bg-white p-3">
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {QUICK_CHINESE_CHIPS.map((c) => (
                    <button
                      key={c.hanzi}
                      type="button"
                      disabled={sending}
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
                        ? 'Nhắn vào Chat Tổng (mọi người đều đọc được)...'
                        : `Nhắn riêng cho ${activeFriend?.name || 'bạn bè'}...`
                    }
                    className="flex-1 rounded-2xl border-2 border-sky-200 bg-sky-50/40 px-4 py-2 text-xs font-bold text-sky-900 placeholder:text-sky-400 focus:border-sky-400 focus:bg-white focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-sky inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm disabled:opacity-50"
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
