import { PageHero, Section, Eyebrow } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FounderContact } from "@/components/sections/FounderContact";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Contact", "Contact LeapAI about partnerships, funding, research, media or early access.", "/contact");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Start a conversation." lead="Funders, partners, researchers and journalists are all welcome." />
      <Section id="enquiry" labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 id="contact-title" className="font-display text-3xl font-bold leading-tight text-navy md:text-4xl">We read every message.</h2>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Based in</dt>
                <dd className="mt-1 text-lg text-ink">Ghana, working with partners worldwide</dd>
              </div>
              {SITE.contactEmail && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-blue">Email</dt>
                  <dd className="mt-1 text-lg"><a className="text-blue underline underline-offset-2" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></dd>
                </div>
              )}
            </dl>
            <p className="mt-8 text-sm text-muted">Looking for funding or partnership conversations? The dedicated forms on the Support and Partnerships pages help us respond faster.</p>
          </div>
          <div className="rounded-sm bg-soft p-6 md:p-10">
            <EnquiryForm kind="contact" successNote="We will reply using the email address you gave us." />
          </div>
        </div>
      </Section>
      <FounderContact />
    </>
  );
}
