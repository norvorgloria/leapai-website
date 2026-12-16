"use client";
import { useEffect, useState, type FormEvent } from "react";

type Job = { title: string; company: string; location: string; url: string; date: string; source: string };
type Msg = { role: "user" | "model"; text: string };

const FIELDS = [
  ["name", "First name"],
  ["location", "Where do you live?"],
  ["education", "Education"],
  ["skills", "Your skills (for example design, writing, customer support)"],
  ["experience", "Experience"],
  ["interests", "What work interests you?"],
  ["hours", "Hours available each week"],
  ["tools", "Phone, laptop and internet access"],
  ["goal", "Your goal"],
] as const;

export default function Agent() {
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Msg[]>([]);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [matched, setMatched] = useState(true);
  const [fresh, setFresh] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [jobError, setJobError] = useState("");
  const [question, setQuestion] = useState("");
  const [progress, setProgress] = useState<Record<string, string>>({});

  function track(j: Job, status: string) {
    const key = `${j.title} at ${j.company}`;
    const next = { ...progress, [key]: status };
    if (!status) delete next[key];
    setProgress(next);
    try { localStorage.setItem("leapai-progress", JSON.stringify(next)); } catch {}
  }

  function adapt() {
    const results = Object.entries(progress).slice(-15).map(([job, status]) => `${status}: ${job}`).join("\n");
    ask([...history, { role: "user", text: `Here are my results so far:\n${results}\nAdjust my plan and tell me the next three steps.` }]);
  }

  async function scout(p: Record<string, string>) {
    setJobError("");
    try {
      const q = `${p.skills ?? ""} ${p.interests ?? ""}`;
      const r = await fetch(`/api/jobs?q=${encodeURIComponent(q)}`);
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      let seen: string[] = [];
      try { seen = JSON.parse(localStorage.getItem("leapai-seen") ?? "[]"); } catch {}
      setFresh(seen.length ? d.jobs.filter((j: Job) => !seen.includes(j.url)).map((j: Job) => j.url) : []);
      try { localStorage.setItem("leapai-seen", JSON.stringify([...new Set([...seen, ...d.jobs.map((j: Job) => j.url)])].slice(-200))); } catch {}
      setMatched(d.matched);
      setJobs(d.jobs);
    } catch {
      setJobError("We could not load jobs just now. Please try again later.");
    }
  }

  useEffect(() => {
    try { setProgress(JSON.parse(localStorage.getItem("leapai-progress") ?? "{}") ?? {}); } catch {}
    try {
      const saved = JSON.parse(localStorage.getItem("leapai-profile") ?? "null");
      if (saved) { setProfile(saved); scout(saved); }
    } catch {}
  }, []);

  async function ask(next: Msg[]) {
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, history: next }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setHistory([...next, { role: "model", text: d.text }]);
      setQuestion("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function start(e: FormEvent) {
    e.preventDefault();
    try { localStorage.setItem("leapai-profile", JSON.stringify(profile)); } catch {}
    scout(profile);
    ask([]);
  }

  function follow(e: FormEvent) {
    e.preventDefault();
    if (question.trim()) ask([...history, { role: "user", text: question.trim() }]);
  }

  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([history.map((m) => m.text).join("\n\n")], { type: "text/plain" }));
    a.download = "my leapai plan.txt";
    a.click();
  }

  const input = "mt-1 w-full rounded-lg border border-line px-3 py-3 text-base";
  const button = "rounded-full bg-yellow px-6 py-3 font-semibold text-navy disabled:opacity-60";

  return (
    <>
      <section className="bg-navy px-5 pb-12 pt-32 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Your LeapAI agent</h1>
          <p className="mt-4 text-lg text-white/80">Tell us about yourself. The agent builds your plan and scouts remote jobs, refreshed daily.</p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-10">
        <form onSubmit={start} className="space-y-4">
          {FIELDS.map(([key, label]) => (
            <label key={key} className="block font-semibold text-navy">
              {label}
              <input className={input} maxLength={300} required={key === "skills" || key === "goal"} value={profile[key] ?? ""} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })} />
            </label>
          ))}
          <p className="text-sm text-muted">Your answers are sent to Google Gemini to write your plan, and Google may use them to improve its products. Do not enter ID numbers, bank details or anything private. Your profile is saved on this device.</p>
          <button className={button} disabled={busy}>{busy ? "Working on it..." : "Create my plan and find jobs"}</button>
        </form>

        {error && <p role="alert" className="rounded-lg bg-yellow p-4 text-navy">{error}</p>}

        {history.length > 0 && (
          <section aria-live="polite" className="space-y-4">
            {history.map((m, i) => (
              <div key={i} className={`whitespace-pre-wrap rounded-2xl p-4 ${m.role === "model" ? "bg-soft" : "bg-blue text-white"}`}>{m.text}</div>
            ))}
            <div className="flex gap-3">
              <button type="button" className={button} onClick={() => navigator.clipboard.writeText(history.map((m) => m.text).join("\n\n"))}>Copy</button>
              <button type="button" className={button} onClick={download}>Download</button>
            </div>
            <form onSubmit={follow} className="flex gap-2">
              <input aria-label="Ask the agent" className={input} maxLength={1000} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask the agent to refine your plan" />
              <button className={button} disabled={busy}>Send</button>
            </form>
          </section>
        )}

        {jobError && <p role="alert" className="rounded-lg bg-yellow p-4 text-navy">{jobError}</p>}

        {jobs && (
          <section>
            <h2 className="font-display text-2xl font-bold text-navy">Today&apos;s scouted jobs</h2>
            <p className="mt-2 text-sm text-muted">{matched ? "Matched to your skills and interests." : "No close match today, so here are the latest open roles."} Listed as open to your region or worldwide. Check each listing before applying and never pay to apply.</p>
            {jobs.length === 0 && <p className="mt-4">No open roles found today. Please come back tomorrow.</p>}
            <ul className="mt-4 space-y-3">
              {jobs.map((j) => (
                <li key={j.url} className="rounded-xl border border-line p-4">
                  <a href={j.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue underline">{j.title}</a>
                  {fresh.includes(j.url) && <span className="ml-2 rounded-full bg-yellow px-2 py-0.5 text-xs font-bold text-navy">New</span>}
                  <p className="text-sm text-muted">{j.company}. {j.location}. Source: {j.source}</p>
                  <select aria-label={`Your progress on ${j.title}`} className="mt-2 rounded-lg border border-line px-2 py-2 text-sm" value={progress[`${j.title} at ${j.company}`] ?? ""} onChange={(e) => track(j, e.target.value)}>
                    <option value="">Track your progress</option>
                    <option>Saved</option>
                    <option>Applied</option>
                    <option>Got an interview</option>
                    <option>No reply</option>
                    <option>Got paid work</option>
                  </select>
                </li>
              ))}
            </ul>
            {Object.keys(progress).length > 0 && (
              <button type="button" className={`${button} mt-4`} disabled={busy} onClick={adapt}>Update my plan from my results</button>
            )}
          </section>
        )}
      </div>
    </>
  );
}
