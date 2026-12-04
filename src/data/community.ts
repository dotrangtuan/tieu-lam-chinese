export interface StudyPeer {
  id: string
  name: string
  petId: string
  level: number
  topic: string
  isOnline: boolean
  isStarterFriend?: boolean
  bio: string
}

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderPetId: string
  text: string
  chineseText?: string
  pinyin?: string
  viHint?: string
  timestamp: number
  isSelf?: boolean
}

export const QUICK_CHINESE_CHIPS: { hanzi: string; pinyin: string; vi: string }[] = [
  { hanzi: '你好！', pinyin: 'Nǐ hǎo!', vi: 'Xin chào!' },
  { hanzi: '一起加油！', pinyin: 'Yìqǐ jiāyóu!', vi: 'Cùng nhau cố lên!' },
  { hanzi: '我喜欢喝奶茶！', pinyin: 'Wǒ xǐhuan hē nǎichá!', vi: 'Mình thích uống trà sữa!' },
  { hanzi: '今天好开心！', pinyin: 'Jīntiān hǎo kāixīn!', vi: 'Hôm nay thật vui!' },
  { hanzi: '谢谢你！', pinyin: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' },
  { hanzi: '晚上好呀！', pinyin: 'Wǎnshang hǎo ya!', vi: 'Chào buổi tối nha!' },
]

export const STUDY_PEERS: StudyPeer[] = [
  {
    id: 'peer-minh-anh',
    name: 'Minh Anh',
    petId: 'cn-rabbit',
    level: 3,
    topic: 'Chào hỏi & Làm quen',
    isOnline: true,
    isStarterFriend: true,
    bio: 'Đang ôn phát âm 4 thanh điệu mỗi tối 🐰',
  },
  {
    id: 'peer-hoang-nam',
    name: 'Hoàng Nam',
    petId: 'mv-thor',
    level: 4,
    topic: 'Ẩm thực & Trà sữa',
    isOnline: true,
    isStarterFriend: true,
    bio: 'Fan Marvel đang cày từ vựng trà sữa ⚡',
  },
  {
    id: 'peer-khanh-vy',
    name: 'Khánh Vy',
    petId: 'cn-dragon',
    level: 2,
    topic: 'Lễ hội & Yêu thương',
    isOnline: true,
    isStarterFriend: true,
    bio: 'Tuổi Thìn thích học câu chúc Tết & Noel 🐲',
  },
  {
    id: 'peer-gia-huy',
    name: 'Gia Huy',
    petId: 'mv-iron',
    level: 5,
    topic: 'Bầu trời & Màu sắc',
    isOnline: true,
    bio: 'Yêu bạn 3000 • Đang luyện viết chữ Hán 🤖',
  },
  {
    id: 'peer-bao-ngoc',
    name: 'Bảo Ngọc',
    petId: 'west-pisces',
    level: 2,
    topic: 'Gia đình & Thú cưng',
    isOnline: true,
    bio: 'Cung Song Ngư mê nuôi mèo con 小猫 ♓',
  },
  {
    id: 'peer-thao-nhi',
    name: 'Thảo Nhi',
    petId: 'mv-groot',
    level: 3,
    topic: 'Cảm xúc & Đời sống',
    isOnline: true,
    bio: 'Chăm tưới cây XP 100 điểm mỗi ngày 🌱',
  },
  {
    id: 'peer-tuan-kiet',
    name: 'Tuấn Kiệt',
    petId: 'west-leo',
    level: 4,
    topic: 'Số đếm & Thời gian',
    isOnline: true,
    bio: 'Sư Tử chinh phục combo trắc nghiệm x8 ♌',
  },
  {
    id: 'peer-linh-chi',
    name: 'Linh Chi',
    petId: 'mv-panther',
    level: 2,
    topic: 'Chào hỏi & Làm quen',
    isOnline: false,
    bio: 'Đang nghỉ ngơi, hẹn mai học tiếp nhé 🐾',
  },
]

export function extractChineseSegment(text: string): string | undefined {
  const match = text.match(/[\u4e00-\u9fff][\u4e00-\u9fff\s，。！？、：；“”‘’]*/g)
  if (!match) return undefined
  return match.join(' ').trim()
}

export function generateBuddyReply(
  userText: string,
  peer: StudyPeer
): Omit<ChatMessage, 'id' | 'timestamp'> {
  const lower = userText.toLowerCase()

  if (lower.includes('你好') || lower.includes('chào') || lower.includes('hello') || lower.includes('hi')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: `你好呀！Rất vui được cùng bạn học chủ đề "${peer.topic}" nhé!`,
      chineseText: '你好呀！很高兴认识你！',
      pinyin: 'Nǐ hǎo ya! Hěn gāoxìng rènshi nǐ!',
      viHint: 'Chào bạn nha! Rất vui được làm quen với bạn!',
    }
  }

  if (lower.includes('奶茶') || lower.includes('trà sữa') || lower.includes('ăn') || lower.includes('uống')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '我也超级喜欢喝奶茶！Học xong 10 thẻ nhớ tụi mình tự thưởng trà sữa nha 🧋',
      chineseText: '我也喜欢喝奶茶！',
      pinyin: 'Wǒ yě xǐhuan hē nǎichá!',
      viHint: 'Mình cũng thích uống trà sữa nữa!',
    }
  }

  if (lower.includes('谢谢') || lower.includes('cảm ơn')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '不客气！Đừng khách sáo nhé, chúng mình cùng tiến bộ nha 💙',
      chineseText: '不客气，我们一起加油！',
      pinyin: 'Bú kèqi, wǒmen yìqǐ jiāyóu!',
      viHint: 'Đừng khách sáo, chúng mình cùng cố lên!',
    }
  }

  if (lower.includes('圣诞') || lower.includes('noel') || lower.includes('giáng sinh')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '圣诞快乐！Chúc bạn Giáng Sinh ấm áp và học thêm thật nhiều từ mới 🎄❄️',
      chineseText: '祝你圣诞快乐！',
      pinyin: 'Zhù nǐ Shèngdàn kuàilè!',
      viHint: 'Chúc bạn Giáng Sinh vui vẻ!',
    }
  }

  if (lower.includes('新年') || lower.includes('tết') || lower.includes('红包') || lower.includes('lì xì')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '新年快乐，恭喜发财！Gửi bạn một phong bao lì xì +100 điểm tinh thần nè 🧧',
      chineseText: '新年快乐，恭喜发财！',
      pinyin: 'Xīnnián kuàilè, gōngxǐ fācái!',
      viHint: 'Chúc mừng năm mới, cung hỉ phát tài!',
    }
  }

  if (lower.includes('爱') || lower.includes('valentine') || lower.includes('yêu')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '情人节快乐！Câu này ngọt xỉu luôn đó 💝',
      chineseText: '情人节快乐，每天都要开心哦！',
      pinyin: 'Qíngrénjié kuàilè, měitiān dōu yào kāixīn o!',
      viHint: 'Valentine vui vẻ, ngày nào cũng phải thật vui nhé!',
    }
  }

  if (lower.includes('再见') || lower.includes('tạm biệt') || lower.includes('ngủ') || lower.includes('晚安')) {
    return {
      senderId: peer.id,
      senderName: peer.name,
      senderPetId: peer.petId,
      text: '明天见！Ngủ ngon và giữ chuỗi Streak ngày mai học tiếp nhé ☁️',
      chineseText: '晚安，明天见！',
      pinyin: 'Wǎn’ān, míngtiān jiàn!',
      viHint: 'Ngủ ngon, ngày mai gặp lại nhé!',
    }
  }

  const defaults = [
    {
      text: `太棒了！Mình đang ôn "${peer.topic}", bạn học tới chủ đề nào rồi?`,
      chineseText: '太棒了，一起加油！',
      pinyin: 'Tài bàng le, yìqǐ jiāyóu!',
      viHint: 'Tuyệt quá, cùng cố lên nhé!',
    },
    {
      text: 'Bạn thử đổi sang các Pet 12 Con Giáp hay Marvel chưa? Nhìn cưng xỉu luôn!',
      chineseText: '你的宠物真可爱！',
      pinyin: 'Nǐ de chǒngwù zhēn kě’ài!',
      viHint: 'Thú cưng của bạn dễ thương thật đấy!',
    },
    {
      text: 'Mỗi ngày lật 10 thẻ nhớ và viết 3 chữ trên bảng 米字格 là nhớ siêu lâu luôn đó!',
      chineseText: '每天学习一点点！',
      pinyin: 'Měitiān xuéxí yìdiǎndiǎn!',
      viHint: 'Mỗi ngày học một chút xíu!',
    },
  ]
  const pick = defaults[Math.floor(Math.random() * defaults.length)]
  return {
    senderId: peer.id,
    senderName: peer.name,
    senderPetId: peer.petId,
    ...pick,
  }
}

