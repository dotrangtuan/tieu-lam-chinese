import { Award, CheckCircle2, Flame, Gamepad2, RefreshCw, Sparkles, Volume2, XCircle } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { TOPICS, VOCAB_WORDS, type VocabWord } from '../data/curriculum'
import type { LearningProgress } from '../hooks/useLearningProgress'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { ColoredPinyin } from './ColoredPinyin'
import { MascotTieuLam, type MascotMood } from './MascotTieuLam'

interface QuizViewProps {
  selectedTopicId: string
  onSelectTopic: (topicId: string) => void
  progress: LearningProgress
  onAddXp: (amount: number) => void
  onToggleMastered: (wordId: string, forceState?: boolean) => void
}

type QuizSubMode = 'mixed' | 'matching'
type QuestionKind = 'listen-pick' | 'hanzi-to-vi' | 'vi-to-hanzi'

interface QuizQuestion {
  kind: QuestionKind
  target: VocabWord
  options: VocabWord[]
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function generateQuizQuestions(pool: VocabWord[], count = 8): QuizQuestion[] {
  const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length))
  const kinds: QuestionKind[] = ['listen-pick', 'hanzi-to-vi', 'vi-to-hanzi']

  return picked.map((target, idx) => {
    const distractors = shuffleArray(VOCAB_WORDS.filter((w) => w.id !== target.id)).slice(0, 3)
    const options = shuffleArray([target, ...distractors])
    return {
      kind: kinds[idx % kinds.length],
      target,
      options,
    }
  })
}

interface MatchTile {
  uid: string
  wordId: string
  kind: 'hanzi' | 'vi'
  label: string
  sub?: string
}

function generateMatchBoard(pool: VocabWord[]): MatchTile[] {
  const chosen = shuffleArray(pool).slice(0, 6)
  const tiles: MatchTile[] = []
  chosen.forEach((w) => {
    tiles.push({
      uid: `h-${w.id}`,
      wordId: w.id,
      kind: 'hanzi',
      label: w.hanzi,
      sub: w.pinyin,
    })
    tiles.push({
      uid: `v-${w.id}`,
      wordId: w.id,
      kind: 'vi',
      label: w.meaning,
    })
  })
  return shuffleArray(tiles)
}

