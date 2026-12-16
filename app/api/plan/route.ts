import { NextResponse } from "next/server";

export const maxDuration = 60;

const SYSTEM = `You are the LeapAI employment agent for young people, women and underserved people, starting in Ghana. Write in British English, in plain text with short headings and no markdown symbols. Do not use hyphens or dashes. Never invent job openings, employers, statistics, pay figures or qualifications the person did not mention. Never ask for ID or bank numbers. Warn the person never to pay a fee to get a job.`;

const PLAN = `Using the profile, give: 3 realistic opportunity paths and why each fits; the skills gaps; a 7 day action plan; a short CV summary; and a ready to send outreach message.`;

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "The agent is not connected yet." }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 8) return NextResponse.json({ error: "Please wait a minute and try again." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const body = await req.json().catch(() => null);
  const profile = JSON.stringify(body?.profile ?? {}).slice(0, 4000);
  const history: { role: string; text: string }[] = Array.isArray(body?.history) ? body.history.slice(-8) : [];

  const contents = [
    { role: "user", parts: [{ text: `${PLAN}\nProfile: ${profile}` }] },
    ...history.map((m) => ({ role: m.role === "model" ? "model" : "user", parts: [{ text: String(m.text).slice(0, 8000) }] })),
  ];

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error("Gemini error", res.status, data?.error?.message);
      return NextResponse.json({ error: "The agent is busy. Please try again shortly." }, { status: 502 });
    }
    const text = (data.candidates?.[0]?.content?.parts ?? [])
      .filter((p: { thought?: boolean }) => !p.thought)
      .map((p: { text?: string }) => p.text ?? "")
      .join("")
      .trim();
    if (!text) return NextResponse.json({ error: "No answer came back. Please try again." }, { status: 502 });
    return NextResponse.json({ text });
  } catch {
    return NextResponse.json({ error: "Connection problem. Please try again." }, { status: 502 });
  }
}
