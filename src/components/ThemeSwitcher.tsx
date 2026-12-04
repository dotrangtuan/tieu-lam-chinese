import { Palette } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { THEME_LIST, THEMES, type ThemeId } from '../data/themes'
import { playCuteSfx } from '../utils/audio'

interface ThemeSwitcherProps {
  theme: ThemeId
  soundEnabled: boolean
  onChangeTheme: (theme: ThemeId) => void
  variant?: 'dropdown' | 'pills'
}

export function ThemeSwitcher({
  theme,
  soundEnabled,
  onChangeTheme,
  variant = 'dropdown',
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const current = THEMES[theme]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const handleSelect = (nextTheme: ThemeId) => {
    playCuteSfx('flip', soundEnabled)
    onChangeTheme(nextTheme)
    setOpen(false)
  }

  if (variant === 'pills') {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {THEME_LIST.map((item) => {
          const active = item.id === theme
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
                active ? 'btn-sky shadow-sm' : 'btn-cloud'
              }`}
            >
              <span className="text-sm leading-none">{item.emoji}</span>
              <span>{item.shortName}</span>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          playCuteSfx('click', soundEnabled)
          setOpen((v) => !v)
        }}
        title="Đổi giao diện theo mùa lễ hội"
        aria-expanded={open}
        aria-label={`Đổi giao diện (hiện tại: ${current.name})`}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-2xl border-2 border-sky-200 bg-white px-2.5 py-1.5 text-xs font-extrabold text-sky-700 transition hover:bg-sky-50"
      >
        <Palette className="h-3.5 w-3.5 text-sky-500" />
        <span className="text-sm leading-none">{current.emoji}</span>
        <span className="hidden xl:inline">{current.shortName}</span>
      </button>

      {open && (
        <div className="animate-pop-in absolute right-0 mt-2 w-56 rounded-3xl border-2 border-sky-200 bg-white p-2 shadow-xl z-50">
          <div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-sky-500">
            Chọn giao diện lễ hội ✨
          </div>
          <div className="space-y-1">
            {THEME_LIST.map((item) => {
              const active = item.id === theme
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-xs font-extrabold transition ${
                    active
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-sky-800 hover:bg-sky-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{item.emoji}</span>
                    <span>{item.name}</span>
                  </span>
                  {active && <span className="text-[11px]">✓</span>}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
