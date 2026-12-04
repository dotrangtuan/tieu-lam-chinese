import { CheckCircle2, Eraser, Eye, EyeOff, Info, Sparkles, Undo2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TOPICS, VOCAB_WORDS } from '../data/curriculum'
import { THEMES } from '../data/themes'
import type { LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import { SpeakButton } from './SpeakButton'

interface WritingViewProps {
  selectedTopicId: string
  onSelectTopic: (topicId: string) => void
  initialWordId?: string
  progress: LearningProgress
  onAddXp: (amount: number) => void
  onMarkWritten: (wordId: string) => void
}

interface Stroke {
  color: string
  width: number
  points: { x: number; y: number }[]
}

const BRUSH_COLORS = [
  { name: 'Xanh thiên thanh', hex: '#0EA5E9' },
  { name: 'Đỏ lễ hội', hex: '#E11D48' },
  { name: 'Xanh thông Noel', hex: '#15803D' },
  { name: 'Hồng Valentine', hex: '#EC4899' },
  { name: 'Vàng hoa mai', hex: '#D97706' },
]

const STROKE_RULES = [
  { title: '1. Ngang trước, sổ sau', demo: '十 (一 rồi 丨)' },
  { title: '2. Phẩy trước, mác sau', demo: '人 (丿 rồi ㇏)' },
  { title: '3. Trên trước, dưới sau', demo: '三 (từ trên xuống)' },
  { title: '4. Trái trước, phải sau', demo: '你好 (bộ 亻 trước)' },
  { title: '5. Ngoài trước, trong sau', demo: '问 (khung 门 trước)' },
  { title: '6. Vào trước, đóng sau', demo: '日 (vẽ trong rồi đóng đáy)' },
]

export function WritingView({
  selectedTopicId,
  onSelectTopic,
  initialWordId,
  progress,
  onAddXp,
  onMarkWritten,
}: WritingViewProps) {
  const wordsInTopic = useMemo(() => {
    return selectedTopicId === 'all'
      ? VOCAB_WORDS
      : VOCAB_WORDS.filter((w) => w.topicId === selectedTopicId)
  }, [selectedTopicId])

  const [selectedWordId, setSelectedWordId] = useState<string>(
    initialWordId || wordsInTopic[0]?.id || VOCAB_WORDS[0].id
  )
  const [charIdx, setCharIdx] = useState(0)
  const [showGuide, setShowGuide] = useState(true)
  const activeTheme = THEMES[progress.theme]
  const [brushColor, setBrushColor] = useState(activeTheme.defaultBrushColor)
  const [brushWidth, setBrushWidth] = useState(12)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [savedNotice, setSavedNotice] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)
  const activeStrokeRef = useRef<Stroke | null>(null)

  const currentWord = useMemo(() => {
    return (
      wordsInTopic.find((w) => w.id === selectedWordId) ||
      VOCAB_WORDS.find((w) => w.id === selectedWordId) ||
      wordsInTopic[0] ||
      VOCAB_WORDS[0]
    )
  }, [wordsInTopic, selectedWordId])

  const characters = useMemo(() => Array.from(currentWord.hanzi), [currentWord.hanzi])
  const activeChar = characters[Math.min(charIdx, characters.length - 1)] || characters[0]

  const drawCanvas = useCallback(
    (strokeList: Stroke[], previewStroke?: Stroke | null) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const size = Math.round(rect.width)
      if (size === 0) return

      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr
        canvas.height = size * dpr
      }

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, size, size)

      // Mi-zi-ge themed grid lines
      ctx.strokeStyle = activeTheme.canvasGridMajor
      ctx.lineWidth = 1.5
      ctx.setLineDash([6, 6])

      // Cross lines
      ctx.beginPath()
      ctx.moveTo(size / 2, 0)
      ctx.lineTo(size / 2, size)
      ctx.moveTo(0, size / 2)
      ctx.lineTo(size, size / 2)
      ctx.stroke()

      // Diagonal lines
      ctx.strokeStyle = activeTheme.canvasGridMinor
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(size, size)
      ctx.moveTo(size, 0)
      ctx.lineTo(0, size)
      ctx.stroke()
      ctx.setLineDash([])

      // Faint Hanzi Guide
      if (showGuide && activeChar) {
        ctx.fillStyle = activeTheme.canvasGuideColor
        ctx.font = `700 ${Math.round(size * 0.72)}px "Noto Sans SC", "PingFang SC", sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(activeChar, size / 2, size / 2 + size * 0.03)
      }

      // Draw all strokes smoothly
      const allStrokes = previewStroke ? [...strokeList, previewStroke] : strokeList
      for (const stroke of allStrokes) {
        if (stroke.points.length === 0) continue
        ctx.strokeStyle = stroke.color
        ctx.fillStyle = stroke.color
        ctx.lineWidth = stroke.width
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        if (stroke.points.length === 1) {
          ctx.beginPath()
          ctx.arc(stroke.points[0].x * size, stroke.points[0].y * size, stroke.width / 2, 0, Math.PI * 2)
          ctx.fill()
          continue
        }

        ctx.beginPath()
        ctx.moveTo(stroke.points[0].x * size, stroke.points[0].y * size)
        for (let i = 1; i < stroke.points.length - 1; i++) {
          const xc = ((stroke.points[i].x + stroke.points[i + 1].x) / 2) * size
          const yc = ((stroke.points[i].y + stroke.points[i + 1].y) / 2) * size
          ctx.quadraticCurveTo(stroke.points[i].x * size, stroke.points[i].y * size, xc, yc)
        }
        const last = stroke.points[stroke.points.length - 1]
        ctx.lineTo(last.x * size, last.y * size)
        ctx.stroke()
      }

      ctx.restore()
    },
    [activeChar, showGuide, activeTheme]
  )

  useEffect(() => {
    drawCanvas(strokes)
  }, [strokes, drawCanvas])

  useEffect(() => {
    const onResize = () => drawCanvas(strokes)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [strokes, drawCanvas])

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    const pt = getNormalizedPoint(e)
    const newStroke: Stroke = {
      color: brushColor,
      width: brushWidth,
      points: [pt],
    }
    activeStrokeRef.current = newStroke
    drawCanvas(strokes, newStroke)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return
    const pt = getNormalizedPoint(e)
    activeStrokeRef.current.points.push(pt)
    drawCanvas(strokes, activeStrokeRef.current)
  }

  const finishStroke = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return
    isDrawingRef.current = false
    const finished = activeStrokeRef.current
    activeStrokeRef.current = null
    setStrokes((prev) => [...prev, finished])
  }

  const handleUndo = () => {
    playCuteSfx('click', progress.soundEnabled)
    setStrokes((prev) => prev.slice(0, -1))
  }

  const handleClear = () => {
    playCuteSfx('click', progress.soundEnabled)
    setStrokes([])
  }

  const handleCompleteChar = () => {
    if (strokes.length === 0) return
    playCuteSfx('correct', progress.soundEnabled)
    onMarkWritten(currentWord.id)
    onAddXp(15)
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2000)
  }

  const selectWord = (wordId: string) => {
    playCuteSfx('click', progress.soundEnabled)
    setSelectedWordId(wordId)
    setCharIdx(0)
    setStrokes([])
  }

  return (
    <div className="space-y-5 animate-pop-in">
      {/* Topic Picker */}
      <div className="card-sky-soft rounded-3xl p-4">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onSelectTopic('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
              selectedTopicId === 'all'
                ? 'bg-sky-500 text-white'
                : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
            }`}
          >
            🌈 Tất cả
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                onSelectTopic(t.id)
                const first = VOCAB_WORDS.find((w) => w.topicId === t.id)
                if (first) selectWord(first.id)
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                selectedTopicId === t.id
                  ? 'bg-sky-500 text-white'
                  : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
              }`}
            >
              {t.emoji} {t.title}
            </button>
          ))}
        </div>

        {/* Word Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-sky-100 pt-3">
          {wordsInTopic.map((w) => {
            const active = w.id === currentWord.id
            const written = progress.writtenIds.includes(w.id)
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => selectWord(w.id)}
                className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                    : written
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      : 'border-sky-200 bg-white text-sky-800 hover:bg-sky-50'
                }`}
              >
                <span className="font-[family-name:var(--font-hanzi)] text-sm">{w.hanzi}</span>
                {written && !active && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Writing Pad Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Canvas Area */}
        <div className="card-sky rounded-3xl p-5 sm:p-6 lg:col-span-7 flex flex-col items-center space-y-4">
          {/* Active Word Info + Char Tabs */}
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-[family-name:var(--font-hanzi)] text-2xl font-black text-sky-900">
                  {currentWord.hanzi}
                </span>
                <ColoredPinyin
                  pinyin={currentWord.pinyin}
                  tones={currentWord.tones}
                  showColors={progress.showToneColors}
                />
                <SpeakButton text={currentWord.hanzi} size="sm" />
              </div>
              <div className="text-xs font-bold text-sky-700">
                {currentWord.meaning} • {currentWord.strokeCount} nét
              </div>
            </div>

            {characters.length > 1 && (
              <div className="flex items-center gap-1.5 rounded-2xl border border-sky-200 bg-sky-50 p-1">
                {characters.map((ch, i) => (
                  <button
                    key={`${ch}-${i}`}
                    type="button"
                    onClick={() => {
                      setCharIdx(i)
                      setStrokes([])
                    }}
                    className={`h-9 w-9 rounded-xl font-[family-name:var(--font-hanzi)] text-lg font-black transition ${
                      i === charIdx ? 'bg-sky-500 text-white shadow' : 'text-sky-700 hover:bg-white'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mi-zi-ge Writing Canvas */}
          <div className="relative w-full max-w-[340px] aspect-square overflow-hidden rounded-3xl border-4 border-sky-300 bg-white shadow-inner">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              className="h-full w-full touch-none cursor-crosshair"
            />
            {savedNotice && (
              <div className="animate-pop-in absolute inset-x-4 bottom-4 rounded-2xl bg-emerald-500 px-4 py-2 text-center text-xs font-extrabold text-white shadow-lg">
                Tuyệt vời! Bạn đã hoàn thành tập viết +15 XP 🌟
              </div>
            )}
          </div>

          {/* Brush & Canvas Controls */}
          <div className="flex w-full flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              {BRUSH_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.name}
                  onClick={() => setBrushColor(c.hex)}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${
                    brushColor === c.hex ? 'scale-125 border-sky-900 shadow' : 'border-white shadow-sm'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <select
                aria-label="Độ dày nét bút"
                value={brushWidth}
                onChange={(e) => setBrushWidth(Number(e.target.value))}
                className="ml-1 rounded-xl border border-sky-200 bg-sky-50 px-2 py-1 text-xs font-extrabold text-sky-800 outline-none"
              >
                <option value={8}>Nét mảnh</option>
                <option value={12}>Nét vừa</option>
                <option value={18}>Nét đậm</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGuide((g) => !g)}
                className="btn-cloud inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold"
              >
                {showGuide ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {showGuide ? 'Ẩn mẫu' : 'Hiện mẫu'}
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={strokes.length === 0}
                className="btn-cloud inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold disabled:opacity-50"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Lùi nét
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={strokes.length === 0}
                className="btn-cloud inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold disabled:opacity-50"
              >
                <Eraser className="h-3.5 w-3.5" />
                Xóa
              </button>
            </div>
          </div>

          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={handleCompleteChar}
            className="btn-mint inline-flex w-full max-w-[340px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            Hoàn thành luyện viết (+15 XP)
          </button>
        </div>

        {/* Right: Character Details & Stroke Order Rules */}
        <div className="space-y-4 lg:col-span-5">
          <div className="card-sky rounded-3xl p-5 space-y-3">
            <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-black text-sky-900">
              <Info className="h-5 w-5 text-sky-500" />
              Thông tin chữ “{activeChar}”
            </h3>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
              <div className="rounded-2xl border border-sky-100 bg-sky-50/80 p-3">
                <div className="text-sky-500">Bộ thủ chính</div>
                <div className="mt-0.5 text-sm font-black text-sky-900">{currentWord.radical}</div>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-sky-50/80 p-3">
                <div className="text-sky-500">Âm Hán-Việt</div>
                <div className="mt-0.5 text-sm font-black text-sky-900">{currentWord.hanViet}</div>
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3 text-xs font-bold leading-relaxed text-amber-900">
              <span className="font-black">Mẹo nhớ chữ: </span>
              {currentWord.mnemonic}
            </div>
          </div>

          <div className="card-sky rounded-3xl p-5 space-y-3">
            <h3 className="font-[family-name:var(--font-display)] text-base font-black text-sky-900">
              6 Quy tắc vàng khi viết chữ Hán ✍️
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {STROKE_RULES.map((r) => (
                <div
                  key={r.title}
                  className="flex items-center justify-between rounded-xl border border-sky-100 bg-sky-50/60 px-3 py-2 text-xs"
                >
                  <span className="font-extrabold text-sky-800">{r.title}</span>
                  <span className="font-[family-name:var(--font-hanzi)] font-bold text-sky-600">
                    {r.demo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
