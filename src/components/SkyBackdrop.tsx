import type { ThemeId } from '../data/themes'

interface SkyBackdropProps {
  theme: ThemeId
}

const SNOWFLAKES = [
  { left: '8%', delay: '-1s', duration: '11s', size: 'h-5 w-5' },
  { left: '19%', delay: '-5s', duration: '13s', size: 'h-4 w-4' },
  { left: '34%', delay: '-2.5s', duration: '10s', size: 'h-6 w-6' },
  { left: '52%', delay: '-7s', duration: '14s', size: 'h-4 w-4' },
  { left: '68%', delay: '-3.5s', duration: '12s', size: 'h-5 w-5' },
  { left: '82%', delay: '-8.5s', duration: '11s', size: 'h-6 w-6' },
  { left: '92%', delay: '-4.2s', duration: '13.5s', size: 'h-4 w-4' },
]

const BLOSSOMS = [
  { left: '7%', delay: '-1.2s', duration: '12s', color: '#FBBF24' },
  { left: '18%', delay: '-6s', duration: '14s', color: '#FB7185' },
  { left: '33%', delay: '-3s', duration: '11s', color: '#FDE047' },
  { left: '54%', delay: '-8s', duration: '13s', color: '#FDA4AF' },
  { left: '72%', delay: '-4.5s', duration: '12.5s', color: '#FBBF24' },
  { left: '86%', delay: '-2s', duration: '10.5s', color: '#FB7185' },
  { left: '94%', delay: '-7.2s', duration: '13.5s', color: '#FDE047' },
]

const HEARTS = [
  { left: '9%', delay: '-2s', duration: '11s', color: '#F472B6', size: 'h-5 w-5' },
  { left: '22%', delay: '-6.5s', duration: '13s', color: '#FB7185', size: 'h-4 w-4' },
  { left: '38%', delay: '-4s', duration: '10s', color: '#F9A8D4', size: 'h-6 w-6' },
  { left: '63%', delay: '-8s', duration: '12s', color: '#EC4899', size: 'h-4 w-4' },
  { left: '78%', delay: '-1.5s', duration: '11.5s', color: '#FB7185', size: 'h-5 w-5' },
  { left: '91%', delay: '-5.2s', duration: '12.5s', color: '#F472B6', size: 'h-5 w-5' },
]

