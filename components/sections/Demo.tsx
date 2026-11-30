"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Section, Eyebrow, H2, Badge } from "@/components/ui/Section";

const TABS = [
  { id: "onboarding", label: "Conversational onboarding", short: "Onboarding" },
  { id: "skills", label: "Skills discovery", short: "Skills" },
  { id: "jobs", label: "Geographically eligible jobs", short: "Eligible jobs" },
  { id: "apply", label: "Application assistance", short: "Applications" },
  { id: "interview", label: "Interview preparation", short: "Interviews" },
  { id: "progress", label: "Employment progress tracking", short: "Progress" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function Bubble({ from, children }: { from: "ai" | "me"; children: ReactNode }) {
  const ai = from === "ai";
  return (
    <div className={`flex ${ai ? "justify-start" : "justify-end"}`}>
      <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.82rem] leading-snug ${ai ? "rounded-bl-sm bg-soft text-ink" : "rounded-br-sm bg-blue text-white"}`}>{children}</div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start" aria-hidden="true">
      <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-soft px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue/60" style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>
    </div>
  );
}

/** Reveals children one at a time, like a conversation. Shows everything at once for reduced motion. */
function Sequence({ items, gap = 1100 }: { items: ReactNode[]; gap?: number }) {
  const [n, setN] = useState(items.length);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(1);
    let i = 1;
    setTyping(items.length > 1);
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= items.length) {
        setTyping(false);
        window.clearInterval(id);
      }
    }, gap);
    return () => window.clearInterval(id);
  }, [items.length, gap]);
  return (
    <div className="space-y-2.5" aria-live="off">
      {items.slice(0, n).map((it, i) => (
        <div key={i}>{it}</div>
      ))}
      {typing && <Typing />}
    </div>
  );
}

const Pill = ({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "yellow" | "grey" | "ok" }) => {
  const c = { blue: "bg-blue/10 text-blue", yellow: "bg-yellow text-navy", grey: "bg-line text-muted", ok: "bg-[#d9f5e3] text-[#0b5a2b]" }[tone];
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${c}`}>{children}</span>;
};

function Scene({ id }: { id: TabId }) {
  switch (id) {
    case "onboarding":
      return (
        <Sequence
          items={[
            <Bubble key="a" from="ai">Hello, I am the LeapAI assistant. I will help you find work you can actually apply for. What kind of work are you looking for?</Bubble>,
            <Bubble key="b" from="me">I studied graphic design in Kumasi. I have done a few small projects but no full time job yet.</Bubble>,
            <Bubble key="c" from="ai">Thank you. Which languages do you work in, and do you have a laptop or mostly a phone?</Bubble>,
            <Bubble key="d" from="me">English and Twi. Mostly my phone.</Bubble>,
            <Bubble key="e" from="ai">That is fine. I will look for work you can do from a phone first, and I will tell you clearly when a role needs a laptop.</Bubble>,
          ]}
        />
      );
    case "skills":
      return (
        <div className="space-y-3">
          <Bubble from="ai">From what you told me, these skills are in demand. You decide what goes on your profile.</Bubble>
          {[
            ["Visual design", "Strong signal", "From your projects", "ok"],
            ["Canva and Figma", "You mentioned this", "Tap to confirm", "blue"],
            ["Client communication", "Suggested", "Do you want to add it?", "yellow"],
            ["Social media content", "Suggested", "Do you want to add it?", "yellow"],
          ].map(([s, a, b, t]) => (
            <div key={s} className="flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
              <div>
                <p className="text-[0.85rem] font-semibold text-navy">{s}</p>
                <p className="text-[0.72rem] text-muted">{b}</p>
              </div>
              <Pill tone={t as "ok"}>{a}</Pill>
            </div>
          ))}
        </div>
      );
    case "jobs":
      return (
        <div className="space-y-3">
          <Bubble from="ai">I found 3 sample roles worth a look and hid 5 that are restricted to other countries.</Bubble>
          {[
            ["Brand designer", "Sample Studio", "Eligible", "ok", "The listing names Ghana as an eligible location."],
            ["Social media designer", "Sample Agency", "Likely eligible", "blue", "Listing says open to Africa. Timezone overlap needed."],
            ["Product illustrator", "Sample Labs", "Unclear", "yellow", "Country not stated. I suggest asking before you apply."],
          ].map(([t, c, l, tone, ev]) => (
            <div key={t} className="rounded-xl border border-line p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[0.85rem] font-bold text-navy">{t}</p>
                  <p className="text-[0.72rem] text-muted">{c}, remote</p>
                </div>
                <Pill tone={tone as "ok"}>{l}</Pill>
              </div>
              <p className="mt-2 text-[0.72rem] leading-snug text-ink"><span className="font-semibold">Evidence:</span> {ev}</p>
            </div>
          ))}
        </div>
      );
    case "apply":
      return (
        <div className="space-y-3">
          <Bubble from="ai">Your CV line is vague. Here is a stronger draft. Please add a real result only you know.</Bubble>
          <div className="rounded-xl border border-line p-3 text-[0.78rem]">
            <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-muted">Before</p>
            <p className="mt-1 text-muted line-through decoration-1">Did design for many clients.</p>
            <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-wider text-blue">Suggested</p>
            <p className="mt-1 font-medium text-navy">Designed social media graphics for small business clients, [add your real result here].</p>
          </div>
          <div className="rounded-xl bg-soft p-3 text-[0.78rem] text-ink">
            <p className="font-semibold text-navy">Draft cover note ready</p>
            <p className="mt-1 text-muted">Nothing is sent until you approve it.</p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full border border-navy px-3 py-1.5 text-[0.72rem] font-semibold text-navy">Edit</span>
              <span className="rounded-full bg-yellow px-3 py-1.5 text-[0.72rem] font-semibold text-navy">Approve</span>
            </div>
          </div>
        </div>
      );
    case "interview":
      return (
        <Sequence
          items={[
            <Bubble key="a" from="ai">Let us practise. Question 1: Tell me about a project you are proud of.</Bubble>,
            <Bubble key="b" from="me">I made a logo and posters for a bakery near my house.</Bubble>,
            <Bubble key="c" from="ai">Good start. Add what you did, what changed for the bakery and what you learned. Want to try again?</Bubble>,
            <div key="d" className="flex flex-wrap gap-1.5"><Pill tone="grey">Practise another question</Pill><Pill tone="grey">Try again</Pill><Pill tone="grey">Prepare for a video call</Pill></div>,
          ]}
        />
      );
    case "progress":
      return (
        <div className="space-y-3">
          <Bubble from="ai">Here is where you are. This is sample data.</Bubble>
          <div className="grid grid-cols-4 gap-1.5 text-center">
            {[["4", "Saved"], ["3", "Applied"], ["1", "Interview"], ["0", "Paid work"]].map(([n, l], i) => (
              <div key={l} className={`rounded-lg p-2 ${i === 3 ? "bg-yellow" : "bg-soft"}`}>
                <p className="font-display text-xl font-bold text-navy">{n}</p>
                <p className="text-[0.62rem] font-semibold uppercase text-muted">{l}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-line p-3 text-[0.78rem]">
            <p className="font-semibold text-navy">Next step</p>
            <p className="mt-1 text-muted">Interview with Sample Studio on Thursday. Practise 3 more questions first.</p>
          </div>
          <div className="rounded-xl bg-soft p-3 text-[0.75rem] text-muted">When you earn from a job, you can choose to record it. Income is only tracked with your consent.</div>
        </div>
      );
  }
}

export function Demo({ heading = true }: { heading?: boolean }) {
  const [tab, setTab] = useState<TabId>("onboarding");
  const active = TABS.find((t) => t.id === tab)!;
  return (
    <Section tone="soft" id="technology" labelledBy="demo-title">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-20">
        <div className="min-w-0">
          {heading && (
            <>
              <Eyebrow>Meet the technology</Eyebrow>
              <H2 id="demo-title" className="text-navy">Meet the LeapAI employment agent.</H2>
            </>
          )}
          {!heading && <h2 id="demo-title" className="sr-only">Interactive product concept</h2>}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Badge tone="navy">Product concept</Badge>
            <p className="text-sm font-medium text-muted">Illustrative preview. Not a live product. All names and jobs are sample data.</p>
          </div>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Choose a moment in the journey to see how the assistant could work. Everything on the screen is an illustration of what we plan to build and test.</p>

          <div role="tablist" aria-label="Product concept scenes" className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:grid lg:overflow-visible">
            {TABS.map((t, i) => {
              const on = t.id === tab;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="demo-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") setTab(TABS[(i + 1) % TABS.length].id);
                    if (e.key === "ArrowLeft" || e.key === "ArrowUp") setTab(TABS[(i + TABS.length - 1) % TABS.length].id);
                  }}
                  className={`flex min-h-12 shrink-0 items-center gap-4 rounded-full border-2 px-5 py-2 text-left font-display font-semibold transition-colors lg:rounded-sm lg:py-3.5 ${on ? "border-blue bg-blue text-white" : "border-line bg-white text-navy hover:border-blue"}`}
                >
                  <span className={`text-sm ${on ? "text-yellow" : "text-blue"}`}>0{i + 1}</span>
                  <span className="whitespace-nowrap text-[0.95rem] lg:hidden">{t.short}</span>
                  <span className="hidden text-lg lg:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[22rem]">
          <div className="relative rounded-[2.4rem] bg-navy p-3 shadow-[0_30px_60px_-20px_rgba(8,27,64,.5)]">
            <div className="overflow-hidden rounded-[1.8rem] bg-white">
              <div className="flex items-center gap-2.5 bg-blue px-4 py-3 text-white">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-yellow font-display text-xs font-bold text-navy">AI</span>
                <div>
                  <p className="font-display text-sm font-bold leading-none">LeapAI assistant</p>
                  <p className="mt-1 text-[0.65rem] text-white/80">Concept preview</p>
                </div>
              </div>
              <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="h-[27rem] overflow-y-auto p-4" tabIndex={0}>
                <Scene key={tab} id={tab} />
              </div>
              <div className="border-t border-line bg-soft px-4 py-2 text-center text-[0.65rem] font-semibold uppercase tracking-wider text-muted">Illustrative example: {active.label}</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
