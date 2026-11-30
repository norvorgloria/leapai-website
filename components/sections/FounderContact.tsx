import { Section, Eyebrow } from "@/components/ui/Section";
import { SITE } from "@/lib/site";

/** Direct line to the founder, for funders and partners who prefer a conversation to a form. */
export function FounderContact({ heading = "Prefer to speak with the founder directly?" }: { heading?: string }) {
  return (
    <Section tone="navy" id="founder-contact" labelledBy="founder-contact-title" className="!py-14 md:!py-16">
      <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Eyebrow tone="dark">For funders and partners</Eyebrow>
          <h2 id="founder-contact-title" className="font-display text-3xl font-bold leading-tight md:text-4xl">{heading}</h2>
          <p className="mt-3 max-w-xl text-white/75">Gloria Norvor leads LeapAI and replies to funding and partnership messages herself.</p>
        </div>
        <ul className="grid gap-3">
          <li>
            <a href={`mailto:${SITE.contactEmail}`} className="flex items-center justify-between gap-4 rounded-sm bg-yellow px-5 py-4 font-display font-bold text-navy transition-transform hover:-translate-y-0.5">
              <span>Email {SITE.contactEmail}</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
          <li>
            <a href={SITE.founderLinkedIn} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 rounded-sm border border-white/40 px-5 py-4 font-display font-bold text-white transition-colors hover:bg-white/10">
              <span>Gloria Norvor on LinkedIn</span>
              <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
