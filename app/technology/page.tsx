import { PageHero, Section, Eyebrow, H2, Badge } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Demo } from "@/components/sections/Demo";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Our Technology", "The proposed LeapAI employment agent: evidence backed geographical eligibility intelligence, application support and outcome tracking for underserved job seekers. A product concept, not yet live.", "/technology");

const capabilities = ["Opportunity discovery", "Skills discovery", "Eligibility screening", "CV and application support", "Alerts", "Scam risk warnings", "Interview coaching", "Freelance discovery", "Outcome tracking"];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Our technology"
        title="From fragmented job searches to intelligent employment assistance."
        lead="The old model requires people to search, filter, assess eligibility, draft applications and navigate interviews on their own. Our proposed model integrates these steps into one accessible AI agent."
      >
        <Button href="/partnerships#enquiry">Partner on technology or research</Button>
        <Button href="#technology" variant="outline-light">See the concept</Button>
      </PageHero>

      <Section id="differentiator" labelledBy="diff-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Eyebrow>Our differentiator</Eyebrow>
            <H2 id="diff-title" className="text-navy">Remote does not automatically mean available to everyone.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Our differentiator is evidence backed geographical eligibility intelligence. We aim to surface relevant jobs, identify restrictions and flag uncertainty before candidates spend time applying.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">Our Opportunity Eligibility Engine is designed to distinguish genuinely accessible jobs from listings with restrictive or unclear hiring requirements.</p>
          </div>
          <Reveal>
            <figure className="rounded-sm bg-navy p-6 text-white md:p-8" aria-label="Illustration of eligibility checking">
              <div className="rounded-sm bg-white/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow">A listing says</p>
                <p className="mt-1 font-display text-xl font-semibold">&ldquo;Remote. Work from anywhere.&rdquo;</p>
              </div>
              <p className="my-3 text-center text-yellow" aria-hidden="true">↓ Eligibility engine checks the evidence ↓</p>
              <ul className="grid gap-2 sm:grid-cols-3">
                {[
                  ["Eligible", "Ghana named in the listing", "bg-[#d9f5e3] text-[#0b5a2b]"],
                  ["Restricted", "Residents of one country only", "bg-line text-navy"],
                  ["Unclear", "Not stated. Check before applying", "bg-yellow text-navy"],
                ].map(([t, d, c]) => (
                  <li key={t} className={`rounded-sm p-3 ${c}`}>
                    <p className="font-display text-lg font-bold">{t}</p>
                    <p className="text-sm">{d}</p>
                  </li>
                ))}
              </ul>
              <figcaption className="mt-4 text-xs text-white/60">Illustration of the concept. Not a live product.</figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <Demo heading />

      <Section tone="white" id="capabilities" labelledBy="cap-title">
        <Eyebrow>Planned capabilities</Eyebrow>
        <H2 id="cap-title" className="max-w-3xl text-navy">What we plan to build and test.</H2>
        <ul className="mt-12 grid gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <li key={c} className="flex items-center justify-between gap-4 bg-white p-6">
              <span className="font-display text-xl font-semibold text-navy"><span className="mr-3 text-sm text-blue">0{i + 1}</span>{c}</span>
              <Badge tone="outline">Planned</Badge>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-muted">Voice, multilingual access and employer matching will be introduced as tested.</p>
      </Section>

      <HowItWorks withCta={false} />

      <Section tone="soft" id="responsible" labelledBy="resp-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Responsible AI</Eyebrow>
            <H2 id="resp-title" className="text-navy">The person stays in control.</H2>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {[
                ["Users approve applications", "Nothing is sent on someone's behalf without their approval."],
                ["Users control their data", "People decide what is stored and shared, and consent is explicit."],
                ["Clear uncertainty labels", "When the evidence is thin, the assistant says so rather than guessing."],
              ].map(([t, d]) => (
                <li key={t} className="py-5">
                  <h3 className="font-display text-2xl font-bold text-navy">{t}</h3>
                  <p className="mt-1 text-muted">{d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-sm bg-white p-5 text-sm leading-relaxed text-ink shadow-[0_1px_0_#d9e2f5]">
              <strong>Honest limits.</strong> We cannot guarantee employment, and we cannot promise to detect every scam. Scam risk warnings are designed to help people take care, not to replace their judgement.
            </p>
          </div>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
