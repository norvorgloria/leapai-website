import { Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const old = ["Search", "Filter", "Research", "Apply", "Repeat"];
const next = ["Discovers", "Screens", "Matches", "Prepares", "Assists"];

export function Paradigm() {
  return (
    <Section tone="navy" id="paradigm" labelledBy="paradigm-title">
      <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative">
        <Eyebrow tone="dark">The paradigm shift</Eyebrow>
        <H2 id="paradigm-title" className="max-w-4xl">The internet made work global. Access still isn&apos;t.</H2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
          Today, a job seeker must search across platforms, decode country restrictions, pay for career advice or figure it out alone. Many applications never reach an employer. Traditional employment services and training programmes can help, but personalised assistance can be expensive to deliver at scale.
        </p>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal className="relative rounded-sm border border-white/15 bg-white/5 p-7 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">The traditional model</p>
            <p className="mt-2 font-display text-2xl font-semibold text-white/90">The person does all the work.</p>
            <ol className="mt-8 space-y-3">
              {old.map((w, i) => (
                <li key={w} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/30 font-display text-sm text-white/70">{i + 1}</span>
                  <span className="font-display text-3xl font-semibold text-white/55 md:text-4xl">{w}</span>
                </li>
              ))}
            </ol>
            <svg className="mt-6 text-white/45" width="100%" height="42" viewBox="0 0 400 42" fill="none" aria-hidden="true" preserveAspectRatio="none">
              <path d="M10 8h340c24 0 36 6 36 16s-12 16-36 16H60" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" />
              <path d="M70 32l-12 8 12 8" stroke="currentColor" strokeWidth="2" transform="translate(0 -8)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-sm text-white/60">People search, filter, research, apply and repeat.</p>
          </Reveal>

          <Reveal className="relative rounded-sm bg-blue p-7 md:p-10" delay={120}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow">The LeapAI model</p>
            <p className="mt-2 font-display text-2xl font-semibold">Intelligent technology does the heavy lifting. The person stays in control.</p>
            <ol className="mt-8 space-y-3">
              {next.map((w, i) => (
                <li key={w} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-yellow font-display text-sm font-bold text-navy">{i + 1}</span>
                  <span className="font-display text-3xl font-bold text-white md:text-4xl">AI {w.toLowerCase()}</span>
                </li>
              ))}
            </ol>
            <svg className="mt-6 text-yellow" width="100%" height="42" viewBox="0 0 400 42" fill="none" aria-hidden="true" preserveAspectRatio="none">
              <path d="M10 24h360" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M360 12l16 12-16 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-sm text-white/85">The person reviews and approves each application before anything is sent.</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 grid gap-8 border-t border-white/15 pt-12 md:grid-cols-[1.3fr_1fr]">
          <p className="font-display text-3xl font-bold leading-tight text-balance md:text-5xl">
            Instead of people spending their lives searching for opportunities, <span className="text-yellow">intelligent technology helps opportunities find people.</span>
          </p>
          <div className="space-y-4 text-white/80">
            <p className="font-display text-xl font-semibold text-white">What if opportunities found people?</p>
            <p>We are building an AI employment agent that understands a person&apos;s skills, discovers relevant opportunities, checks whether they are eligible and helps them take the next step.</p>
            <p>Our Opportunity Eligibility Engine is designed to distinguish genuinely accessible jobs from listings with restrictive or unclear hiring requirements.</p>
            <p className="font-semibold text-white">Not another job board. Technology that helps people navigate the world of work.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
