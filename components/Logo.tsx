export function CatMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="flameMark" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0" stopColor="#FFC400" />
          <stop offset="0.55" stopColor="#FF7A00" />
          <stop offset="1" stopColor="#F5301E" />
        </linearGradient>
      </defs>
      {/* ears */}
      <path d="M4 3 L11 11 L4 13 Z" fill="url(#flameMark)" />
      <path d="M28 3 L21 11 L28 13 Z" fill="url(#flameMark)" />
      {/* head */}
      <path
        d="M16 7 C23 7 27 12 27 19 C27 25 22 29 16 29 C10 29 5 25 5 19 C5 12 9 7 16 7 Z"
        fill="url(#flameMark)"
      />
      {/* eyes */}
      <circle cx="12" cy="18" r="1.7" fill="#15120d" />
      <circle cx="20" cy="18" r="1.7" fill="#15120d" />
      {/* nose */}
      <path d="M16 21 l1.6 1.4 h-3.2 Z" fill="#15120d" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <CatMark size={30} />
      <span className="font-semibold tracking-tight text-[17px] leading-none">
        La Compañía
        <span className="text-[var(--muted)] font-normal"> de Gatos</span>
      </span>
    </a>
  );
}
