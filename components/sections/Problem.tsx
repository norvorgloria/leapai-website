import { Section, Eyebrow, H2 } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { SOURCES } from "@/lib/site";

function Meta({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="mt-6 grid gap-x-6 gap-y-2 border-t border-line pt-5 text-sm sm:grid-cols-[auto_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="font-semibold uppercase tracking-wider text-muted">{k}</dt>
          <dd className="text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function DotGrid() {
  // 173.3 / 259.1 = 66.9%, shown as roughly 67 of every 100.
  return (
    <div className="mt-6" role="img" aria-label="A grid of 100 dots. About 67 are highlighted to show that around two in three young people not in employment, education or training are young women.">
      <div className="grid grid-cols-10 gap-1.5 sm:max-w-xs" aria-hidden="true">
        {Array.from({ length: 100 }).map((_, i) => (
          <span key={i} className={`aspect-square rounded-full ${i < 67 ? "bg-blue" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">About 67 in every 100 young people not in employment, education or training are young women (173.3 million of 259.1 million).</p>
    </div>
  );
}

export function Problem({ compact = false }: { compact?: boolean }) {
  return (
    <Section id="problem" labelledBy="problem-title">
      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-end">
        <div>
          <Eyebrow>The problem in numbers</Eyebrow>
          <H2 id="problem-title">The scale of the challenge</H2>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          These numbers represent people with ambitions, families and futures. Some need skills. Others already have skills but lack access to employers, networks, technology or the information required to find work.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-line md:grid-cols-12">
        <Reveal className="bg-white p-7 md:col-span-7 md:p-12">
          <p className="font-display text-[5.5rem] font-bold leading-none tracking-tighter text-blue sm:text-[8rem] lg:text-[10rem]">
            <CountUp to={259} suffix="M" />
          </p>
          <p className="mt-4 max-w-md font-display text-2xl font-semibold leading-snug text-navy">young people aged 15 to 24 were out of employment, education or training worldwide in 2024.</p>
          <Meta
            rows={[
              ["Year", "2024 (rounded estimate)"],
              ["Population", "Young people aged 15 to 24 who were not in employment, education or training (NEET), worldwide"],
              ["Source", <a key="s" href={SOURCES.ilo.href} target="_blank" rel="noopener noreferrer" className="text-blue underline underline-offset-2">{SOURCES.ilo.label}</a>],
            ]}
          />
        </Reveal>

        <Reveal className="bg-white p-7 md:col-span-5 md:p-10" delay={80}>
          <p className="font-display text-7xl font-bold leading-none tracking-tighter text-navy md:text-8xl">
            <CountUp to={173} suffix="M" />
          </p>
          <p className="mt-4 font-display text-xl font-semibold leading-snug text-navy">of them were young women.</p>
          <DotGrid />
          <Meta
            rows={[
              ["Year", "2024"],
              ["Population", "Young women who were NEET, worldwide (173.3 million, 28.2% of young women)"],
              ["Source", <a key="s" href={SOURCES.ilo.href} target="_blank" rel="noopener noreferrer" className="text-blue underline underline-offset-2">ILO, Trends 2025</a>],
            ]}
          />
        </Reveal>

        <Reveal className="bg-navy p-7 text-white md:col-span-12 md:p-12" delay={120}>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-center">
            <p className="font-display text-[5.5rem] font-bold leading-none tracking-tighter text-yellow sm:text-[8rem]">
              <CountUp to={32.4} suffix="%" decimals={1} />
            </p>
            <div>
              <p className="max-w-2xl font-display text-2xl font-semibold leading-snug">of economically active young people aged 15 to 24 in Ghana were unemployed, on average, across the first three quarters of 2025.</p>
              <div className="mt-6 h-3 max-w-xl overflow-hidden rounded-full bg-white/15" role="img" aria-label="32.4 percent of the bar is filled">
                <div className="h-full rounded-full bg-yellow" style={{ width: "32.4%" }} />
              </div>
              <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm text-white/80 sm:grid-cols-[auto_1fr]">
                <dt className="font-semibold uppercase tracking-wider text-white/60">Period</dt>
                <dd>Average of Q1 to Q3 2025</dd>
                <dt className="font-semibold uppercase tracking-wider text-white/60">Population</dt>
                <dd>Economically active (labour force) young people aged 15 to 24 in Ghana, not all young people</dd>
                <dt className="font-semibold uppercase tracking-wider text-white/60">Source</dt>
                <dd><a href={SOURCES.gss.href} target="_blank" rel="noopener noreferrer" className="text-yellow underline underline-offset-2">{SOURCES.gss.label}</a></dd>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <p className="font-display text-2xl font-semibold leading-snug text-navy md:text-3xl">We are starting with the barriers technology can help remove.</p>
        <p className="text-sm leading-relaxed text-muted">
          The global and Ghana figures describe different populations and must not be added together or treated as our addressable market. They demonstrate need.{compact ? "" : " The ILO figures are rounded 2024 estimates."}
        </p>
      </div>
    </Section>
  );
}
