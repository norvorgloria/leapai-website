import { Section, Eyebrow, H2, Badge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { TARGETS } from "@/lib/site";

const funnel = [
  { label: "People receiving employment assistance", n: 10000 },
  { label: "Profiles", n: 6000 },
  { label: "Active job seekers", n: 4000 },
  { label: "Applicants", n: 2000 },
  { label: "Interview or client conversations", n: 600 },
  { label: "Verified paid work outcomes", n: 300 },
  { label: "Sustained or repeat income at 90 days", n: 200 },
];

export function ImpactDashboard({ showMeasure = true }: { showMeasure?: boolean }) {
  return (
    <Section tone="blue" id="impact" labelledBy="impact-title">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative">
        {showMeasure && (
          <div className="mb-16 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <Eyebrow tone="dark">Our impact ambition</Eyebrow>
              <H2 id="impact-title">We measure what happens after the application.</H2>
            </div>
            <div className="text-lg leading-relaxed text-white/85">
              <p className="font-display text-2xl font-semibold text-white">A CV is not a job. A job alert is not an income.</p>
              <p className="mt-3">We will measure verified paid work, changes in earnings, retention, time saved and cost per successful outcome. We intend to publish what works, what doesn&apos;t and what we learn.</p>
            </div>
          </div>
        )}
        {!showMeasure && <h2 id="impact-title" className="sr-only">Proposed 2027 impact dashboard</h2>}

        <div className="rounded-sm bg-navy p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,.5)] md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="font-display text-xl font-bold md:text-2xl">Proposed 2027 impact dashboard</p>
              <p className="mt-1 text-sm text-white/65">First year targets for a $100,000 programme budget</p>
            </div>
            <Badge tone="yellow">Targets, not achieved results</Badge>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="font-display text-[5.5rem] font-bold leading-none tracking-tighter text-yellow sm:text-[7.5rem]">
                <CountUp to={TARGETS.assisted} />
              </p>
              <p className="mt-2 font-display text-xl font-semibold">people receiving employment assistance</p>
              <p className="mt-1 text-sm text-white/65">Target for 2027</p>

              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
                {[
                  { v: <CountUp to={TARGETS.women} suffix="+" />, l: "women reached", n: "Based on a 60% participation target" },
                  { v: <CountUp to={TARGETS.earnings} prefix="$" />, l: "cumulative gross beneficiary earnings", n: "Gross, not additional income" },
                  { v: <CountUp to={TARGETS.costPerPerson} prefix="$" />, l: "target cost per person assisted", n: "$100,000 divided by 10,000" },
                  { v: <CountUp to={TARGETS.costPerOutcome} prefix="$" />, l: "target cost per paid work outcome", n: "$100,000 divided by 300, approximately" },
                ].map((s) => (
                  <li key={s.l}>
                    <p className="font-display text-4xl font-bold leading-none md:text-5xl">{s.v}</p>
                    <p className="mt-2 text-sm font-semibold text-white">{s.l}</p>
                    <p className="mt-0.5 text-xs text-white/60">{s.n}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Proposed outcome funnel, drawn to scale</p>
              <ol className="space-y-3">
                {funnel.map((f, i) => (
                  <Reveal as="li" key={f.label} delay={i * 70}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-white/85">{f.label}</span>
                      <span className="font-display text-lg font-bold tabular-nums">{f.n.toLocaleString("en-GB")}</span>
                    </div>
                    <div className="mt-1 h-3 rounded-full bg-white/10" aria-hidden="true">
                      <div className={`h-full rounded-full ${i >= 5 ? "bg-yellow" : "bg-blue"}`} style={{ width: `${Math.max(1.5, (f.n / 10000) * 100)}%` }} />
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 md:grid-cols-[auto_1fr] md:items-center">
            <div className="bg-yellow px-5 py-4 text-navy">
              <p className="text-xs font-bold uppercase tracking-[0.16em]">Our North Star</p>
              <p className="mt-1 font-display text-xl font-bold leading-tight">Verified additional income earned by underserved individuals.</p>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              These are proposed first year targets, conditional on funding, pilot results and employer demand. They are hypotheses, not achieved impact. Gross earnings are not equivalent to additional income caused by LeapAI, so we will assess incremental income separately.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
