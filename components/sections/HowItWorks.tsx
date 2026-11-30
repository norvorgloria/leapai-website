import { Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const icons = [
  <svg key="1" viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true"><path d="M6 10h26a4 4 0 014 4v12a4 4 0 01-4 4H18l-8 7v-7H6a4 4 0 01-4-4V14a4 4 0 014-4z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="38" cy="30" r="7" fill="#FFD43B" /></svg>,
  <svg key="2" viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true"><circle cx="21" cy="21" r="13" stroke="currentColor" strokeWidth="2.4" /><path d="M31 31l12 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /><path d="M15 22l4 4 8-9" stroke="#FFD43B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  <svg key="3" viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true"><path d="M10 4h20l10 10v30H10z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="M30 4v10h10M16 24h18M16 31h18M16 38h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /><circle cx="37" cy="37" r="7" fill="#FFD43B" /></svg>,
  <svg key="4" viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true"><path d="M4 42h40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /><path d="M8 34l10-10 8 6 14-18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="40" cy="12" r="5" fill="#FFD43B" /></svg>,
];

const steps = [
  { t: "Understand the person", d: "A simple conversation about skills, location, experience and ambitions." },
  { t: "Discover accessible opportunities", d: "AI searches permitted job sources and checks eligibility, with evidence and uncertainty labels." },
  { t: "Strengthen the application", d: "Personalised CV support, application assistance and interview coaching, with the user in control." },
  { t: "Connect and measure outcomes", d: "Help people pursue employment and freelance work, then track paid outcomes and income over time." },
];

export function HowItWorks({ withCta = true }: { withCta?: boolean }) {
  return (
    <Section tone="white" id="how-it-works" labelledBy="how-title">
      <Eyebrow>How it works</Eyebrow>
      <H2 id="how-title" className="max-w-3xl text-navy">Four steps from conversation to income.</H2>

      <ol className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-6">
        <span aria-hidden="true" className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-0.5 bg-gradient-to-b from-blue via-blue to-yellow md:left-0 md:top-[1.15rem] md:h-0.5 md:w-full md:bg-gradient-to-r" />
        {steps.map((s, i) => (
          <Reveal as="li" key={s.t} delay={i * 110} className="relative pl-14 md:pl-0 md:pt-14">
            <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-blue font-display text-sm font-bold text-white ring-4 ring-white md:ring-8">0{i + 1}</span>
            <div className="text-blue">{icons[i]}</div>
            <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-navy">{s.t}</h3>
            <p className="mt-3 leading-relaxed text-muted">{s.d}</p>
          </Reveal>
        ))}
      </ol>
      {withCta && (
        <div className="mt-14">
          <Button href="/technology" variant="blue">Explore our technology</Button>
        </div>
      )}
    </Section>
  );
}
