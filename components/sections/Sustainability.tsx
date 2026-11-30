import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Sustainability() {
  return (
    <Section tone="white" id="sustainability" labelledBy="sus-title">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <Eyebrow>Built for sustainability</Eyebrow>
          <h2 id="sus-title" className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-navy md:text-7xl">
            Build once.<br />Reach many.<br /><span className="text-blue">Keep access free.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            LeapAI is an emerging independent nonprofit technology initiative. Philanthropy can fund research, development and access for underserved communities. Mission aligned institutional partnerships can help sustain delivery over time.
          </p>
          <p className="mt-4 max-w-xl text-muted">Our goal is to make personalised employment assistance more affordable at scale, and we will test that assumption through our pilot.</p>
        </div>

        <Reveal>
          <figure aria-label="How funding flows through LeapAI to free access" className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-sm bg-soft p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue">Funds</p>
                <p className="mt-1 font-display text-xl font-bold text-navy">Philanthropy</p>
                <p className="text-sm text-muted">Research, development and access</p>
              </div>
              <div className="rounded-sm bg-soft p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue">Sustains</p>
                <p className="mt-1 font-display text-xl font-bold text-navy">Institutional partnerships</p>
                <p className="text-sm text-muted">Mission aligned, over time</p>
              </div>
            </div>
            <div className="flex justify-center text-blue" aria-hidden="true">
              <svg width="28" height="40" viewBox="0 0 28 40" fill="none"><path d="M14 2v32M4 26l10 10 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="rounded-sm bg-blue p-6 text-white">
              <p className="font-display text-2xl font-bold">LeapAI infrastructure</p>
              <p className="mt-1 text-white/85">Built once, then used by many people.</p>
            </div>
            <div className="flex justify-center text-blue" aria-hidden="true">
              <svg width="28" height="40" viewBox="0 0 28 40" fill="none"><path d="M14 2v32M4 26l10 10 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="rounded-sm bg-yellow p-6 text-navy">
              <p className="font-display text-2xl font-bold">Essential assistance stays free</p>
              <p className="mt-1">For the job seekers we serve.</p>
            </div>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
