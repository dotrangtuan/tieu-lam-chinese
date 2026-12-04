export interface ToneInfo {
  tone: 1 | 2 | 3 | 4 | 0
  name: string
  mark: string
  contour: string
  description: string
  viTip: string
  svgPath: string
  color: string
  bgClass: string
  borderClass: string
  textClass: string
}

export interface ToneSampleSet {
  base: string
  label: string
  items: {
    tone: 1 | 2 | 3 | 4
    pinyin: string
    hanzi: string
    meaning: string
  }[]
}

export interface PinyinSound {
  symbol: string
  sampleHanzi: string
  samplePinyin: string
  viTip: string
  group: 'initial' | 'final'
}

export const TONES_INFO: ToneInfo[] = [
  {
    tone: 1,
    name: 'Thanh 1 (Âm bình)',
    mark: 'ā',
    contour: '55 — Cao & ngang đều',
    description: 'Giữ cao độ ổn định ở mức cao từ đầu đến cuối, không lên không xuống.',
    viTip: 'Giống như ngân giọng ngang cao, trong trẻo (như chữ "a~" khi ngân nốt cao).',
    svgPath: 'M 14 22 L 106 22',
    color: '#0EA5E9',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-300',
    textClass: 'text-sky-600',
  },
  {
    tone: 2,
    name: 'Thanh 2 (Dương bình)',
    mark: 'á',
    contour: '35 — Đi lên dứt khoát',
    description: 'Bắt đầu từ mức trung bình rồi vuốt cao lên như đang hỏi ngạc nhiên.',
    viTip: 'Rất gần với dấu sắc ("á") trong tiếng Việt, nhưng vuốt mượt và sáng hơn.',
    svgPath: 'M 14 54 Q 60 44 106 20',
    color: '#10B981',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
    textClass: 'text-emerald-600',
  },
  {
    tone: 3,
    name: 'Thanh 3 (Thượng thanh)',
    mark: 'ǎ',
    contour: '214 — Xuống thấp rồi vút lên',
    description: 'Hạ giọng xuống trầm thấp trước rồi uốn cong nhẹ lên ở cuối.',
    viTip: 'Gần giống dấu hỏi ("ả") kéo nhẹ đuôi lên khi đứng một mình.',
    svgPath: 'M 14 48 Q 52 76 106 32',
    color: '#8B5CF6',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-300',
    textClass: 'text-violet-600',
  },
  {
    tone: 4,
    name: 'Thanh 4 (Khứ thanh)',
    mark: 'à',
    contour: '51 — Giáng mạnh từ cao xuống',
    description: 'Rơi nhanh, mạnh và dứt khoát từ cao xuống thấp.',
    viTip: 'Đọc nhanh dứt khoát như khi ra lệnh hoặc khẳng định chắc nịch ("à!" ngắn gọn).',
    svgPath: 'M 14 20 Q 65 40 106 72',
    color: '#F43F5E',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-300',
    textClass: 'text-rose-600',
  },
]

export const TONE_SAMPLE_SETS: ToneSampleSet[] = [
  {
    base: 'ma',
    label: 'Bộ âm "ma" kinh điển',
    items: [
      { tone: 1, pinyin: 'mā', hanzi: '妈', meaning: 'Mẹ' },
      { tone: 2, pinyin: 'má', hanzi: '麻', meaning: 'Cây gai / Tê' },
      { tone: 3, pinyin: 'mǎ', hanzi: '马', meaning: 'Con ngựa' },
      { tone: 4, pinyin: 'mà', hanzi: '骂', meaning: 'Mắng' },
    ],
  },
  {
    base: 'ba',
    label: 'Bộ âm "ba"',
    items: [
      { tone: 1, pinyin: 'bā', hanzi: '八', meaning: 'Số 8' },
      { tone: 2, pinyin: 'bá', hanzi: '拔', meaning: 'Nhổ lên' },
      { tone: 3, pinyin: 'bǎ', hanzi: '把', meaning: 'Cầm / Nắm' },
      { tone: 4, pinyin: 'bà', hanzi: '爸', meaning: 'Bố / Ba' },
    ],
  },
  {
    base: 'lan',
    label: 'Bộ âm "lan" (xanh lam)',
    items: [
      { tone: 1, pinyin: 'lān', hanzi: '阑', meaning: 'Màn chắn (ít dùng)' },
      { tone: 2, pinyin: 'lán', hanzi: '蓝', meaning: 'Màu xanh lam' },
      { tone: 3, pinyin: 'lǎn', hanzi: '懒', meaning: 'Lười biếng' },
      { tone: 4, pinyin: 'làn', hanzi: '烂', meaning: 'Rực rỡ / Nhừ' },
    ],
  },
]

