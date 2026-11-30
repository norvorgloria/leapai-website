import { PageHero, Section, Badge } from "@/components/ui/Section";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta("Privacy notice", "How LeapAI intends to handle personal information submitted through this website. Draft pending legal review.", "/privacy"), robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Privacy notice" title="How we handle your details." />
      <Section>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink">
          <div className="rounded-sm border-2 border-navy bg-yellow/30 p-5 text-base">
            <Badge tone="navy">Draft for legal review</Badge>
            <p className="mt-3 font-semibold text-navy">This is a placeholder. It has not been approved by a lawyer or data protection adviser. Replace it with the approved notice before the forms go live.</p>
          </div>
          <h2 className="font-display text-2xl font-bold text-navy">What we collect</h2>
          <p>Only what you type into our forms: name, contact details, organisation, country, employment status, the kind of work you want, and your message. Each form also records that you gave consent and when.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Why we collect it</h2>
          <p>To respond to your enquiry, to keep you updated about the LeapAI pilot, and to understand who we are building for. We do not sell personal information.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Where it is stored</h2>
          <p>In a secure database operated for LeapAI. Access is limited to the LeapAI team. [Confirm hosting provider and region.]</p>
          <h2 className="font-display text-2xl font-bold text-navy">Your rights</h2>
          <p>You can ask to see, correct or delete your details at any time. We intend to follow Ghana&apos;s Data Protection Act, 2012 (Act 843) and other laws that apply to the people we serve. [Confirm registration and legal basis with counsel.]</p>
          <h2 className="font-display text-2xl font-bold text-navy">Contact</h2>
          <p>[Add data controller name and contact details.]</p>
        </div>
      </Section>
    </>
  );
}
