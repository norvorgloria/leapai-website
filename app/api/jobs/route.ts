import { NextResponse } from "next/server";

type Job = { title: string; company: string; location: string; url: string; date: string; source: string; text: string };

// Listings are fetched from public job feeds and cached for one day.
const DAY = { next: { revalidate: 86400 } };
const OPEN = /worldwide|anywhere|global|africa|ghana|emea/i;
const STOP = new Set(["and", "the", "with", "for", "want", "work", "job", "have", "that", "can", "from", "good", "skills"]);

async function remotive(): Promise<Job[]> {
  const r = await fetch("https://remotive.com/api/remote-jobs", DAY);
  if (!r.ok) throw new Error("remotive");
  const d = await r.json();
  return (d.jobs ?? []).map((j: any) => ({
    title: j.title, company: j.company_name, location: j.candidate_required_location ?? "",
    url: j.url, date: j.publication_date, source: "Remotive", text: `${j.title} ${j.category} ${(j.tags ?? []).join(" ")}`,
  }));
}

async function jobicy(): Promise<Job[]> {
  const r = await fetch("https://jobicy.com/api/v2/remote-jobs?count=50", DAY);
  if (!r.ok) throw new Error("jobicy");
  const d = await r.json();
  return (d.jobs ?? []).map((j: any) => ({
    title: j.jobTitle, company: j.companyName, location: j.jobGeo ?? "",
    url: j.url, date: j.pubDate, source: "Jobicy", text: `${j.jobTitle} ${[j.jobIndustry].flat().join(" ")}`,
  }));
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.slice(0, 500).toLowerCase() ?? "";
  const words = [...new Set(q.split(/[^a-z]+/).filter((w) => w.length > 2 && !STOP.has(w)))];

  const results = await Promise.allSettled([remotive(), jobicy()]);
  const all = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  if (!all.length) return NextResponse.json({ error: "Job feeds are unavailable right now." }, { status: 502 });

  const scored = all
    .filter((j) => OPEN.test(j.location) && /^https:\/\//.test(j.url))
    .map((j) => ({ j, score: words.filter((w) => new RegExp(`\\b${w}`, "i").test(j.text)).length }))
    .sort((a, b) => b.score - a.score || Date.parse(b.j.date) - Date.parse(a.j.date));

  const matched = scored.filter((s) => s.score > 0);
  const jobs = (matched.length ? matched : scored).slice(0, 10).map(({ j }) => {
    const { text, ...rest } = j;
    return rest;
  });
  return NextResponse.json({ jobs, matched: matched.length > 0 });
}
