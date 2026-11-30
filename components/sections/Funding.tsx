import { Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FUNDING_STAGES } from "@/lib/site";

const heights = ["md:min-h-[15rem]", "md:min-h-[20rem]", "md:min-h-[25rem]", "md:min-h-[31rem]"];
const fills = ["bg-soft text-navy", "bg-[#dbe6ff] text-navy", "bg-blue text-white", "bg-navy text-white"];

export function Funding({ cta = true }: { cta?: boolean }) {
  let running = 0;
  return (
    <Section id="funding" labelledBy="funding-title">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <Eyebrow>What your funding could make possible</Eyebrow>
          <H2 id="funding-title" className="text-navy">Fund the infrastructure, not just the next application.</H2>
        </div>
        <p className="text-lg leading-relaxed text-muted">
          Our founding fundraising goal is <strong className="text-navy">$100,000</strong>. Philanthropy can help build sustainable technology infrastructure that keeps working for many people, rather than funding one off employment interventions.
        </p>
      </div>

      <ol className="mt-14 grid items-end gap-4 md:grid-cols-4">
        {FUNDING_STAGES.map((s, i) => {
          running += s.amount;
          return (
            <Reveal as="li" key={s.name} delay={i * 110} className={`flex flex-col justify-between rounded-sm p-6 ${fills[i]} ${heights[i]}`}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">Stage {i + 1}</p>
                <p className="mt-3 font-display text-5xl font-bold tracking-tight">${s.amount.toLocaleString("en-GB")}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">{s.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed opacity-85">{s.text}</p>
              </div>
              <p className="mt-6 border-t border-current/25 pt-3 text-sm font-semibold opacity-80">Cumulative: ${running.toLocaleString("en-GB")}</p>
            </Reveal>
          );
        })}
      </ol>

      <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          We plan to combine grants with institutional revenue from employers, universities, NGOs and sponsors to keep essential job seeker access free. Pricing and willingness to pay remain to be validated. Funding is not secured and we are not yet accepting donations.
        </p>
        {cta && (
          <div className="flex flex-wrap gap-3">
            <Button href="/support#enquiry" variant="yellow">Discuss funding opportunities</Button>
            <Button href="/support#enquiry" variant="outline">Request the concept note</Button>
          </div>
        )}
      </div>
    </Section>
  );
}
