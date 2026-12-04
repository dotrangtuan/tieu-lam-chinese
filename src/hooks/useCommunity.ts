import {
  limitToLast,
  onDisconnect,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  serverTimestamp,
  set,
  update,
} from 'firebase/database'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { extractChineseSegment, generateBuddyReply, type StudyPeer } from '../data/community'
import { rtdb } from '../lib/firebase'

export interface OnlineLearner {
  clientId: string
  friendCode: string
  name: string
  petId: string
  level: number
  topic: string
  lastSeen: number
}

export interface FriendContact {
  friendCode: string
  name: string
  petId: string
  isAi?: boolean
  topic?: string
  lastText?: string
  lastTimestamp?: number
}

export interface RealtimeMessage {
  id: string
  senderId: string
  senderFriendCode: string
  senderName: string
  senderPetId: string
  text: string
  chineseText?: string
  pinyin?: string
  viHint?: string
  timestamp: number
  isSelf?: boolean
}

const COMMUNITY_STORAGE_KEY = 'tieu-lam-realtime-profile-v1'
const AI_BUDDY_CODE = 'AI-TIEULAM'
const CLIENT_ID = `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

const AI_STUDY_PEER: StudyPeer = {
  id: AI_BUDDY_CODE,
  name: 'Tiểu Lam (AI Luyện Nói)',
  petId: 'tieu-lam',
  level: 5,
  topic: 'Trợ lý luyện hội thoại',
  isOnline: true,
  bio: 'Luôn online để bạn luyện tập nhắn tin tiếng Trung mọi lúc ✨',
}

function generateFriendCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return `TL-${out}`
}

export function getPrivateRoomId(codeA: string, codeB: string): string {
  return [codeA.trim().toUpperCase(), codeB.trim().toUpperCase()].sort().join('__')
}

interface StoredCommunityProfile {
  friendCode: string
  nickname: string
  friends: FriendContact[]
  aiMessages: RealtimeMessage[]
  unreadByCode: Record<string, number>
}

const INITIAL_AI_MESSAGES: RealtimeMessage[] = [
  {
    id: 'ai-welcome-1',
    senderId: AI_BUDDY_CODE,
    senderFriendCode: AI_BUDDY_CODE,
    senderName: 'Tiểu Lam (AI Luyện Nói)',
    senderPetId: 'tieu-lam',
    text: 'Chào bạn! Khi chưa có bạn bè online, bạn có thể luyện nhắn tiếng Trung với mình hoặc chia sẻ Mã Bạn Bè để chat thật với bạn bè nhé!',
    chineseText: '你好，我们一起练习中文吧！',
    pinyin: 'Nǐ hǎo, wǒmen yìqǐ liànxí Zhōngwén ba!',
    viHint: 'Xin chào, chúng mình cùng luyện tiếng Trung nhé!',
    timestamp: Date.now() - 60000,
  },
]

function loadStoredProfile(): StoredCommunityProfile {
  const defaultProfile: StoredCommunityProfile = {
    friendCode: generateFriendCode(),
    nickname: 'Bạn nhỏ',
    friends: [
      {
        friendCode: AI_BUDDY_CODE,
        name: 'Tiểu Lam (AI Luyện Nói)',
        petId: 'tieu-lam',
        isAi: true,
        topic: 'Luyện giao tiếp 24/7',
      },
    ],
    aiMessages: INITIAL_AI_MESSAGES,
    unreadByCode: {},
  }

  if (typeof window === 'undefined') return defaultProfile
  try {
    const raw = window.localStorage.getItem(COMMUNITY_STORAGE_KEY)
    if (!raw) return defaultProfile
    const parsed = JSON.parse(raw) as Partial<StoredCommunityProfile>
    const friendCode =
      typeof parsed.friendCode === 'string' && /^TL-[A-Z0-9]{4,8}$/.test(parsed.friendCode)
        ? parsed.friendCode
        : defaultProfile.friendCode
    const nickname =
      typeof parsed.nickname === 'string' && parsed.nickname.trim()
        ? parsed.nickname.trim().slice(0, 24)
        : 'Bạn nhỏ'
    const friends =
      Array.isArray(parsed.friends) && parsed.friends.length > 0
        ? parsed.friends
        : defaultProfile.friends

    if (!friends.some((f) => f.friendCode === AI_BUDDY_CODE)) {
      friends.push(defaultProfile.friends[0])
    }

    return {
      friendCode,
      nickname,
      friends,
      aiMessages:
        Array.isArray(parsed.aiMessages) && parsed.aiMessages.length > 0
          ? parsed.aiMessages
          : INITIAL_AI_MESSAGES,
      unreadByCode: parsed.unreadByCode || {},
    }
  } catch {
    return defaultProfile
  }
}

function loadInitialState(): { profile: StoredCommunityProfile; invitedCode: string | null } {
  const base = loadStoredProfile()
  if (typeof window === 'undefined') {
    return { profile: base, invitedCode: null }
  }
  try {
    const params = new URLSearchParams(window.location.search)
    const inviteCode = params.get('addFriend')?.trim().toUpperCase()
    const inviteName = params.get('name')?.trim().slice(0, 24)
    if (inviteCode && /^TL-[A-Z0-9]{4,8}$/.test(inviteCode) && inviteCode !== base.friendCode) {
      const exists = base.friends.some((f) => f.friendCode === inviteCode)
      const nextFriends = exists
        ? base.friends
        : [
            {
              friendCode: inviteCode,
              name: inviteName || `Bạn (${inviteCode})`,
              petId: 'tieu-lam',
            },
            ...base.friends,
          ]
      return {
        profile: { ...base, friends: nextFriends },
        invitedCode: inviteCode,
      }
    }
  } catch {
    // Ignore URL parsing errors
  }
  return { profile: base, invitedCode: null }
}

export function useCommunity(activePetId: string, level: number, currentTopicLabel: string) {
  const [initialState] = useState(loadInitialState)
  const [profile, setProfile] = useState<StoredCommunityProfile>(initialState.profile)
  const [onlineLearners, setOnlineLearners] = useState<OnlineLearner[]>([])
  const [globalMessages, setGlobalMessages] = useState<RealtimeMessage[]>([])
  const [roomMessagesState, setRoomMessagesState] = useState<{
    roomId: string
    messages: RealtimeMessage[]
  }>({ roomId: '', messages: [] })
  const [activeFriendCode, setActiveFriendCode] = useState<string>(
    initialState.invitedCode || AI_BUDDY_CODE
  )
  const [connected, setConnected] = useState<boolean>(false)
  const [invitedOnLoad] = useState<string | null>(initialState.invitedCode)
  const clientIdRef = useRef<string>(CLIENT_ID)

  // Persist local profile & friend list
  useEffect(() => {
    try {
      window.localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(profile))
    } catch {
      // Ignore quota errors
    }
  }, [profile])

  // Clean ?addFriend= query param after reading it cleanly on initial state
  useEffect(() => {
    if (!invitedOnLoad || typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    params.delete('addFriend')
    params.delete('name')
    const nextSearch = params.toString()
    const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
    window.history.replaceState({}, '', cleanUrl)
  }, [invitedOnLoad])

  // 1. Firebase Realtime Presence (real connected users count + onDisconnect cleanup)
  useEffect(() => {
    const clientId = clientIdRef.current
    const presenceRef = ref(rtdb, `presence/${clientId}`)
    const connectedRef = ref(rtdb, '.info/connected')

    const writePresence = () => {
      set(presenceRef, {
        clientId,
        friendCode: profile.friendCode,
        name: profile.nickname.slice(0, 24),
        petId: activePetId,
        level,
        topic: currentTopicLabel.slice(0, 60),
        lastSeen: Date.now(),
      }).catch(() => {})
    }

    const unsubConnected = onValue(connectedRef, (snap) => {
      const isConn = Boolean(snap.val())
      setConnected(isConn)
      if (isConn) {
        onDisconnect(presenceRef)
          .remove()
          .then(() => writePresence())
          .catch(() => writePresence())
      }
    })

    const heartbeat = window.setInterval(() => {
      writePresence()
    }, 30000)

    return () => {
      window.clearInterval(heartbeat)
      unsubConnected()
    }
  }, [profile.friendCode, profile.nickname, activePetId, level, currentTopicLabel])

  // Listen to all online learners
  useEffect(() => {
    const allPresenceRef = ref(rtdb, 'presence')
    return onValue(allPresenceRef, (snapshot) => {
      const raw = snapshot.val() as Record<string, OnlineLearner> | null
      if (!raw) {
        setOnlineLearners([])
        return
      }
      const cutoff = Date.now() - 120000
      const list = Object.values(raw).filter((entry) => entry && entry.lastSeen >= cutoff)
      // Sort self first, then newest
      list.sort((a, b) => {
        if (a.clientId === clientIdRef.current) return -1
        if (b.clientId === clientIdRef.current) return 1
        return b.lastSeen - a.lastSeen
      })
      setOnlineLearners(list)
    })
  }, [])

  // 2. Listen to Global Chat (/global_messages)
  useEffect(() => {
    const globalQuery = query(
      ref(rtdb, 'global_messages'),
      orderByChild('timestamp'),
      limitToLast(60)
    )
    return onValue(globalQuery, (snapshot) => {
      const raw = snapshot.val() as Record<string, Omit<RealtimeMessage, 'id'>> | null
      if (!raw) {
        setGlobalMessages([])
        return
      }
      const list: RealtimeMessage[] = Object.entries(raw)
        .map(([id, val]) => ({
          ...val,
          id,
          isSelf: val.senderFriendCode === profile.friendCode,
        }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
      setGlobalMessages(list)
    })
  }, [profile.friendCode])

  // 3. Listen to User Inbox (/user_inboxes/{myFriendCode}) so incoming private messages auto-add/notify
  useEffect(() => {
    const inboxRef = ref(rtdb, `user_inboxes/${profile.friendCode}`)
    return onValue(inboxRef, (snapshot) => {
      const raw = snapshot.val() as Record<
        string,
        {
          fromCode: string
          fromName: string
          fromPetId: string
          lastText: string
          timestamp: number
        }
      > | null
      if (!raw) return

      setProfile((prev) => {
        let changed = false
        const nextFriends = [...prev.friends]
        const nextUnread = { ...prev.unreadByCode }

        for (const item of Object.values(raw)) {
          if (!item || item.fromCode === prev.friendCode) continue
          const idx = nextFriends.findIndex((f) => f.friendCode === item.fromCode)
          if (idx === -1) {
            changed = true
            nextFriends.unshift({
              friendCode: item.fromCode,
              name: item.fromName,
              petId: item.fromPetId,
              lastText: item.lastText,
              lastTimestamp: item.timestamp,
            })
            nextUnread[item.fromCode] = (nextUnread[item.fromCode] || 0) + 1
          } else {
            const existing = nextFriends[idx]
            if (
              existing.lastTimestamp !== item.timestamp ||
              existing.name !== item.fromName ||
              existing.petId !== item.fromPetId
            ) {
              changed = true
              nextFriends[idx] = {
                ...existing,
                name: item.fromName,
                petId: item.fromPetId,
                lastText: item.lastText,
                lastTimestamp: item.timestamp,
              }
              if (activeFriendCode !== item.fromCode) {
                nextUnread[item.fromCode] = (nextUnread[item.fromCode] || 0) + 1
              }
            }
          }
        }

        if (!changed) return prev
        return {
          ...prev,
          friends: nextFriends,
          unreadByCode: nextUnread,
        }
      })
    })
  }, [profile.friendCode, activeFriendCode])

  // 4. Listen to active Private Room (/private_rooms/{roomId}/messages)
  const currentRoomId =
    activeFriendCode && activeFriendCode !== AI_BUDDY_CODE
      ? getPrivateRoomId(profile.friendCode, activeFriendCode)
      : ''

  useEffect(() => {
    if (!currentRoomId) return
    const roomQuery = query(
      ref(rtdb, `private_rooms/${currentRoomId}/messages`),
      orderByChild('timestamp'),
      limitToLast(60)
    )
    return onValue(roomQuery, (snapshot) => {
      const raw = snapshot.val() as Record<string, Omit<RealtimeMessage, 'id'>> | null
      if (!raw) {
        setRoomMessagesState({ roomId: currentRoomId, messages: [] })
        return
      }
      const list: RealtimeMessage[] = Object.entries(raw)
        .map(([id, val]) => ({
          ...val,
          id,
          isSelf: val.senderFriendCode === profile.friendCode,
        }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
      setRoomMessagesState({ roomId: currentRoomId, messages: list })
    })
  }, [currentRoomId, profile.friendCode])

  // Real count of unique online learners (or sessions if multiple tabs)
  const totalOnlineLearners = Math.max(onlineLearners.length, connected ? 1 : 0)

  const totalUnread = useMemo(
    () => Object.values(profile.unreadByCode).reduce((sum, n) => sum + n, 0),
    [profile.unreadByCode]
  )

  const setNickname = useCallback((name: string) => {
    const cleaned = name.trim().slice(0, 24) || 'Bạn nhỏ'
    setProfile((prev) => ({ ...prev, nickname: cleaned }))
  }, [])

  const addFriendByCode = useCallback(
    (codeInput: string, optionalName?: string, optionalPetId?: string): string | null => {
      const cleanCode = codeInput.trim().toUpperCase()
      if (!/^TL-[A-Z0-9]{4,8}$/.test(cleanCode)) {
        return null
      }
      if (cleanCode === profile.friendCode) {
        return null
      }

      const onlineMatch = onlineLearners.find((l) => l.friendCode === cleanCode)
      const resolvedName = optionalName || onlineMatch?.name || `Bạn (${cleanCode})`
      const resolvedPet = optionalPetId || onlineMatch?.petId || 'tieu-lam'

      setProfile((prev) => {
        const idx = prev.friends.findIndex((f) => f.friendCode === cleanCode)
        if (idx >= 0) {
          const updated = [...prev.friends]
          updated[idx] = {
            ...updated[idx],
            name: optionalName || onlineMatch?.name || updated[idx].name,
            petId: optionalPetId || onlineMatch?.petId || updated[idx].petId,
          }
          return { ...prev, friends: updated }
        }
        return {
          ...prev,
          friends: [
            {
              friendCode: cleanCode,
              name: resolvedName,
              petId: resolvedPet,
            },
            ...prev.friends,
          ],
        }
      })

      setActiveFriendCode(cleanCode)
      return cleanCode
    },
    [onlineLearners, profile.friendCode]
  )

  const markFriendRead = useCallback((friendCode: string) => {
    setProfile((prev) => {
      if (!prev.unreadByCode[friendCode]) return prev
      return {
        ...prev,
        unreadByCode: {
          ...prev.unreadByCode,
          [friendCode]: 0,
        },
      }
    })
  }, [])

  const selectFriend = useCallback(
    (friendCode: string) => {
      setActiveFriendCode(friendCode)
      markFriendRead(friendCode)
    },
    [markFriendRead]
  )

  const sendGlobalMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim().slice(0, 400)
      if (!text) return
      const chineseText = extractChineseSegment(text)
      const payload: Record<string, unknown> = {
        senderId: clientIdRef.current,
        senderFriendCode: profile.friendCode,
        senderName: profile.nickname,
        senderPetId: activePetId,
        text,
        timestamp: serverTimestamp(),
      }
      if (chineseText) {
        payload.chineseText = chineseText
      }
      await push(ref(rtdb, 'global_messages'), payload)
    },
    [activePetId, profile.friendCode, profile.nickname]
  )

  const sendPrivateMessage = useCallback(
    async (targetFriendCode: string, rawText: string) => {
      const text = rawText.trim().slice(0, 400)
      if (!text) return

      // Special AI practice friend (runs locally when user wants to practice solo)
      if (targetFriendCode === AI_BUDDY_CODE) {
        const userMsg: RealtimeMessage = {
          id: `ai-u-${Date.now()}`,
          senderId: clientIdRef.current,
          senderFriendCode: profile.friendCode,
          senderName: profile.nickname,
          senderPetId: activePetId,
          text,
          chineseText: extractChineseSegment(text),
          timestamp: Date.now(),
          isSelf: true,
        }
        setProfile((prev) => ({
          ...prev,
          aiMessages: [...prev.aiMessages, userMsg].slice(-60),
        }))

        window.setTimeout(() => {
          const reply = generateBuddyReply(text, AI_STUDY_PEER)
          const aiMsg: RealtimeMessage = {
            id: `ai-r-${Date.now()}`,
            senderId: AI_BUDDY_CODE,
            senderFriendCode: AI_BUDDY_CODE,
            senderName: reply.senderName,
            senderPetId: reply.senderPetId,
            text: reply.text,
            chineseText: reply.chineseText,
            pinyin: reply.pinyin,
            viHint: reply.viHint,
            timestamp: Date.now(),
          }
          setProfile((prev) => ({
            ...prev,
            aiMessages: [...prev.aiMessages, aiMsg].slice(-60),
          }))
        }, 650)
        return
      }

      // Real human-to-human Firebase Realtime Database private room
      const roomId = getPrivateRoomId(profile.friendCode, targetFriendCode)
      const chineseText = extractChineseSegment(text)
      const payload: Record<string, unknown> = {
        senderId: clientIdRef.current,
        senderFriendCode: profile.friendCode,
        senderName: profile.nickname,
        senderPetId: activePetId,
        text,
        timestamp: serverTimestamp(),
      }
      if (chineseText) {
        payload.chineseText = chineseText
      }
      await push(ref(rtdb, `private_rooms/${roomId}/messages`), payload)

      // Notify recipient's inbox so they receive the message thread automatically
      await update(ref(rtdb, `user_inboxes/${targetFriendCode}/${profile.friendCode}`), {
        fromCode: profile.friendCode,
        fromName: profile.nickname,
        fromPetId: activePetId,
        lastText: text,
        timestamp: Date.now(),
      })
    },
    [activePetId, profile.friendCode, profile.nickname]
  )

  const activeRoomMessages =
    roomMessagesState.roomId === currentRoomId ? roomMessagesState.messages : []

  const currentPrivateMessages =
    activeFriendCode === AI_BUDDY_CODE ? profile.aiMessages : activeRoomMessages

  return {
    connected,
    clientId: CLIENT_ID,
    friendCode: profile.friendCode,
    nickname: profile.nickname,
    setNickname,
    friends: profile.friends,
    onlineLearners,
    totalOnlineLearners,
    globalMessages,
    activeFriendCode,
    currentPrivateMessages,
    unreadByCode: profile.unreadByCode,
    totalUnread,
    invitedOnLoad,
    addFriendByCode,
    selectFriend,
    sendGlobalMessage,
    sendPrivateMessage,
  }
}
