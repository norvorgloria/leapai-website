import { NextResponse } from "next/server";
import { FORMS, validate, type FormKind, type Values } from "@/lib/forms";

export const runtime = "nodejs";

// Best effort rate limit. In serverless deployments each instance has its own memory,
// so add a platform level limit (for example Vercel WAF or Cloudflare) before launch.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 6;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

export async function POST(req: Request) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const raw = await req.text();
  if (raw.length > 20000) return NextResponse.json({ error: "too_large" }, { status: 413 });

  let body: { kind?: string; values?: Values; consent?: boolean; website?: string };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const kind = body.kind as FormKind;
  if (!kind || !(kind in FORMS)) return NextResponse.json({ error: "bad_kind" }, { status: 400 });
  if (body.website) return NextResponse.json({ error: "rejected" }, { status: 400 }); // honeypot

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited", message: "Too many attempts. Please wait a few minutes and try again." }, { status: 429 });

  const values = body.values ?? {};
  const errors = validate(kind, values, body.consent === true);
  if (Object.values(errors).some(Boolean)) return NextResponse.json({ error: "invalid", errors }, { status: 422 });

  // Honest limitation: without a configured backend nothing is saved, so we never report success.
  if (!url || !key) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  // Keep only known fields.
  const payload: Record<string, string | boolean> = {};
  for (const f of FORMS[kind].fields) {
    const v = values[f.name];
    if (f.type === "checkbox") payload[f.name] = v === true;
    else if (typeof v === "string" && v.trim()) payload[f.name] = v.trim();
  }

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/submissions`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ kind, payload, privacy_consent: true, consented_at: new Date().toISOString() }),
    });
    if (res.status === 201) return NextResponse.json({ ok: true });
    console.error("Supabase insert failed", res.status);
    return NextResponse.json({ error: "storage_failed", message: "We could not save your details. Please try again shortly." }, { status: 502 });
  } catch (err) {
    console.error("Supabase request error", err);
    return NextResponse.json({ error: "storage_unreachable", message: "We could not reach our storage service. Please try again shortly." }, { status: 502 });
  }
}
