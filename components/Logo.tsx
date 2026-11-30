type Props = { tone?: "light" | "dark"; className?: string; markOnly?: boolean };

export function LogoMark({ tone = "light", size = 36 }: { tone?: "light" | "dark"; size?: number }) {
  const stroke = tone === "light" ? "#1649FF" : "#FFFFFF";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M8 6v24h8" stroke={stroke} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 30c9 0 13-5 15-15" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
      <circle cx="31.5" cy="9.5" r="5" fill="#FFD43B" />
    </svg>
  );
}

export function Logo({ tone = "light", className = "", markOnly = false }: Props) {
  const word = tone === "light" ? "text-navy" : "text-white";
  const ai = tone === "light" ? "text-blue" : "text-yellow";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} />
      {!markOnly && (
        <span className={`font-display text-[1.6rem] font-bold leading-none tracking-tight ${word}`}>
          Leap<span className={ai}>AI</span>
        </span>
      )}
      <span className="sr-only">LeapAI</span>
    </span>
  );
}
