import { Section, Eyebrow, H2, Badge } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

const focus = ["Women", "Unemployed young people", "Underserved communities", "People facing geographical employment restrictions", "Individuals without access to expensive AI tools"];
const principles = [
  { t: "Free essential assistance", d: "Core help to find and pursue work stays free for the people we serve.", s: "Our principle" },
  { t: "Mobile first design", d: "Designed for affordable Android phones before large screens.", s: "Our principle" },
  { t: "Low data accessibility", d: "Lightweight experiences for slow and expensive connections.", s: "Planned" },
  { t: "Voice and multilingual capabilities", d: "Speaking and reading in the languages people actually use.", s: "Planned" },
];

export function Underserved() {
  return (
    <Section tone="soft" id="underserved" labelledBy="under-title">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Eyebrow>Designed for underserved populations</Eyebrow>
          <H2 id="under-title" className="text-navy">Built for the people technology often leaves behind.</H2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Our first programme focuses on unemployed and underemployed young adults, women and underserved communities in Ghana. We will work with employers and community institutions to address real demand, not just increase the number of applications.
          </p>
          <ul className="mt-9 divide-y divide-line border-y border-line">
            {focus.map((f, i) => (
              <Reveal as="li" key={f} delay={i * 60} className="flex items-baseline gap-5 py-4">
                <span className="font-display text-sm font-bold text-blue">0{i + 1}</span>
                <span className="font-display text-xl font-semibold text-navy md:text-2xl">{f}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <PhotoPlaceholder
            label="Young women and graduates using phones for work"
            hint="Use authentic, dignified photography of capable professionals, with consent. No stock images that show people as helpless recipients."
            ratio="16 / 10"
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <li key={p.t} className="rounded-sm bg-white p-5 shadow-[0_1px_0_#d9e2f5]">
                <Badge tone={p.s === "Planned" ? "outline" : "yellow"}>{p.s}</Badge>
                <h3 className="mt-3 font-display text-xl font-bold text-navy">{p.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
