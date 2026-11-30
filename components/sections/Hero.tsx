import { Button } from "@/components/ui/Button";
import Link from "next/link";

function PersonNode({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
     <g className="animate-float" style={{ animationDelay: `${delay}s` }}>
      <circle r="20" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      <circle cy="-5" r="5.5" fill="#fff" />
      <path d="M-10 11c1-7 5-9 10-9s9 2 10 9" fill="#fff" />
     </g>
    </g>
  );
}

function OpportunityCard({ y, title, tag, delay, good }: { y: number; title: string; tag: string; delay: number; good: boolean }) {
  return (
    <g transform={`translate(400 ${y})`}>
     <g className="animate-float" style={{ animationDelay: `${delay}s` }}>
      <rect width="176" height="72" rx="14" fill="#fff" />
      <rect x="14" y="14" width="22" height="22" rx="6" fill="#1649FF" />
      <text x="46" y="26" fontSize="12" fontWeight="700" fill="#081B40" fontFamily="var(--font-display)">{title}</text>
      <rect x="14" y="46" width={good ? 96 : 118} height="18" rx="9" fill={good ? "#FFD43B" : "#F0F5FF"} />
      <text x="24" y="59" fontSize="10" fontWeight="600" fill="#081B40" fontFamily="var(--font-sans)">{tag}</text>
     </g>
    </g>
  );
}

function Illustration() {
  const people: [number, number][] = [[64, 96], [36, 210], [70, 324], [48, 440], [150, 150]];
  return (
    <figure className="relative mx-auto w-full max-w-[34rem]">
      <svg viewBox="0 0 600 530" role="img" aria-label="Conceptual illustration: people on the left connect through an AI agent to eligible opportunities on the right." className="h-auto w-full">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1649FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#1649FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="265" r="190" fill="url(#hubGlow)" />
        {people.map(([x, y], i) => (
          <path key={i} d={`M${x + 20} ${y} C ${x + 120} ${y}, 190 265, 252 265`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" fill="none" strokeDasharray="4 8" className="animate-dash" />
        ))}
        {[110, 265, 420].map((y, i) => (
          <path key={i} d={`M348 265 C 380 265, 380 ${y + 36}, 400 ${y + 36}`} stroke="#FFD43B" strokeWidth="2" fill="none" strokeDasharray="4 8" className="animate-dash" />
        ))}
        {people.map(([x, y], i) => (
          <PersonNode key={i} x={x} y={y} delay={i * 0.6} />
        ))}
        <circle cx="300" cy="265" r="48" fill="none" stroke="#FFD43B" strokeWidth="2" className="animate-pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <circle cx="300" cy="265" r="52" fill="#1649FF" stroke="#FFD43B" strokeWidth="3" />
        <path d="M280 248v34h12" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M292 282c13 0 19-7 22-22" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="316" cy="250" r="6.5" fill="#FFD43B" />
        <OpportunityCard y={74} title="Remote designer" tag="Eligible in Ghana" delay={0.2} good />
        <OpportunityCard y={229} title="Customer support" tag="Check restrictions" delay={1.1} good={false} />
        <OpportunityCard y={384} title="Freelance writing" tag="Open to Africa" delay={2} good />
      </svg>
      <figcaption className="mt-2 text-center text-xs uppercase tracking-[0.16em] text-white/60">Conceptual illustration. Sample opportunities, not live listings.</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy pb-20 pt-32 text-white md:pb-28 md:pt-40" aria-labelledby="hero-title">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-blue/40 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
            <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
            Pre launch nonprofit AI initiative
          </p>
          <h1 id="hero-title" className="font-display text-[2.9rem] font-bold leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-[5.4rem]">
            <span className="text-yellow">259 million</span> young people. A world of untapped potential.
          </h1>
          <p className="mt-7 font-display text-2xl font-semibold text-white md:text-3xl">Talent is everywhere. Opportunity is not.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            LeapAI is building AI powered employment infrastructure to help underserved young people and women access meaningful work, earn an income and participate in the global economy.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/partnerships" variant="yellow">Partner with us</Button>
            <Button href="/technology" variant="outline-light">Explore our technology</Button>
            <Link href="/early-access" className="px-2 py-3 text-[0.95rem] font-semibold text-yellow underline decoration-2 underline-offset-4 hover:text-white">Get early access</Link>
          </div>
          <p className="mt-10 border-l-4 border-yellow pl-4 font-display text-lg font-medium text-white/90">Starting in Ghana. Built for a world beyond borders.</p>
          <p className="mt-6 text-xs text-white/55">Source: ILO, 2024 estimate of young people aged 15 to 24 not in employment, education or training (rounded).</p>
        </div>
        <Illustration />
      </div>
    </section>
  );
}
