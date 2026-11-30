import { PageHero, Section, Eyebrow } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Early Access", "Join the LeapAI waitlist. We are preparing a pilot in Ghana for people looking for accessible work opportunities. Joining does not guarantee admission or employment.", "/early-access");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Early access" title="Your next leap starts here." />
      <Section id="join" labelledBy="join-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Join the waitlist</Eyebrow>
            <h2 id="join-title" className="font-display text-3xl font-bold leading-tight text-navy md:text-4xl">Help shape what we build.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">We are preparing a pilot in Ghana for people looking for accessible work opportunities. Join the waitlist to receive updates and help shape the product.</p>
            <p className="mt-6 rounded-sm border-l-4 border-yellow bg-soft p-5 text-ink">Joining does not guarantee pilot admission or employment. The LeapAI assistant is a concept and is not yet available.</p>
            <ul className="mt-8 space-y-3 text-ink">
              {["It takes about two minutes.", "Free. You never pay to join.", "You choose what you share with us."].map((t) => (
                <li key={t} className="flex items-center gap-3"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-blue" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-sm bg-soft p-6 md:p-10">
            <EnquiryForm kind="early_access" successNote="You are on the list. Joining does not guarantee pilot admission or employment. We will update you as the pilot takes shape." />
          </div>
        </div>
      </Section>
    </>
  );
}
