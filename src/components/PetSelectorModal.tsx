import { CheckCircle2, Search, Sparkles, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getPetById, PET_CATEGORIES, PETS, type PetCategory } from '../data/pets'
import type { ThemeId } from '../data/themes'
import { playCuteSfx, speakChinese } from '../utils/audio'
import { PetAvatar } from './PetAvatar'
import { SpeakButton } from './SpeakButton'

interface PetSelectorModalProps {
  open: boolean
  selectedPetId: string
  theme: ThemeId
  soundEnabled: boolean
  onClose: () => void
  onSelectPet: (petId: string) => void
}

export function PetSelectorModal({
  open,
  selectedPetId,
  theme,
  soundEnabled,
  onClose,
  onSelectPet,
}: PetSelectorModalProps) {
  const [category, setCategory] = useState<PetCategory | 'all'>('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PETS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.chineseName.includes(q) ||
        p.pinyin.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
      )
    })
  }, [category, query])

  if (!open) return null

  const activePet = getPetById(selectedPetId)

  const handleChoose = (petId: string, chineseName: string) => {
    playCuteSfx('correct', soundEnabled)
    onSelectPet(petId)
    speakChinese(chineseName, 0.92)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-sky animate-pop-in relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-white"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sky-100 bg-sky-50/70 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3 py-1 text-xs font-black text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Bộ Sưu Tập {PETS.length} Thú Cưng
            </span>
            <h2 id="pet-modal-title" className="hidden text-xs font-extrabold text-sky-800 sm:block sm:text-sm">
              12 Con Giáp • 12 Cung Hoàng Đạo • Anh Hùng Marvel
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chọn thú cưng"
            className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-extrabold text-sky-700 hover:bg-sky-50"
          >
            <span>Xong</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Active Pet Preview */}
        <div className="border-b border-sky-100 bg-gradient-to-r from-sky-50/80 via-white to-sky-50/80 px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="h-16 w-16 shrink-0">
                <PetAvatar petId={activePet.id} mood="cheering" theme={theme} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-black text-sky-950">
                    {activePet.badgeEmoji} {activePet.name}
                  </span>
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-[family-name:var(--font-hanzi)] text-xs font-black text-sky-700">
                    {activePet.chineseName} ({activePet.pinyin})
                  </span>
                  <SpeakButton text={activePet.chineseName} size="sm" label="Nghe tên" />
                </div>
                <p className="mt-0.5 text-xs font-bold text-sky-700">{activePet.greeting}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter & Search */}
        <div className="flex flex-col gap-2.5 border-b border-sky-100 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex flex-wrap gap-1.5">
            {PET_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  playCuteSfx('click', soundEnabled)
                  setCategory(c.id)
                }}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  category === c.id
                    ? 'btn-sky'
                    : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
                }`}
              >
                <span>{c.emoji}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          <div className="relative sm:w-56">
            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-sky-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên pet, cung, giáp..."
              className="w-full rounded-xl border-2 border-sky-200 bg-sky-50/40 py-1.5 pr-3 pl-8 text-xs font-bold text-sky-900 placeholder:text-sky-400 focus:border-sky-400 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Pet Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((pet) => {
              const active = pet.id === activePet.id
              return (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => handleChoose(pet.id, pet.chineseName)}
                  className={`group relative flex flex-col items-center rounded-3xl border-2 p-3 text-center transition-all hover:-translate-y-0.5 ${
                    active
                      ? 'border-sky-500 border-b-4 bg-sky-50 shadow-md'
                      : 'border-sky-100 bg-white hover:border-sky-300 hover:bg-sky-50/40'
                  }`}
                >
                  {active && (
                    <CheckCircle2 className="absolute top-2.5 right-2.5 h-5 w-5 text-sky-500" />
                  )}
                  <div className="h-20 w-20 transition-transform group-hover:scale-105">
                    <PetAvatar petId={pet.id} mood={active ? 'excited' : 'happy'} theme={theme} />
                  </div>
                  <div className="mt-2 text-xs font-black text-sky-950">
                    {pet.badgeEmoji} {pet.name}
                  </div>
                  <div className="mt-0.5 font-[family-name:var(--font-hanzi)] text-xs font-bold text-sky-600">
                    {pet.chineseName}
                  </div>
                  <div className="text-[10px] font-bold text-sky-500">{pet.pinyin}</div>
                  <p className="mt-1 line-clamp-2 text-[10px] font-semibold leading-snug text-sky-700/80">
                    {pet.subtitle}
                  </p>
                </button>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm font-bold text-sky-600">
              Không tìm thấy thú cưng phù hợp với “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
