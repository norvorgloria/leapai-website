import Link from "next/link";
import { Logo } from "./Logo";
import { FOOTER_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-snug">Intelligence for human advancement.</p>
            <p className="mt-3 text-white/70">Built in Ghana. Designed for humanity.</p>
          </div>
          <nav aria-label="Footer">
            <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-yellow">Explore</p>
            <ul className="grid gap-2.5">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-yellow">Get involved</p>
            <ul className="grid gap-2.5">
              <li><Link href="/support" className="text-white/80 hover:text-white">Discuss funding opportunities</Link></li>
              <li><Link href="/partnerships" className="text-white/80 hover:text-white">Become a partner</Link></li>
              <li><Link href="/early-access" className="text-white/80 hover:text-white">Join early access</Link></li>
              <li><a href={`mailto:${SITE.contactEmail}`} className="text-white/80 hover:text-white">{SITE.contactEmail}</a></li>
              <li><a href={SITE.founderLinkedIn} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">Founder on LinkedIn</a></li>
              <li><Link href={SITE.privacyUrl} className="text-white/80 hover:text-white">Privacy notice</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 border-t border-white/15 pt-8 text-sm leading-relaxed text-white/60">
          <p className="max-w-4xl">
            LeapAI is an emerging independent nonprofit technology initiative at pre launch stage. The LeapAI employment agent is a product concept and is not yet live. Impact figures on this site are proposed targets, not achieved results. Funding and partnerships are not confirmed. We are not yet accepting donations while legal registration and payment arrangements are confirmed.
          </p>
          <p className="mt-4">© {new Date().getFullYear()} LeapAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