export function SkyBackdrop({ theme }: SkyBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Top Ambient Glow */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-70 blur-3xl transition-colors duration-500"
        style={{
          background:
            theme === 'christmas'
              ? 'radial-gradient(circle, rgba(167,243,208,0.55) 0%, rgba(254,202,202,0.22) 55%, transparent 78%)'
              : theme === 'tet'
                ? 'radial-gradient(circle, rgba(253,224,71,0.42) 0%, rgba(254,205,211,0.32) 55%, transparent 78%)'
                : theme === 'valentine'
                  ? 'radial-gradient(circle, rgba(249,168,212,0.52) 0%, rgba(253,230,238,0.3) 55%, transparent 78%)'
                  : 'radial-gradient(circle, rgba(125,211,252,0.55) 0%, rgba(186,230,253,0.28) 55%, transparent 78%)',
        }}
      />

      {/* Soft Clouds (always gentle, tinted softly by white) */}
      <svg
        className="animate-drift-cloud absolute top-14 -left-10 w-56 text-white/80 drop-shadow-[0_8px_18px_rgba(14,165,233,0.08)]"
        viewBox="0 0 220 110"
        fill="currentColor"
      >
        <path d="M52 92h118c21 0 36-13 36-31 0-16-12-28-28-30-6-17-22-27-41-27-19 0-35 11-41 28-4-2-9-3-14-3-16 0-29 12-30 28C36 60 26 70 26 81c0 7 11 11 26 11z" />
      </svg>

      <svg
        className="animate-drift-cloud absolute top-28 -right-8 w-64 text-white/75 drop-shadow-[0_8px_18px_rgba(14,165,233,0.08)]"
        style={{ animationDelay: '-4.5s' }}
        viewBox="0 0 240 115"
        fill="currentColor"
      >
        <path d="M46 95h146c22 0 38-14 38-32 0-17-13-29-30-31-7-17-23-28-43-28-22 0-40 13-45 32-5-2-10-3-16-3-18 0-32 13-33 30-15 3-26 12-26 22 0 6 4 10 9 10z" />
      </svg>

      {/* SKY THEME: Twinkling Stars */}
      {theme === 'sky' && (
        <>
          <svg
            className="animate-twinkle absolute top-24 left-[22%] h-6 w-6 text-sky-300"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
          </svg>
          <svg
            className="animate-twinkle absolute top-44 right-[20%] h-5 w-5 text-amber-300"
            style={{ animationDelay: '-1.6s' }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
          </svg>
        </>
      )}

      {/* CHRISTMAS THEME: Fairy lights + Falling Snowflakes */}
      {theme === 'christmas' && (
        <>
          <div className="absolute top-16 inset-x-0 flex justify-around px-6 opacity-75">
            {['#EF4444', '#10B981', '#FBBF24', '#EF4444', '#10B981', '#FBBF24', '#EF4444', '#10B981'].map(
              (c, idx) => (
                <span
                  key={idx}
                  className="animate-twinkle h-3 w-3 rounded-full shadow-sm"
                  style={{
                    backgroundColor: c,
                    animationDelay: `${-idx * 0.45}s`,
                  }}
                />
              )
            )}
          </div>
          {SNOWFLAKES.map((flake, idx) => (
            <svg
              key={idx}
              className={`animate-gentle-fall absolute top-0 text-sky-300/80 ${flake.size}`}
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
            </svg>
          ))}
        </>
      )}

      {/* TET THEME: Swaying Red Lanterns + Drifting Mai & Dao Blossoms */}
      {theme === 'tet' && (
        <>
          {/* Left Lantern */}
          <svg
            className="animate-sway-lantern absolute top-16 left-4 hidden h-28 w-16 sm:block lg:left-8"
            viewBox="0 0 70 120"
          >
            <line x1="35" y1="0" x2="35" y2="20" stroke="#D97706" strokeWidth="3" />
            <rect x="24" y="18" width="22" height="7" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <ellipse cx="35" cy="50" rx="24" ry="26" fill="#E11D48" stroke="#9F1239" strokeWidth="2.5" />
            <ellipse cx="35" cy="50" rx="12" ry="25" fill="none" stroke="#FB7185" strokeWidth="1.5" />
            <rect x="24" y="75" width="22" height="7" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <line x1="35" y1="82" x2="35" y2="108" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <line x1="29" y1="82" x2="26" y2="104" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
            <line x1="41" y1="82" x2="44" y2="104" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          </svg>

          {/* Right Lantern */}
          <svg
            className="animate-sway-lantern absolute top-16 right-4 hidden h-28 w-16 sm:block lg:right-8"
            style={{ animationDelay: '-2.2s' }}
            viewBox="0 0 70 120"
          >
            <line x1="35" y1="0" x2="35" y2="20" stroke="#D97706" strokeWidth="3" />
            <rect x="24" y="18" width="22" height="7" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <ellipse cx="35" cy="50" rx="24" ry="26" fill="#E11D48" stroke="#9F1239" strokeWidth="2.5" />
            <ellipse cx="35" cy="50" rx="12" ry="25" fill="none" stroke="#FB7185" strokeWidth="1.5" />
            <rect x="24" y="75" width="22" height="7" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
            <line x1="35" y1="82" x2="35" y2="108" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <line x1="29" y1="82" x2="26" y2="104" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
            <line x1="41" y1="82" x2="44" y2="104" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          </svg>

          {BLOSSOMS.map((petal, idx) => (
            <svg
              key={idx}
              className="animate-gentle-fall absolute top-0 h-5 w-5"
              style={{
                left: petal.left,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
                color: petal.color,
              }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <circle cx="12" cy="6" r="3.5" />
              <circle cx="17.5" cy="10" r="3.5" />
              <circle cx="15.5" cy="16.5" r="3.5" />
              <circle cx="8.5" cy="16.5" r="3.5" />
              <circle cx="6.5" cy="10" r="3.5" />
              <circle cx="12" cy="12" r="2.3" fill="#FFFBEB" />
            </svg>
          ))}
        </>
      )}

      {/* VALENTINE THEME: Floating Pastel Hearts */}
      {theme === 'valentine' && (
        <>
          {HEARTS.map((heart, idx) => (
            <svg
              key={idx}
              className={`animate-float-heart absolute top-0 ${heart.size}`}
              style={{
                left: heart.left,
                animationDelay: heart.delay,
                animationDuration: heart.duration,
                color: heart.color,
              }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
          <svg
            className="animate-twinkle absolute top-32 left-[24%] h-6 w-6 text-pink-300"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
          </svg>
        </>
      )}
    </div>
  )
}