export const INITIAL_GLOBAL_MESSAGES: ChatMessage[] = [
  {
    id: 'gm-1',
    senderId: 'peer-minh-anh',
    senderName: 'Minh Anh',
    senderPetId: 'cn-rabbit',
    text: 'Chào mọi người tối nay! Hôm nay mình mới thuộc xong chủ đề Chào hỏi nè~',
    chineseText: '大家晚上好，一起加油！',
    pinyin: 'Dàjiā wǎnshang hǎo, yìqǐ jiāyóu!',
    viHint: 'Chào buổi tối mọi người, cùng cố lên nhé!',
    timestamp: Date.now() - 1000 * 60 * 8,
  },
  {
    id: 'gm-2',
    senderId: 'peer-hoang-nam',
    senderName: 'Hoàng Nam',
    senderPetId: 'mv-thor',
    text: 'Có ai đang cày từ vựng trà sữa giống mình không? Bấm loa nghe đọc dễ nhớ ghê 🧋',
    chineseText: '我想喝一杯冰奶茶！',
    pinyin: 'Wǒ xiǎng hē yì bēi bīng nǎichá!',
    viHint: 'Mình muốn uống một ly trà sữa đá!',
    timestamp: Date.now() - 1000 * 60 * 4,
  },
  {
    id: 'gm-3',
    senderId: 'peer-khanh-vy',
    senderName: 'Khánh Vy',
    senderPetId: 'cn-dragon',
    text: 'Mình vừa đổi sang Pet Rồng Xanh nè 🐲 Chúc cả phòng học thật vui!',
    chineseText: '祝大家学习开心！',
    pinyin: 'Zhù dàjiā xuéxí kāixīn!',
    viHint: 'Chúc mọi người học tập vui vẻ!',
    timestamp: Date.now() - 1000 * 60 * 1,
  },
]

