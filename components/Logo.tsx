import Link from "next/link";

type Tone = "light" | "dark";

const TONE = {
  // on light/white surfaces: yellow cat, off-white eyes (as-is)
  light: { body: "#FFC400", eye: "#FBFBF8" },
  // on dark/coloured surfaces: white cat, yellow eyes (inverted)
  dark: { body: "#FFFFFF", eye: "#FFC400" },
} as const;

export function CatMark({
  size = 28,
  tone = "light",
  className = "",
}: {
  size?: number;
  tone?: Tone;
  className?: string;
}) {
  const { body, eye } = TONE[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g fill={body}>
        <path d="M12 30 L16.5 6.5 C16.9 4.6 19 3.9 20.3 5.3 L35 24 Z" />
        <path d="M52 30 L47.5 6.5 C47.1 4.6 45 3.9 43.7 5.3 L29 24 Z" />
        <path d="M7.5 34 C7.5 21.5 18 15 32 15 C46 15 56.5 21.5 56.5 34 C56.5 50.5 46 58.5 32 58.5 C18 58.5 7.5 50.5 7.5 34 Z" />
      </g>
      <g fill={eye}>
        <circle cx="24" cy="39" r="5.4" />
        <circle cx="40" cy="39" r="5.4" />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "light",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  const text = tone === "dark" ? "text-on-dark" : "text-ink";
  return (
    <Link
      href="/"
      aria-label="La Compañía de Gatos — home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <CatMark size={30} tone={tone} />
      <span className={`text-[15px] font-semibold tracking-tight ${text}`}>
        La Compañía <span className="opacity-[0.55]">de Gatos</span>
      </span>
    </Link>
  );
}
