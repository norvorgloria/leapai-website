import { PageHero, Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Funding } from "@/components/sections/Funding";
import { Sustainability } from "@/components/sections/Sustainability";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FounderContact } from "@/components/sections/FounderContact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Support Our Mission", "LeapAI's founding fundraising goal is $100,000 across four stages: validate, build, expand, and scale and evaluate. Discuss funding opportunities with us.", "/support");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Support our mission" title="Fund the infrastructure, not just the next application." lead="Our founding fundraising goal is $100,000.">
        <Button href="#enquiry">Discuss funding</Button>
        <Button href="#enquiry" variant="outline-light">Request the concept note</Button>
      </PageHero>
      <Funding cta={false} />
      <Sustainability />
      <Section tone="soft" id="transparency" labelledBy="trans-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Our commitment to funders</Eyebrow>
            <H2 id="trans-title" className="text-navy">Transparent by design.</H2>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {[
              ["Targets, labelled as targets", "Every impact figure on this site is a proposed target until we have verified results."],
              ["Cost per outcome", "We will report cost per person assisted and cost per paid work outcome, with the assumptions behind them."],
              ["Published learning", "We intend to publish what works, what does not and what we learn."],
              ["No donations yet", "We will not accept donations until legal registration and payment arrangements are confirmed."],
            ].map(([t, d]) => (
              <li key={t} className="py-5">
                <h3 className="font-display text-xl font-bold text-navy">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="enquiry" labelledBy="fund-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Discuss funding</Eyebrow>
            <H2 id="fund-title" className="text-navy">Let us talk about the first leap.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">This is an enquiry, not a donation. Tell us about your priorities and we will share more, including the concept note when it is available.</p>
          </div>
          <div className="rounded-sm bg-soft p-6 md:p-10">
            <EnquiryForm kind="funding" successNote="We will respond using the work email you gave us. Receiving your enquiry does not confirm any funding." />
          </div>
        </div>
      </Section>
      <FounderContact />
    </>
  );
}
