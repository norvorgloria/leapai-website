"use client";
import { useState } from "react";
import { Section, Eyebrow, H2 } from "@/components/ui/Section";

const NODES = [
  { id: "seekers", label: "Job seekers", gets: "Free essential employment assistance, opportunities with eligibility checked, and support with applications and interviews.", gives: "Their goals and feedback, which shape the product, and consented outcome data that shows what works." },
  { id: "employers", label: "Employers", gets: "A route to prepared candidates they may not reach through usual channels, and a way to test hiring needs.", gives: "Genuine work opportunities and clear information about who can be hired." },
  { id: "universities", label: "Universities", gets: "Personalised employment support for their students and graduates.", gives: "Reach to students and graduates, careers expertise and research collaboration." },
  { id: "ngos", label: "NGOs", gets: "A tool that extends their employment support to more people.", gives: "Trusted reach into underserved populations and support with delivery." },
  { id: "governments", label: "Governments", gets: "Evidence and models for inclusive workforce programmes.", gives: "Policy context and the opportunity to explore inclusive workforce programmes with us." },
  { id: "donors", label: "Donors", gets: "Measured outcomes and published learning, including what works and what does not.", gives: "Philanthropic funding for research, development and access for underserved communities." },
  { id: "tech", label: "Technology partners", gets: "A real setting to apply accessible and responsible AI.", gives: "AI infrastructure, accessibility, research and responsible innovation support." },
] as const;

export function Ecosystem({ hideHeading = false }: { hideHeading?: boolean }) {
  const [sel, setSel] = useState<(typeof NODES)[number]["id"]>("seekers");
  const cur = NODES.find((n) => n.id === sel)!;
  const R = 38; // percent radius

  return (
    <Section tone="soft" id="ecosystem" labelledBy="eco-title">
      {!hideHeading ? (
        <>
          <Eyebrow>Our ecosystem</Eyebrow>
          <H2 id="eco-title" className="max-w-3xl text-navy">Solving employment exclusion takes an ecosystem.</H2>
        </>
      ) : (
        <h2 id="eco-title" className="sr-only">Our ecosystem</h2>
      )}
      <p className="mt-5 max-w-2xl text-muted">Select a stakeholder to see what they receive and what they contribute. We welcome prospective partners. No partnerships are implied to be confirmed.</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        {/* Radial map, tablet and desktop */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[34rem] md:block">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {NODES.map((n, i) => {
              const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + R * Math.cos(a);
              const y = 50 + R * Math.sin(a);
              const on = n.id === sel;
              return <line key={n.id} x1="50" y1="50" x2={x} y2={y} stroke={on ? "#1649FF" : "#b9c9ee"} strokeWidth={on ? 0.8 : 0.4} strokeDasharray={on ? "none" : "1.2 1.6"} className={on ? "" : "animate-dash"} />;
            })}
            <circle cx="50" cy="50" r="38" fill="none" stroke="#d9e2f5" strokeWidth="0.3" />
          </svg>
          <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-blue text-center font-display text-xl font-bold leading-tight text-white ring-8 ring-yellow/70">
            Leap<br />AI
          </div>
          {NODES.map((n, i) => {
            const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + R * Math.cos(a);
            const y = 50 + R * Math.sin(a);
            const on = n.id === sel;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setSel(n.id)}
                onMouseEnter={() => setSel(n.id)}
                onFocus={() => setSel(n.id)}
                aria-pressed={on}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-4 py-2.5 font-display text-sm font-semibold shadow-sm transition-all ${on ? "scale-110 border-navy bg-navy text-white" : "border-blue/30 bg-white text-navy hover:border-blue"}`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {n.label}
              </button>
            );
          })}
        </div>

        {/* Chips, mobile */}
        <div className="flex flex-wrap gap-2 md:hidden" role="group" aria-label="Stakeholders">
          {NODES.map((n) => (
            <button key={n.id} type="button" onClick={() => setSel(n.id)} aria-pressed={n.id === sel} className={`min-h-11 rounded-full border-2 px-4 font-display text-sm font-semibold ${n.id === sel ? "border-navy bg-navy text-white" : "border-blue/30 bg-white text-navy"}`}>
              {n.label}
            </button>
          ))}
        </div>

        <div className="rounded-sm bg-white p-7 shadow-[0_1px_0_#d9e2f5] md:p-10" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Stakeholder</p>
          <h3 className="mt-1 font-display text-3xl font-bold text-navy">{cur.label}</h3>
          <div className="mt-6 space-y-6">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-muted">Receives</p>
              <p className="mt-1 text-lg leading-relaxed text-ink">{cur.gets}</p>
            </div>
            <div className="border-t border-line pt-6">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-muted">Contributes</p>
              <p className="mt-1 text-lg leading-relaxed text-ink">{cur.gives}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
