import { PageHero, Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Problem } from "@/components/sections/Problem";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Our Impact", "LeapAI's proposed 2027 impact targets, theory of change and measurement approach. Targets are hypotheses, not achieved results.", "/impact");

const chain = [
  "Accessible AI and genuine employer opportunities",
  "Fewer information, eligibility and application barriers",
  "More interviews",
  "More paid work",
  "Sustained income",
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="The problem is global. Our starting point is Ghana."
        lead="In 2024, roughly 259 million young people globally were not employed, studying or training, including approximately 173 million young women. Ghana's youth unemployment rate for ages 15 to 24 averaged 32.4% in Q1 to Q3 2025."
      >
        <Button href="/contact">Request our impact framework</Button>
      </PageHero>

      <Problem compact />

      <Section tone="soft" id="theory" labelledBy="theory-title">
        <Eyebrow>Our theory of change</Eyebrow>
        <H2 id="theory-title" className="max-w-3xl text-navy">Five links we will test, one at a time.</H2>
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {chain.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 90} className="relative rounded-sm bg-white p-5 shadow-[0_1px_0_#d9e2f5]">
              <span className="font-display text-sm font-bold text-blue">0{i + 1}</span>
              <p className="mt-2 font-display text-xl font-bold leading-snug text-navy">{c}</p>
              {i < chain.length - 1 && <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-xl text-blue md:block">→</span>}
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
          Accessible AI and genuine employer opportunities can reduce information, eligibility and application barriers. Better access and personalised assistance may lead to more interviews, paid work and sustained income. We will test each link, including the role of employer demand and connectivity.
        </p>
      </Section>

      <ImpactDashboard showMeasure={false} />

      <Section id="measurement" labelledBy="meas-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>How we will measure</Eyebrow>
            <H2 id="meas-title" className="text-navy">What happens after the application.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">At a $100,000 programme budget, the targets imply $10 per assisted person and approximately $333 per paid work outcome.</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {[
              ["Baseline", "We record where each person starts, with consent."],
              ["30, 60 and 90 day follow ups", "We check back to see what happened next."],
              ["Verified outcomes", "Paid work and income are verified, with the person's consent."],
              ["Incremental income, assessed separately", "Gross earnings are not the same as additional income caused by LeapAI."],
              ["Honest reporting", "Targets are hypotheses, not results. We intend to publish what works, what does not and what we learn."],
            ].map(([t, d]) => (
              <li key={t} className="py-5">
                <h3 className="font-display text-xl font-bold text-navy">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
