import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  extractChineseSegment,
  generateBuddyReply,
  INITIAL_GLOBAL_MESSAGES,
  INITIAL_PRIVATE_CHATS,
  STUDY_PEERS,
  type ChatMessage,
  type StudyPeer,
} from '../data/community'

interface CommunityState {
  nickname: string
  friends: StudyPeer[]
  globalMessages: ChatMessage[]
  privateChats: Record<string, ChatMessage[]>
  unreadByFriend: Record<string, number>
}

const COMMUNITY_STORAGE_KEY = 'tieu-lam-community-v1'
const CHANNEL_NAME = 'tieu-lam-chinese-sync'
const TAB_ID = `tab-${Math.random().toString(36).slice(2, 9)}`

function loadInitialCommunity(): CommunityState {
  const starterFriends = STUDY_PEERS.filter((p) => p.isStarterFriend)
  const fallback: CommunityState = {
    nickname: 'Bạn nhỏ',
    friends: starterFriends,
    globalMessages: INITIAL_GLOBAL_MESSAGES,
    privateChats: INITIAL_PRIVATE_CHATS,
    unreadByFriend: {},
  }
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(COMMUNITY_STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<CommunityState>
    return {
      nickname: typeof parsed.nickname === 'string' && parsed.nickname.trim() ? parsed.nickname : 'Bạn nhỏ',
      friends: Array.isArray(parsed.friends) && parsed.friends.length ? parsed.friends : starterFriends,
      globalMessages:
        Array.isArray(parsed.globalMessages) && parsed.globalMessages.length
          ? parsed.globalMessages
          : INITIAL_GLOBAL_MESSAGES,
      privateChats: parsed.privateChats || INITIAL_PRIVATE_CHATS,
      unreadByFriend: parsed.unreadByFriend || {},
    }
  } catch {
    return fallback
  }
}

type SyncEvent =
  | { type: 'heartbeat'; tabId: string; ts: number }
  | { type: 'global-msg'; msg: ChatMessage }
  | { type: 'private-msg'; friendId: string; msg: ChatMessage }

