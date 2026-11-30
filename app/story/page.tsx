import { PageHero, Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Founder } from "@/components/sections/Founder";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Our Story", "Why LeapAI exists: founder Gloria Norvor's journey from self taught product designer in Ghana to global work, and the mission to democratise access to AI and economic opportunity.", "/story");

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="One opportunity should not be an exception."
        lead="Gloria Norvor founded LeapAI after experiencing how digital visibility could connect talent in Ghana to international work."
      >
        <Button href="#founder">Meet our founder</Button>
        <Button href="/contact" variant="outline-light">Start a conversation</Button>
      </PageHero>

      <Founder showLink={false} />

      <Section id="credibility" labelledBy="cred-title">
        <Eyebrow>What is the founder&apos;s, and what is LeapAI&apos;s</Eyebrow>
        <H2 id="cred-title" className="max-w-3xl text-navy">We keep the two clearly apart.</H2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-sm bg-soft p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue">The founder&apos;s experience</p>
            <p className="mt-4 text-lg leading-relaxed text-ink">
              A self taught product designer, education entrepreneur and growth leader, Gloria founded LinkedIn Visibility Academy, whose past cohort reached over 240 participants across 14 countries.
            </p>
            <p className="mt-4 font-semibold text-navy">That is founder experience, not LeapAI traction.</p>
          </div>
          <div className="rounded-sm bg-navy p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-yellow">LeapAI today</p>
            <p className="mt-4 text-lg leading-relaxed text-white/90">
              LeapAI is at pre launch stage. It is now being developed to test whether intelligent employment assistance can extend access to people who would otherwise struggle to obtain it. We have no achieved impact results to report yet.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="blue" id="mission" labelledBy="mission-title">
        <h2 id="mission-title" className="sr-only">Mission and vision</h2>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow">Our mission</p>
            <p className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">Democratise access to AI and economic opportunity.</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow">Our vision</p>
            <p className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">A world where geography, gender and financial circumstances do not determine economic potential.</p>
          </div>
        </div>
        <p className="mt-14 border-t border-white/25 pt-8 font-display text-2xl font-semibold">Human potential is everywhere. Opportunity should be too.</p>
      </Section>
      <FinalCTA />
    </>
  );
}
