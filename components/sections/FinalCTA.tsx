import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-24 text-white md:py-36" aria-labelledby="final-title">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-32 top-0 h-[34rem] w-[34rem] rounded-full bg-blue/50 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="final-title" className="max-w-5xl font-display text-5xl font-bold leading-[0.98] tracking-tight text-balance md:text-8xl">
          The next leap <span className="text-yellow">belongs to everyone.</span>
        </h2>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-white/85">If you believe where someone is born should not determine how far they can go, help us build a different future.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/support#enquiry" variant="yellow">Discuss funding opportunities</Button>
          <Button href="/partnerships#enquiry" variant="outline-light">Become a partner</Button>
          <Button href="/early-access" variant="outline-light">Join early access</Button>
        </div>
      </div>
    </section>
  );
}
