"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { FORMS, validate, type Errors, type FormKind, type Values } from "@/lib/forms";
import { SITE } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "not_configured" | "emailed" | "error";

const inputCls =
  "mt-1.5 w-full rounded-sm border-2 border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none aria-[invalid=true]:border-[#b42318]";

export function EnquiryForm({ kind, successNote, tone = "light" }: { kind: FormKind; successNote?: string; tone?: "light" | "dark" }) {
  const cfg = FORMS[kind];
  const [values, setValues] = useState<Values>({});
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const honey = useRef<HTMLInputElement>(null);

  const set = (name: string, v: string | boolean) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  function openEmail() {
    const lines = cfg.fields.map((f) => `${f.label}: ${values[f.name] ?? ""}`);
    const subject = `${cfg.title} from the LeapAI website`;
    const body = `${lines.join("\n")}\n\nI agree to LeapAI contacting me about this.`;
    window.location.href = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("emailed");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs = validate(kind, values, consent);
    const has = Object.values(errs).some(Boolean);
    setErrors(errs);
    if (has) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // The static site has no server, so the message is handed to the visitor's email app, addressed to us.
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true") {
      openEmail();
      return;
    }
    setStatus("submitting");
    setServerMsg("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, values, consent, website: honey.current?.value ?? "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok === true) {
        setStatus("success");
      } else if (res.status === 503 && data.error === "not_configured") {
        openEmail();
      } else if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
      } else {
        setServerMsg(data.message ?? "");
        setStatus("error");
      }
    } catch {
      setServerMsg("We could not reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-sm border-2 border-blue bg-soft p-8">
        <p className="font-display text-2xl font-bold text-navy">Thank you. Your details have been saved.</p>
        <p className="mt-3 text-muted">{successNote ?? "We will be in touch using the details you gave us."}</p>
      </div>
    );
  }

  const errList = Object.entries(errors).filter(([, v]) => v);
  const fieldLabel = (name: string) => cfg.fields.find((f) => f.name === name)?.label ?? "Privacy consent";

  return (
    <form onSubmit={onSubmit} noValidate aria-label={cfg.title} className={tone === "dark" ? "on-dark" : ""}>
      {errList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-6 rounded-sm border-2 border-[#b42318] bg-[#fef3f2] p-4 text-[#7a1a12]">
          <p className="font-semibold">Please fix {errList.length === 1 ? "one thing" : `${errList.length} things`} before sending:</p>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {errList.map(([k, m]) => (
              <li key={k}><a href={`#${kind}-${k}`} className="underline">{fieldLabel(k)}</a>: {m}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5">
        {cfg.fields.map((f) => {
          const id = `${kind}-${f.name}`;
          const err = errors[f.name];
          const common = { id, name: f.name, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : f.hint ? `${id}-hint` : undefined } as const;
          if (f.type === "checkbox") {
            return (
              <label key={f.name} className="flex items-start gap-3 text-sm text-ink">
                <input type="checkbox" id={id} name={f.name} checked={Boolean(values[f.name])} onChange={(e) => set(f.name, e.target.checked)} className="mt-1 h-5 w-5 accent-blue" />
                <span>{f.label}</span>
              </label>
            );
          }
          return (
            <div key={f.name}>
              <label htmlFor={id} className="block text-sm font-semibold text-navy">
                {f.label} {f.required ? <span className="text-[#b42318]" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
                {f.required && <span className="sr-only"> (required)</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={5} maxLength={f.max} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} className={inputCls} />
              ) : f.type === "select" ? (
                <select {...common} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} className={inputCls}>
                  <option value="">Choose an option</option>
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input {...common} type={f.type} autoComplete={f.autoComplete} maxLength={f.max} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} className={inputCls} />
              )}
              {f.hint && !err && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{f.hint}</p>}
              {err && <p id={`${id}-err`} className="mt-1 text-sm font-medium text-[#b42318]">{err}</p>}
            </div>
          );
        })}

        {/* Honeypot: hidden from people and assistive technology. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website<input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              id={`${kind}-consent`}
              checked={consent}
              onChange={(e) => { setConsent(e.target.checked); if (errors.consent) setErrors((x) => ({ ...x, consent: "" })); }}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${kind}-consent-err` : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-blue"
            />
            <span>
              I have read the <Link href={SITE.privacyUrl} className="font-semibold text-blue underline underline-offset-2" target="_blank">privacy notice</Link> and agree to LeapAI using my details to respond to this request. <span className="text-[#b42318]" aria-hidden="true">*</span><span className="sr-only">(required)</span>
            </span>
          </label>
          {errors.consent && <p id={`${kind}-consent-err`} className="mt-1 text-sm font-medium text-[#b42318]">{errors.consent}</p>}
        </div>
      </div>

      {status === "emailed" && (
        <div role="status" className="mt-6 rounded-sm border-2 border-blue bg-soft p-4 text-navy">
          <p className="font-semibold">Your email app should open with your message ready. Press send to complete it.</p>
          <p className="mt-1 text-sm">
            If nothing opened, email us at <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
          </p>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mt-6 rounded-sm border-2 border-[#b42318] bg-[#fef3f2] p-4 text-[#7a1a12]">
          <p className="font-semibold">Something went wrong and your details were not saved.</p>
          <p className="mt-1 text-sm">{serverMsg || "Please try again in a moment."}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-yellow px-8 py-3 font-semibold text-navy transition-colors hover:bg-[#ffe27a] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy border-t-transparent" aria-hidden="true" />}
        {status === "submitting" ? "Sending" : cfg.submit}
      </button>
      <p className="mt-3 text-xs text-muted" aria-live="polite">{status === "submitting" ? "Sending your details, please wait." : ""}</p>
    </form>
  );
}