export function QuizView({
  selectedTopicId,
  onSelectTopic,
  progress,
  onAddXp,
  onToggleMastered,
}: QuizViewProps) {
  const [subMode, setSubMode] = useState<QuizSubMode>('mixed')

  const pool = useMemo(() => {
    return selectedTopicId === 'all'
      ? VOCAB_WORDS
      : VOCAB_WORDS.filter((w) => w.topicId === selectedTopicId)
  }, [selectedTopicId])

  // Mixed Quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => generateQuizQuestions(pool))
  const [qIdx, setQIdx] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [quizDone, setQuizDone] = useState(false)

  // Matching Game state
  const [matchTiles, setMatchTiles] = useState<MatchTile[]>(() => generateMatchBoard(pool))
  const [selectedTiles, setSelectedTiles] = useState<MatchTile[]>([])
  const [matchedIds, setMatchedIds] = useState<string[]>([])
  const [wrongPair, setWrongPair] = useState<string[]>([])
  const [matchMoves, setMatchMoves] = useState(0)

  const restartQuiz = useCallback(
    (customPool = pool) => {
      setQuestions(generateQuizQuestions(customPool))
      setQIdx(0)
      setSelectedOptionId(null)
      setScore(0)
      setCombo(0)
      setQuizDone(false)
    },
    [pool]
  )

  const restartMatch = useCallback(
    (customPool = pool) => {
      setMatchTiles(generateMatchBoard(customPool))
      setSelectedTiles([])
      setMatchedIds([])
      setWrongPair([])
      setMatchMoves(0)
    },
    [pool]
  )

  const handleTopicChange = (topicId: string) => {
    onSelectTopic(topicId)
    const nextPool =
      topicId === 'all' ? VOCAB_WORDS : VOCAB_WORDS.filter((w) => w.topicId === topicId)
    restartQuiz(nextPool)
    restartMatch(nextPool)
  }

  const currentQuestion = questions[qIdx]

  const handleAnswer = (opt: VocabWord) => {
    if (!currentQuestion || selectedOptionId) return
    setSelectedOptionId(opt.id)

    const isCorrect = opt.id === currentQuestion.target.id
    if (isCorrect) {
      const nextCombo = combo + 1
      setCombo(nextCombo)
      setScore((s) => s + 1)
      onAddXp(12 + (nextCombo >= 3 ? 5 : 0))
      onToggleMastered(currentQuestion.target.id, true)
      playCuteSfx('correct', progress.soundEnabled)
      speakChinese(currentQuestion.target.hanzi, 0.92)
    } else {
      setCombo(0)
      playCuteSfx('wrong', progress.soundEnabled)
    }
  }

  const handleNextQuestion = () => {
    playCuteSfx('click', progress.soundEnabled)
    if (qIdx + 1 >= questions.length) {
      setQuizDone(true)
      playCuteSfx('levelup', progress.soundEnabled)
    } else {
      const nextIdx = qIdx + 1
      setQIdx(nextIdx)
      setSelectedOptionId(null)
      if (questions[nextIdx]?.kind === 'listen-pick') {
        setTimeout(() => {
          speakChinese(questions[nextIdx].target.hanzi, 0.88)
        }, 200)
      }
    }
  }

  // Matching tile logic
  const handleSelectTile = (tile: MatchTile) => {
    if (matchedIds.includes(tile.wordId) || wrongPair.length > 0) return
    if (selectedTiles.some((t) => t.uid === tile.uid)) return

    if (tile.kind === 'hanzi') {
      speakChinese(tile.label, 0.92)
    } else {
      playCuteSfx('click', progress.soundEnabled)
    }

    const nextSelected = [...selectedTiles, tile]
    setSelectedTiles(nextSelected)

    if (nextSelected.length === 2) {
      setMatchMoves((m) => m + 1)
      const [first, second] = nextSelected
      if (first.wordId === second.wordId && first.kind !== second.kind) {
        const updatedMatched = [...matchedIds, first.wordId]
        setMatchedIds(updatedMatched)
        setSelectedTiles([])
        onAddXp(10)
        if (updatedMatched.length === 6) {
          onAddXp(20)
          playCuteSfx('levelup', progress.soundEnabled)
        } else {
          playCuteSfx('correct', progress.soundEnabled)
        }
      } else {
        playCuteSfx('wrong', progress.soundEnabled)
        setWrongPair([first.uid, second.uid])
        setTimeout(() => {
          setSelectedTiles([])
          setWrongPair([])
        }, 620)
      }
    }
  }

  const mascotMood: MascotMood = useMemo(() => {
    if (subMode === 'matching') {
      return matchedIds.length === 6 ? 'cheering' : 'happy'
    }
    if (quizDone) return score >= Math.ceil(questions.length * 0.7) ? 'cheering' : 'happy'
    if (!selectedOptionId) return 'thinking'
    return selectedOptionId === currentQuestion?.target.id ? 'excited' : 'sad'
  }, [subMode, matchedIds.length, quizDone, score, questions.length, selectedOptionId, currentQuestion])

  const mascotMsg = useMemo(() => {
    if (subMode === 'matching') {
      if (matchedIds.length === 6) return 'Hoàn hảo luôn! Bạn ghép sạch bảng mây xanh rồi! 🎉'
      return `Chạm 1 ô chữ Hán và 1 ô nghĩa tiếng Việt tương ứng nhé! (${matchedIds.length}/6 cặp)`
    }
    if (quizDone) {
      return `Xuất sắc! Bạn trả lời đúng ${score}/${questions.length} câu hỏi rồi đó! 🌟`
    }
    if (!selectedOptionId) {
      if (currentQuestion?.kind === 'listen-pick') return 'Lắng nghe thật kỹ và chọn chữ Hán đúng nhé! 🎧'
      return 'Chọn đáp án chính xác nhất bên dưới nào~ ☁️'
    }
    if (selectedOptionId === currentQuestion?.target.id) {
      return combo >= 3
        ? `Quá đỉnh! Combo x${combo} liên tiếp luôn! 🔥`
        : 'Chính xác! +12 XP cho bạn nè~ 太棒了！'
    }
    return `Tiếc quá! Đáp án đúng là "${currentQuestion?.target.hanzi}" (${currentQuestion?.target.meaning}) nhé!`
  }, [subMode, matchedIds.length, quizDone, score, questions.length, selectedOptionId, currentQuestion, combo])

  return (
    <div className="space-y-5 animate-pop-in">
      {/* Top Bar: Sub-mode & Topic */}
      <div className="card-sky-soft rounded-3xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playCuteSfx('click', progress.soundEnabled)
                setSubMode('mixed')
              }}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm ${
                subMode === 'mixed' ? 'btn-sky' : 'btn-cloud'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Trắc nghiệm & Nghe
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSfx('click', progress.soundEnabled)
                setSubMode('matching')
              }}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold sm:text-sm ${
                subMode === 'matching' ? 'btn-sky' : 'btn-cloud'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              Ghép Đôi Mây Xanh
            </button>
          </div>

          <button
            type="button"
            onClick={() => (subMode === 'mixed' ? restartQuiz() : restartMatch())}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Chơi ván mới
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-sky-100 pt-3">
          <button
            type="button"
            onClick={() => handleTopicChange('all')}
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
              onClick={() => handleTopicChange(t.id)}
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
      </div>

      {/* Mascot Coach */}
      <div className="flex justify-center">
        <MascotTieuLam
          mood={mascotMood}
          size="sm"
          theme={progress.theme}
          petId={progress.petId}
          message={mascotMsg}
        />
      </div>

      {/* Mixed Quiz */}
      {subMode === 'mixed' && currentQuestion && !quizDone && (
        <div className="card-sky mx-auto max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-700">
              Câu {qIdx + 1} / {questions.length}
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sky-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 transition-all duration-300"
                style={{ width: `${((qIdx + (selectedOptionId ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>
            {combo >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">
                <Flame className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                x{combo}
              </span>
            )}
          </div>

          {/* Question Prompt */}
          <div className="rounded-2xl border-2 border-sky-100 bg-sky-50/70 p-6 text-center">
            {currentQuestion.kind === 'listen-pick' && (
              <div className="space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Nghe phát âm & chọn chữ Hán đúng
                </div>
                <div className="flex justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => speakChinese(currentQuestion.target.hanzi, 0.92)}
                    className="btn-sky inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-base font-extrabold"
                  >
                    <Volume2 className="h-5 w-5" />
                    Nghe câu hỏi
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(currentQuestion.target.hanzi, 0.65)}
                    className="btn-cloud rounded-2xl px-4 py-3 text-sm font-extrabold"
                  >
                    Chậm
                  </button>
                </div>
              </div>
            )}

            {currentQuestion.kind === 'hanzi-to-vi' && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Từ tiếng Trung này có nghĩa là gì?
                </div>
                <div className="font-[family-name:var(--font-hanzi)] text-5xl font-black text-sky-950">
                  {currentQuestion.target.hanzi}
                </div>
                <ColoredPinyin
                  pinyin={currentQuestion.target.pinyin}
                  tones={currentQuestion.target.tones}
                  showColors={progress.showToneColors}
                  className="text-lg"
                />
              </div>
            )}

            {currentQuestion.kind === 'vi-to-hanzi' && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  Chọn chữ Hán tương ứng với nghĩa
                </div>
                <div className="text-2xl font-black text-sky-900 sm:text-3xl">
                  “{currentQuestion.target.meaning}”
                </div>
                <div className="text-xs font-bold text-sky-500">
                  Gợi ý âm Hán-Việt: {currentQuestion.target.hanViet}
                </div>
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id
              const isTarget = opt.id === currentQuestion.target.id

              let cardStyle = 'btn-cloud text-left'
              if (selectedOptionId) {
                if (isTarget) {
                  cardStyle =
                    'border-2 border-emerald-500 border-b-4 bg-emerald-50 text-emerald-900'
                } else if (isSelected) {
                  cardStyle = 'border-2 border-rose-400 border-b-4 bg-rose-50 text-rose-900'
                } else {
                  cardStyle = 'border-2 border-sky-100 bg-white/60 opacity-60'
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!!selectedOptionId}
                  onClick={() => handleAnswer(opt)}
                  className={`flex items-center justify-between rounded-2xl p-4 transition-all ${cardStyle}`}
                >
                  {currentQuestion.kind === 'hanzi-to-vi' ? (
                    <div>
                      <div className="text-base font-extrabold">{opt.meaning}</div>
                      {selectedOptionId && (
                        <div className="text-xs font-bold text-sky-600">
                          {opt.hanzi} ({opt.pinyin})
                        </div>
                      )}
                    </div>
                  ) : (
                    <div>
                      <div className="font-[family-name:var(--font-hanzi)] text-2xl font-black">
                        {opt.hanzi}
                      </div>
                      <ColoredPinyin
                        pinyin={opt.pinyin}
                        tones={opt.tones}
                        showColors={progress.showToneColors}
                        className="text-sm"
                      />
                      {selectedOptionId && (
                        <div className="mt-0.5 text-xs font-bold text-sky-700">{opt.meaning}</div>
                      )}
                    </div>
                  )}

                  {selectedOptionId && isTarget && (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />
                  )}
                  {selectedOptionId && isSelected && !isTarget && (
                    <XCircle className="h-6 w-6 shrink-0 text-rose-500" />
                  )}
                </button>
              )
            })}
          </div>

          {selectedOptionId && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleNextQuestion}
                className="btn-sky rounded-2xl px-6 py-2.5 text-sm font-extrabold"
              >
                {qIdx + 1 >= questions.length ? 'Xem kết quả 🎉' : 'Câu tiếp theo →'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quiz Result Summary */}
      {subMode === 'mixed' && quizDone && (
        <div className="card-sky mx-auto max-w-lg rounded-3xl p-8 text-center space-y-4">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 text-sky-500">
            <Award className="h-11 w-11" />
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-black text-sky-900">
            Hoàn thành bài kiểm tra!
          </h3>
          <p className="text-base font-bold text-sky-700">
            Bạn đạt <span className="text-2xl font-black text-sky-500">{score}</span> /{' '}
            {questions.length} câu chính xác 🌟
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => restartQuiz()}
              className="btn-sky rounded-2xl px-6 py-3 text-sm font-extrabold"
            >
              Làm bài mới 🔄
            </button>
          </div>
        </div>
      )}

      {/* Matching Pair Game */}
      {subMode === 'matching' && (
        <div className="card-sky mx-auto max-w-3xl rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <div className="text-sm font-extrabold text-sky-800">
              Đã ghép: <span className="text-sky-500">{matchedIds.length}/6</span> cặp
            </div>
            <div className="text-xs font-extrabold text-sky-600">Số lượt chạm: {matchMoves}</div>
          </div>

          {matchedIds.length === 6 ? (
            <div className="rounded-3xl border-2 border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-3">
              <div className="text-5xl">🎉☁️✨</div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-black text-emerald-900">
                Tuyệt vời! Bạn ghép đúng hết trong {matchMoves} lượt!
              </h3>
              <p className="text-sm font-bold text-emerald-700">
                Thưởng nóng +20 XP hoàn thành bảng Mây Xanh!
              </p>
              <button
                type="button"
                onClick={() => restartMatch()}
                className="btn-mint mt-2 rounded-2xl px-6 py-3 text-sm font-extrabold"
              >
                Chơi ván mới 🔄
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {matchTiles.map((tile) => {
                const isMatched = matchedIds.includes(tile.wordId)
                const isSelected = selectedTiles.some((t) => t.uid === tile.uid)
                const isWrong = wrongPair.includes(tile.uid)

                return (
                  <button
                    key={tile.uid}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectTile(tile)}
                    className={`flex min-h-[96px] flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-all ${
                      isMatched
                        ? 'scale-95 border-emerald-200 bg-emerald-50 text-emerald-600 opacity-50'
                        : isWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-700 animate-pulse'
                          : isSelected
                            ? 'border-sky-500 border-b-4 bg-sky-100 text-sky-900 -translate-y-0.5 shadow-md'
                            : 'btn-cloud'
                    }`}
                  >
                    {tile.kind === 'hanzi' ? (
                      <>
                        <span className="font-[family-name:var(--font-hanzi)] text-2xl font-black">
                          {tile.label}
                        </span>
                        <span className="mt-1 text-xs font-bold text-sky-500">{tile.sub}</span>
                      </>
                    ) : (
                      <span className="text-sm font-extrabold leading-snug">{tile.label}</span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
