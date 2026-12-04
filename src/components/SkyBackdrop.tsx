export function SkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Soft top sky glow */}
      <div
        className="absolute -top-32 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(125,211,252,0.55) 0%, rgba(186,230,253,0.28) 55%, transparent 78%)',
        }}
      />

      {/* Fluffy Cloud Left */}
      <svg
        className="animate-drift-cloud absolute top-14 -left-10 w-56 text-white/80 drop-shadow-[0_8px_18px_rgba(14,165,233,0.08)]"
        viewBox="0 0 220 110"
        fill="currentColor"
      >
        <path d="M52 92h118c21 0 36-13 36-31 0-16-12-28-28-30-6-17-22-27-41-27-19 0-35 11-41 28-4-2-9-3-14-3-16 0-29 12-30 28C36 60 26 70 26 81c0 7 11 11 26 11z" />
      </svg>

      {/* Fluffy Cloud Right */}
      <svg
        className="animate-drift-cloud absolute top-28 -right-8 w-64 text-white/75 drop-shadow-[0_8px_18px_rgba(14,165,233,0.08)]"
        style={{ animationDelay: '-4.5s' }}
        viewBox="0 0 240 115"
        fill="currentColor"
      >
        <path d="M46 95h146c22 0 38-14 38-32 0-17-13-29-30-31-7-17-23-28-43-28-22 0-40 13-45 32-5-2-10-3-16-3-18 0-32 13-33 30-15 3-26 12-26 22 0 6 4 10 9 10z" />
      </svg>

      {/* Lower Left Cloud */}
      <svg
        className="animate-drift-cloud absolute bottom-10 left-8 hidden w-48 text-white/65 md:block"
        style={{ animationDelay: '-2.2s' }}
        viewBox="0 0 220 110"
        fill="currentColor"
      >
        <path d="M52 92h118c21 0 36-13 36-31 0-16-12-28-28-30-6-17-22-27-41-27-19 0-35 11-41 28-4-2-9-3-14-3-16 0-29 12-30 28C36 60 26 70 26 81c0 7 11 11 26 11z" />
      </svg>

      {/* Twinkling Cute Stars */}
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
      <svg
        className="animate-twinkle absolute bottom-24 right-[14%] h-7 w-7 text-sky-200"
        style={{ animationDelay: '-0.8s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
      </svg>
    </div>
  )
}