export const INITIAL_PRIVATE_CHATS: Record<string, ChatMessage[]> = {
  'peer-minh-anh': [
    {
      id: 'pm-1',
      senderId: 'peer-minh-anh',
      senderName: 'Minh Anh',
      senderPetId: 'cn-rabbit',
      text: 'Chào bạn mới! Nhắn thử "你好" bằng tiếng Trung với mình đi nè 🐰',
      chineseText: '你好，我们是好朋友！',
      pinyin: 'Nǐ hǎo, wǒmen shì hǎo péngyou!',
      viHint: 'Xin chào, chúng mình là bạn tốt nhé!',
      timestamp: Date.now() - 1000 * 60 * 5,
    },
  ],
  'peer-hoang-nam': [
    {
      id: 'pm-2',
      senderId: 'peer-hoang-nam',
      senderName: 'Hoàng Nam',
      senderPetId: 'mv-thor',
      text: 'Ê bạn ơi, thử mini-game Ghép Đôi Mây Xanh chưa? Vui lắm luôn ⚡',
      chineseText: '我们去玩游戏吧！',
      pinyin: 'Wǒmen qù wán yóuxì ba!',
      viHint: 'Chúng mình đi chơi trò chơi thôi!',
      timestamp: Date.now() - 1000 * 60 * 12,
    },
  ],
  'peer-khanh-vy': [
    {
      id: 'pm-3',
      senderId: 'peer-khanh-vy',
      senderName: 'Khánh Vy',
      senderPetId: 'cn-dragon',
      text: 'Chào bạn! Có gì thắc mắc về 4 thanh điệu cứ nhắn mình nha 🐲',
      chineseText: '加油哦！',
      pinyin: 'Jiāyóu o!',
      viHint: 'Cố lên nha!',
      timestamp: Date.now() - 1000 * 60 * 20,
    },
  ],
}