export const PINYIN_SOUNDS: PinyinSound[] = [
  // Key Initials (Thanh mẫu)
  { symbol: 'b', sampleHanzi: '爸', samplePinyin: 'bà', viTip: 'Đọc như "p" không bật hơi (giống "b" nhẹ trong tiếng Việt)', group: 'initial' },
  { symbol: 'p', sampleHanzi: '怕', samplePinyin: 'pà', viTip: 'Bật hơi mạnh từ hai môi ("phờ" bật hơi)', group: 'initial' },
  { symbol: 'm', sampleHanzi: '妈', samplePinyin: 'mā', viTip: 'Giống hệt âm "m" tiếng Việt', group: 'initial' },
  { symbol: 'f', sampleHanzi: '飞', samplePinyin: 'fēi', viTip: 'Giống âm "ph" (f) tiếng Việt', group: 'initial' },
  { symbol: 'd', sampleHanzi: '大', samplePinyin: 'dà', viTip: 'Đọc như "t" nhẹ không bật hơi', group: 'initial' },
  { symbol: 't', sampleHanzi: '天', samplePinyin: 'tiān', viTip: 'Giống "th" tiếng Việt nhưng bật hơi rõ ràng', group: 'initial' },
  { symbol: 'n', sampleHanzi: '你', samplePinyin: 'nǐ', viTip: 'Giống âm "n" tiếng Việt', group: 'initial' },
  { symbol: 'l', sampleHanzi: '蓝', samplePinyin: 'lán', viTip: 'Giống âm "l" tiếng Việt', group: 'initial' },
  { symbol: 'g', sampleHanzi: '哥', samplePinyin: 'gē', viTip: 'Đọc như "c/k" nhẹ không bật hơi', group: 'initial' },
  { symbol: 'k', sampleHanzi: '看', samplePinyin: 'kàn', viTip: 'Đọc như "kh" bật hơi mạnh từ cuống họng', group: 'initial' },
  { symbol: 'h', sampleHanzi: '好', samplePinyin: 'hǎo', viTip: 'Giống "kh" nhẹ kết hợp "h"', group: 'initial' },
  { symbol: 'j', sampleHanzi: '家', samplePinyin: 'jiā', viTip: 'Giống "ch" nhẹ không bật hơi, đầu lưỡi chạm răng dưới', group: 'initial' },
  { symbol: 'q', sampleHanzi: '七', samplePinyin: 'qī', viTip: 'Giống "ch" bật hơi mạnh (bật luồng gió ra)', group: 'initial' },
  { symbol: 'x', sampleHanzi: '小', samplePinyin: 'xiǎo', viTip: 'Giống "x" nhẹ, đầu lưỡi thả lỏng', group: 'initial' },
  { symbol: 'zh', sampleHanzi: '中', samplePinyin: 'zhōng', viTip: 'Uốn lưỡi lên vòm miệng, đọc "tr" không bật hơi', group: 'initial' },
  { symbol: 'ch', sampleHanzi: '茶', samplePinyin: 'chá', viTip: 'Uốn lưỡi đọc "ch/tr" và bật hơi thật mạnh', group: 'initial' },
  { symbol: 'sh', sampleHanzi: '水', samplePinyin: 'shuǐ', viTip: 'Uốn lưỡi đọc như "s" nặng tiếng Việt', group: 'initial' },
  { symbol: 'r', sampleHanzi: '人', samplePinyin: 'rén', viTip: 'Uốn lưỡi, rung nhẹ (lai giữa "r" và "d")', group: 'initial' },
  { symbol: 'z', sampleHanzi: '再', samplePinyin: 'zài', viTip: 'Đầu lưỡi chạm răng cửa, đọc "ch/d" nhẹ không uốn lưỡi', group: 'initial' },
  { symbol: 'c', sampleHanzi: '菜', samplePinyin: 'cài', viTip: 'Đầu lưỡi chạm răng cửa, đọc "x/ch" bật hơi mạnh', group: 'initial' },
  { symbol: 's', sampleHanzi: '三', samplePinyin: 'sān', viTip: 'Đọc thẳng lưỡi như "x" sắc nét', group: 'initial' },

  // Key Finals (Vận mẫu)
  { symbol: 'a', sampleHanzi: '啊', samplePinyin: 'ā', viTip: 'Mở rộng miệng đọc như "a" tiếng Việt', group: 'final' },
  { symbol: 'o', sampleHanzi: '哦', samplePinyin: 'ō', viTip: 'Tròn môi đọc gần như "ô/uô"', group: 'final' },
  { symbol: 'e', sampleHanzi: '喝', samplePinyin: 'hē', viTip: 'Đọc gần giống "ơ" hơi kéo về cổ họng', group: 'final' },
  { symbol: 'i', sampleHanzi: '一', samplePinyin: 'yī', viTip: 'Đọc như "i" tiếng Việt (sau zh/ch/sh/z/c/s đọc thành "ư")', group: 'final' },
  { symbol: 'u', sampleHanzi: '五', samplePinyin: 'wǔ', viTip: 'Tròn môi đọc như "u" tiếng Việt', group: 'final' },
  { symbol: 'ü', sampleHanzi: '雨', samplePinyin: 'yǔ', viTip: 'Khẩu hình tròn môi chữ "u" nhưng phát ra âm "uy/i"', group: 'final' },
  { symbol: 'ai', sampleHanzi: '爱', samplePinyin: 'ài', viTip: 'Giống vần "ai" tiếng Việt', group: 'final' },
  { symbol: 'ei', sampleHanzi: '杯', samplePinyin: 'bēi', viTip: 'Giống vần "ây" tiếng Việt', group: 'final' },
  { symbol: 'ao', sampleHanzi: '好', samplePinyin: 'hǎo', viTip: 'Giống vần "ao" tiếng Việt', group: 'final' },
  { symbol: 'ou', sampleHanzi: '口', samplePinyin: 'kǒu', viTip: 'Giống vần "âu" đọc tròn môi hơn', group: 'final' },
  { symbol: 'an', sampleHanzi: '蓝', samplePinyin: 'lán', viTip: 'Giống vần "an" tiếng Việt', group: 'final' },
  { symbol: 'en', sampleHanzi: '门', samplePinyin: 'mén', viTip: 'Giống vần "ân" tiếng Việt', group: 'final' },
  { symbol: 'ang', sampleHanzi: '糖', samplePinyin: 'táng', viTip: 'Giống vần "ang" kéo dài âm mũi', group: 'final' },
  { symbol: 'eng', sampleHanzi: '冷', samplePinyin: 'lěng', viTip: 'Giống "âng" đọc vang mũi', group: 'final' },
  { symbol: 'ong', sampleHanzi: '红', samplePinyin: 'hóng', viTip: 'Giống "ung" tròn môi', group: 'final' },
]