export function useCommunity(activePetId: string) {
  const [state, setState] = useState<CommunityState>(loadInitialCommunity)
  const [openTabsCount, setOpenTabsCount] = useState(1)
  const [basePeerDrift, setBasePeerDrift] = useState(0)

  const tabIdRef = useRef(TAB_ID)
  const activePeersMapRef = useRef<Map<string, number>>(new Map())
  const channelRef = useRef<BroadcastChannel | null>(null)

  // Save community data locally
  useEffect(() => {
    try {
      window.localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state])

  // Real-time multi-tab synchronization via BroadcastChannel + subtle ambient study-room counter
  useEffect(() => {
    if (typeof window === 'undefined') return

    const tabId = tabIdRef.current
    activePeersMapRef.current.set(tabId, Date.now())

    const recomputeTabs = () => {
      const cutoff = Date.now() - 10000
      for (const [id, ts] of activePeersMapRef.current.entries()) {
        if (ts < cutoff) activePeersMapRef.current.delete(id)
      }
      setOpenTabsCount(Math.max(1, activePeersMapRef.current.size))
    }

    let channel: BroadcastChannel | null = null
    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME)
      channelRef.current = channel
      channel.onmessage = (event: MessageEvent<SyncEvent>) => {
        const data = event.data
        if (!data) return
        if (data.type === 'heartbeat') {
          activePeersMapRef.current.set(data.tabId, data.ts)
          recomputeTabs()
        } else if (data.type === 'global-msg') {
          setState((prev) => {
            if (prev.globalMessages.some((m) => m.id === data.msg.id)) return prev
            return {
              ...prev,
              globalMessages: [...prev.globalMessages, { ...data.msg, isSelf: false }].slice(-60),
            }
          })
        } else if (data.type === 'private-msg') {
          setState((prev) => {
            const list = prev.privateChats[data.friendId] || []
            if (list.some((m) => m.id === data.msg.id)) return prev
            return {
              ...prev,
              privateChats: {
                ...prev.privateChats,
                [data.friendId]: [...list, { ...data.msg, isSelf: false }].slice(-60),
              },
            }
          })
        }
      }
      channel.postMessage({ type: 'heartbeat', tabId, ts: Date.now() } satisfies SyncEvent)
    }

    const heartbeatTimer = window.setInterval(() => {
      const now = Date.now()
      activePeersMapRef.current.set(tabId, now)
      channelRef.current?.postMessage({ type: 'heartbeat', tabId, ts: now } satisfies SyncEvent)
      recomputeTabs()
    }, 3500)

    const driftTimer = window.setInterval(() => {
      setBasePeerDrift((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1
        return Math.max(-2, Math.min(4, prev + delta))
      })
    }, 16000)

    return () => {
      window.clearInterval(heartbeatTimer)
      window.clearInterval(driftTimer)
      channel?.close()
      channelRef.current = null
    }
  }, [])

  const onlineBuddiesCount = useMemo(
    () => STUDY_PEERS.filter((p) => p.isOnline).length + 11 + basePeerDrift,
    [basePeerDrift]
  )

  // Total live learners = open real browser tabs + active study-room buddies
  const totalOnlineLearners = openTabsCount + onlineBuddiesCount

  const totalUnread = useMemo(
    () => Object.values(state.unreadByFriend).reduce((sum, n) => sum + n, 0),
    [state.unreadByFriend]
  )

  const setNickname = useCallback((name: string) => {
    const cleaned = name.trim() || 'Bạn nhỏ'
    setState((prev) => ({ ...prev, nickname: cleaned }))
  }, [])

  const addFriend = useCallback((peerOrName: StudyPeer | string) => {
    let targetPeer: StudyPeer
    if (typeof peerOrName === 'string') {
      const cleanName = peerOrName.trim()
      if (!cleanName) return null
      const existingByIdOrName = STUDY_PEERS.find(
        (p) => p.name.toLowerCase() === cleanName.toLowerCase()
      )
      targetPeer = existingByIdOrName || {
        id: `friend-${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36).slice(-3)}`,
        name: cleanName,
        petId: 'west-aquarius',
        level: 2,
        topic: 'Giao tiếp hàng ngày',
        isOnline: true,
        bio: 'Bạn học mới được thêm vào danh sách ✨',
      }
    } else {
      targetPeer = peerOrName
    }

    setState((prev) => {
      const exists = prev.friends.some((f) => f.id === targetPeer.id)
      const nextFriends = exists ? prev.friends : [targetPeer, ...prev.friends]
      const existingHistory = prev.privateChats[targetPeer.id] || []
      const nextHistory =
        existingHistory.length > 0
          ? existingHistory
          : [
              {
                id: `welcome-${Date.now()}`,
                senderId: targetPeer.id,
                senderName: targetPeer.name,
                senderPetId: targetPeer.petId,
                text: `Chào ${prev.nickname}! Tụi mình vừa kết bạn rồi đó, cùng luyện nói tiếng Trung nhé!`,
                chineseText: '你好，很高兴和你做朋友！',
                pinyin: 'Nǐ hǎo, hěn gāoxìng hé nǐ zuò péngyou!',
                viHint: 'Xin chào, rất vui được làm bạn với bạn!',
                timestamp: Date.now(),
              },
            ]
      return {
        ...prev,
        friends: nextFriends,
        privateChats: {
          ...prev.privateChats,
          [targetPeer.id]: nextHistory,
        },
      }
    })
    return targetPeer.id
  }, [])

  const markFriendRead = useCallback((friendId: string) => {
    setState((prev) => {
      if (!prev.unreadByFriend[friendId]) return prev
      return {
        ...prev,
        unreadByFriend: {
          ...prev.unreadByFriend,
          [friendId]: 0,
        },
      }
    })
  }, [])

  const sendGlobalMessage = useCallback(
    (rawText: string) => {
      const text = rawText.trim()
      if (!text) return

      const msg: ChatMessage = {
        id: `gm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderId: tabIdRef.current,
        senderName: state.nickname,
        senderPetId: activePetId,
        text,
        chineseText: extractChineseSegment(text),
        timestamp: Date.now(),
        isSelf: true,
      }

      setState((prev) => ({
        ...prev,
        globalMessages: [...prev.globalMessages, msg].slice(-60),
      }))
      channelRef.current?.postMessage({ type: 'global-msg', msg } satisfies SyncEvent)

      // Friendly study buddy replies in Chat Tổng to keep practice interactive
      const onlineBuddies = STUDY_PEERS.filter((p) => p.isOnline)
      const responder = onlineBuddies[Math.floor(Math.random() * onlineBuddies.length)]
      if (responder) {
        window.setTimeout(() => {
          const replyBody = generateBuddyReply(text, responder)
          const replyMsg: ChatMessage = {
            ...replyBody,
            id: `gm-reply-${Date.now()}`,
            timestamp: Date.now(),
          }
          setState((prev) => ({
            ...prev,
            globalMessages: [...prev.globalMessages, replyMsg].slice(-60),
          }))
        }, 900)
      }
    },
    [activePetId, state.nickname]
  )

  const sendPrivateMessage = useCallback(
    (friendId: string, rawText: string) => {
      const text = rawText.trim()
      if (!text) return

      const msg: ChatMessage = {
        id: `pm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderId: tabIdRef.current,
        senderName: state.nickname,
        senderPetId: activePetId,
        text,
        chineseText: extractChineseSegment(text),
        timestamp: Date.now(),
        isSelf: true,
      }

      setState((prev) => {
        const currentList = prev.privateChats[friendId] || []
        return {
          ...prev,
          privateChats: {
            ...prev.privateChats,
            [friendId]: [...currentList, msg].slice(-60),
          },
        }
      })
      channelRef.current?.postMessage({ type: 'private-msg', friendId, msg } satisfies SyncEvent)

      const targetFriend = state.friends.find((f) => f.id === friendId)
      if (targetFriend) {
        window.setTimeout(() => {
          const replyBody = generateBuddyReply(text, targetFriend)
          const replyMsg: ChatMessage = {
            ...replyBody,
            id: `pm-reply-${Date.now()}`,
            timestamp: Date.now(),
          }
          setState((prev) => {
            const currentList = prev.privateChats[friendId] || []
            return {
              ...prev,
              privateChats: {
                ...prev.privateChats,
                [friendId]: [...currentList, replyMsg].slice(-60),
              },
            }
          })
        }, 800)
      }
    },
    [activePetId, state.friends, state.nickname]
  )

  return {
    nickname: state.nickname,
    setNickname,
    friends: state.friends,
    peers: STUDY_PEERS,
    globalMessages: state.globalMessages,
    privateChats: state.privateChats,
    unreadByFriend: state.unreadByFriend,
    totalUnread,
    openTabsCount,
    totalOnlineLearners,
    addFriend,
    markFriendRead,
    sendGlobalMessage,
    sendPrivateMessage,
  }
}
