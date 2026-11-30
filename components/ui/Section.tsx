import type { ReactNode } from "react";

type Tone = "white" | "soft" | "navy" | "blue";
const tones: Record<Tone, string> = {
  white: "bg-white text-ink",
  soft: "bg-soft text-ink",
  navy: "bg-navy text-white on-dark",
  blue: "bg-blue text-white on-blue",
};

export function Section({ tone = "white", id, children, className = "", labelledBy }: { tone?: Tone; id?: string; children: ReactNode; className?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative overflow-hidden py-20 md:py-28 ${tones[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`mb-5 flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.18em] ${tone === "light" ? "text-blue" : "text-yellow"}`}>
      <span aria-hidden="true" className={`h-px w-8 ${tone === "light" ? "bg-blue" : "bg-yellow"}`} />
      {children}
    </p>
  );
}

export function H2({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <h2 id={id} className={`font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl ${className}`}>
      {children}
    </h2>
  );
}

export function Badge({ children, tone = "yellow" }: { children: ReactNode; tone?: "yellow" | "navy" | "outline" }) {
  const t = {
    yellow: "bg-yellow text-navy",
    navy: "bg-navy text-white",
    outline: "border border-current",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${t}`}>{children}</span>;
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy pb-20 pt-36 text-white md:pb-28 md:pt-44">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-blue/50 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance md:text-7xl">{title}</h1>
        {lead && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
