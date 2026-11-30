import { PageHero, Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FounderContact } from "@/components/sections/FounderContact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Partnerships", "Partner with LeapAI: foundations, employers, universities, NGOs, governments and technology partners working to solve employment exclusion.", "/partnerships");

const partners = [
  ["Foundations and development agencies", "Fund innovation, equitable access and rigorous evaluation."],
  ["Employers", "Bring genuine work opportunities and help validate hiring needs."],
  ["Universities", "Connect students and graduates with personalised employment support."],
  ["NGOs and community organisations", "Reach underserved populations and support delivery."],
  ["Governments", "Explore inclusive workforce programmes."],
  ["Technology partners", "Support AI infrastructure, accessibility, research and responsible innovation."],
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Partnerships" title="Solving employment exclusion takes an ecosystem." lead="We welcome prospective partners. No partnerships are implied to be confirmed.">
        <Button href="#enquiry">Become an early partner</Button>
      </PageHero>

      <Section id="who" labelledBy="who-title">
        <Eyebrow>Who we want to work with</Eyebrow>
        <H2 id="who-title" className="max-w-3xl text-navy">Six kinds of partner. One shared goal.</H2>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {partners.map(([t, d], i) => (
            <li key={t} className="grid gap-2 py-6 md:grid-cols-[4rem_1fr_1.2fr] md:items-baseline">
              <span className="font-display text-sm font-bold text-blue">0{i + 1}</span>
              <h3 className="font-display text-2xl font-bold text-navy">{t}</h3>
              <p className="text-lg text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Ecosystem hideHeading />

      <Section id="enquiry" labelledBy="enq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Become an early partner</Eyebrow>
            <H2 id="enq-title" className="text-navy">Start a conversation.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">Tell us about your organisation and how you would like to work with LeapAI. We will respond personally.</p>
          </div>
          <div className="rounded-sm bg-soft p-6 md:p-10">
            <EnquiryForm kind="partnership" successNote="We will respond to your enquiry using the work email you gave us. Receiving your enquiry does not confirm a partnership." />
          </div>
        </div>
      </Section>
      <FounderContact />
    </>
  );
}
