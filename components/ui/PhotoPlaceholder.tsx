import Image from "next/image";

/** Clearly marked placeholder for authentic photography. Pass `src` once a real, consented image is available. */
export function PhotoPlaceholder({
  label,
  hint,
  ratio = "4 / 5",
  src,
  alt,
  tone = "light",
  className = "",
}: {
  label: string;
  hint: string;
  ratio?: string;
  src?: string | null;
  alt?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-sm ${className}`} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt ?? label} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
      </div>
    );
  }
  const dark = tone === "dark";
  return (
    <figure
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-sm border-2 border-dashed p-6 text-center ${dark ? "border-white/40 bg-white/5 text-white" : "border-blue/40 bg-white text-navy"} ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Photograph placeholder: ${label}`}
    >
      <div aria-hidden="true" className={`absolute inset-0 ${dark ? "grid-bg" : "grid-bg-light"} opacity-70`} />
      <svg className="relative" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="5" y="9" width="34" height="26" rx="4" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="16" cy="19" r="3.5" fill="#FFD43B" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 31l10-8 7 6 6-5 9 8" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <figcaption className="relative max-w-[18rem]">
        <span className="inline-block rounded-full bg-yellow px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-navy">Photo placeholder</span>
        <span className="mt-3 block font-display text-lg font-semibold">{label}</span>
        <span className={`mt-1 block text-sm leading-snug ${dark ? "text-white/70" : "text-muted"}`}>{hint}</span>
      </figcaption>
    </figure>
  );
}
