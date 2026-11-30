import { PageHero, Section } from "@/components/ui/Section";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta("Privacy notice", "How LeapAI handles personal information submitted through this website.", "/privacy") };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Privacy notice" title="How we handle your details." />
      <Section>
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink">
          <h2 className="font-display text-2xl font-bold text-navy">What we collect</h2>
          <p>Only what you type into our forms: name, contact details, organisation, country, employment status, the kind of work you want, and your message. Each form also records that you gave consent and when.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Why we collect it</h2>
          <p>To respond to your enquiry, to keep you updated about the LeapAI pilot, and to understand who we are building for. We do not sell personal information.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Where it is stored</h2>
          <p>Securely, with access limited to the LeapAI team.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Your rights</h2>
          <p>You can ask to see, correct or delete your details at any time. We follow Ghana&apos;s Data Protection Act, 2012 (Act 843) and other laws that apply to the people we serve.</p>
          <h2 className="font-display text-2xl font-bold text-navy">Contact</h2>
          <p>LeapAI, led by Gloria Norvor. Email <a className="text-blue underline underline-offset-2" href="mailto:admin@glorianorvor.com">admin@glorianorvor.com</a>.</p>
        </div>
      </Section>
    </>
  );
}
