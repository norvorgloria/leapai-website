import Link from "next/link";
import { Section, Eyebrow, H2 } from "@/components/ui/Section";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { FOUNDER_PHOTO } from "@/lib/site";

export function Founder({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section tone="soft" id="founder" labelledBy="founder-title">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <PhotoPlaceholder
              label="Photograph of Gloria Norvor, founder"
              hint="Replace with your own portrait. Portrait ratio 4:5, at least 1200 pixels wide. Set FOUNDER_PHOTO in lib/site.ts."
              src={FOUNDER_PHOTO}
              alt="Gloria Norvor speaking with a microphone at a workshop"
            />
            <div className="absolute -bottom-5 -right-3 bg-yellow px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-navy md:-right-6" aria-hidden="true">Gloria Norvor, Founder</div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <Eyebrow>The founder story</Eyebrow>
          <H2 id="founder-title" className="text-navy">One opportunity changed my life.</H2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
            <p>At 21, I was a self taught product designer in Ghana trying to break into technology without a computer science degree.</p>
            <p>An international client found me through LinkedIn. Later, I secured a remote role with a US company.</p>
            <p>I didn&apos;t have to leave Ghana to access global work. But I realised how much depended on being discoverable, knowing where to look and understanding how to navigate the system.</p>
            <p>Through founding LinkedIn Visibility Academy, I met ambitious people trying to find their own way into the global economy. I wanted to build something that could help them even when I wasn&apos;t in the room.</p>
            <p className="font-display text-2xl font-semibold text-blue">That is why I&apos;m building LeapAI.</p>
          </div>
          <p className="mt-6 font-display font-semibold text-navy">Gloria Norvor, Founder</p>
          <p className="mt-2 max-w-lg text-sm text-muted">This is the founder&apos;s own experience. It is not a LeapAI result. LeapAI is at pre launch stage.</p>
          {showLink && (
            <p className="mt-6">
              <Link href="/story" className="font-semibold text-blue underline decoration-2 underline-offset-4 hover:text-blue-700">Read the full story →</Link>
            </p>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
