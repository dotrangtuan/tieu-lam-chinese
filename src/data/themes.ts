export type ThemeId = 'sky' | 'christmas' | 'tet' | 'valentine'

export interface ThemeMeta {
  id: ThemeId
  name: string
  shortName: string
  emoji: string
  badgeText: string
  heroGreeting: string
  heroSub: string
  encouragements: string[]
  canvasGridMajor: string
  canvasGridMinor: string
  canvasGuideColor: string
  defaultBrushColor: string
  bannerWord: {
    hanzi: string
    pinyin: string
    meaning: string
  }
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  sky: {
    id: 'sky',
    name: 'Xanh Thiên Thanh',
    shortName: 'Thiên thanh',
    emoji: '☁️',
    badgeText: 'Học Tiếng Trung Dễ Thương Mỗi Ngày',
    heroGreeting: 'Xin chào! Cùng Tiểu Lam học tiếng Trung nhé ☁️',
    heroSub: 'Hôm nay bầu trời thật xanh, mình cùng học vài từ mới thật vui nha!',
    encouragements: [
      'Hôm nay bầu trời thật xanh, mình cùng học 5 từ mới nhé! 加油！',
      'Mỗi ngày một chút, tiếng Trung của bạn sẽ siêu đỉnh đó! ✨',
      'Đừng quên bấm nút loa để nghe và đọc to theo Tiểu Lam nha~ 🎵',
      'Bạn có biết âm Hán-Việt giúp người Việt nhớ chữ Hán nhanh gấp đôi không? 💡',
      'Uống một ngụm nước mát rồi chinh phục thêm vài thẻ nhớ nào! ☁️',
    ],
    canvasGridMajor: '#BAE6FD',
    canvasGridMinor: '#E0F2FE',
    canvasGuideColor: 'rgba(125, 211, 252, 0.36)',
    defaultBrushColor: '#0EA5E9',
    bannerWord: {
      hanzi: '蓝天',
      pinyin: 'lán tiān',
      meaning: 'Bầu trời xanh',
    },
  },
  christmas: {
    id: 'christmas',
    name: 'Giáng Sinh Ấm Áp',
    shortName: 'Giáng sinh',
    emoji: '🎄',
    badgeText: 'Mùa Đông Tuyết Rơi • 圣诞快乐',
    heroGreeting: 'Giáng Sinh An Lành cùng Tiểu Lam nhé! 🎄❄️',
    heroSub: 'Đội mũ ông già Noel lên và học tiếng Trung dưới trời tuyết rơi nào~',
    encouragements: [
      '圣诞快乐！Chúc bạn một mùa Giáng Sinh thật ấm áp và an lành! 🎄',
      'Học thêm 5 từ mới để ông già Noel bỏ quà vào tất nhé~ 🎁❄️',
      'Tuyết rơi ngoài trời lạnh lắm, vào học cùng Tiểu Lam cho ấm nha! ☕',
      'Thử học câu "圣诞快乐" (Shèngdàn kuàilè) để chúc bạn bè Noel vui vẻ nào!',
      'Mỗi ngôi sao nhỏ trên cây thông là một từ vựng bạn đã thuộc đấy! ⭐',
    ],
    canvasGridMajor: '#A7F3D0',
    canvasGridMinor: '#D1FAE5',
    canvasGuideColor: 'rgba(239, 68, 68, 0.22)',
    defaultBrushColor: '#DC2626',
    bannerWord: {
      hanzi: '圣诞快乐',
      pinyin: 'Shèngdàn kuàilè',
      meaning: 'Giáng sinh vui vẻ',
    },
  },
  tet: {
    id: 'tet',
    name: 'Tết Nguyên Đán',
    shortName: 'Ngày Tết',
    emoji: '🧧',
    badgeText: 'Xuân Sang Rực Rỡ • 新年快乐',
    heroGreeting: 'Chúc Mừng Năm Mới! Nhận Lì Xì XP nào 🧧🏮',
    heroSub: 'Hoa mai hoa đào nở rộ, cùng Tiểu Lam khai bút chữ Hán đầu xuân nhé!',
    encouragements: [
      '新年快乐！Chúc bạn năm mới học đâu nhớ đó, vạn sự như ý! 🧧',
      'Khai bút đầu xuân ở tab Tập viết để nhận ngay lì xì +15 XP nha~ ✍️',
      '恭喜发财！(Gōngxǐ fācái) — Chúc bạn năm mới thật nhiều may mắn! 🏮',
      'Vừa nhâm nhi mứt Tết vừa lật 5 thẻ nhớ cùng Tiểu Lam nhé! 🌸',
      'Mỗi câu trả lời đúng là một phong bao lì xì kiến thức rực rỡ! ✨',
    ],
    canvasGridMajor: '#FCD34D',
    canvasGridMinor: '#FEF3C7',
    canvasGuideColor: 'rgba(225, 29, 72, 0.22)',
    defaultBrushColor: '#E11D48',
    bannerWord: {
      hanzi: '新年快乐',
      pinyin: 'Xīnnián kuàilè',
      meaning: 'Chúc mừng năm mới',
    },
  },
  valentine: {
    id: 'valentine',
    name: 'Valentine Ngọt Ngào',
    shortName: 'Valentine',
    emoji: '💝',
    badgeText: 'Lễ Tình Nhân Ngọt Ngào • 情人节快乐',
    heroGreeting: 'Valentine Ngọt Ngào cùng Tiểu Lam nhé! 💝🍓',
    heroSub: 'Học những câu tiếng Trung dễ thương để gửi trọn yêu thương nào~',
    encouragements: [
      '情人节快乐！Chúc bạn một ngày Valentine tràn ngập yêu thương! 💝',
      'Biết cách nói "我爱你" (Wǒ ài nǐ) và "好可爱" cực kỳ ngọt ngào luôn đó~ 💕',
      'Học xong 1 bài kiểm tra để nhận hộp sô-cô-la XP từ Tiểu Lam nhé! 🍫',
      'Mỗi trái tim hồng lấp lánh là lời cổ vũ dành riêng cho bạn hôm nay! ✨',
      'Gửi tặng bạn một bông hoa hồng 玫瑰花 và thật nhiều năng lượng tích cực! 🌹',
    ],
    canvasGridMajor: '#F9A8D4',
    canvasGridMinor: '#FCE7F3',
    canvasGuideColor: 'rgba(236, 72, 153, 0.24)',
    defaultBrushColor: '#DB2777',
    bannerWord: {
      hanzi: '我爱你',
      pinyin: 'Wǒ ài nǐ',
      meaning: 'Yêu bạn thật nhiều',
    },
  },
}

export const THEME_LIST: ThemeMeta[] = [
  THEMES.sky,
  THEMES.christmas,
  THEMES.tet,
  THEMES.valentine,
]
