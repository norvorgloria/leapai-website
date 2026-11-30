"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${open ? "bg-white" : scrolled ? "bg-white/95 shadow-[0_1px_0_#d9e2f5] backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="LeapAI home" className="rounded">
          <Logo tone={solid ? "light" : "dark"} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[0.95rem] font-medium transition-colors ${solid ? "text-ink hover:text-blue" : "text-white/90 hover:text-white"} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-yellow after:transition-transform hover:after:scale-x-100 ${active ? "after:scale-x-100" : ""}`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link href="/early-access" className={`text-[0.95rem] font-medium ${solid ? "text-blue" : "text-yellow"} hover:underline underline-offset-4`}>
            Early access
          </Link>
          <Link href="/support" className="inline-flex min-h-11 items-center rounded-full bg-yellow px-5 text-[0.95rem] font-semibold text-navy transition-colors hover:bg-[#ffe27a]">
            Fund the first leap
          </Link>
        </nav>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${solid ? "text-navy" : "text-white"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l14 14M20 6L6 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <path d="M4 8h18M4 13h18M4 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white px-5 pb-10 pt-6 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line">
              {[...NAV, { href: "/early-access", label: "Early access" }, { href: "/contact", label: "Contact" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={pathname === n.href ? "page" : undefined} className="flex min-h-14 items-center justify-between font-display text-2xl font-semibold text-navy">
                    {n.label}
                    <span aria-hidden="true" className="text-blue">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/support" className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-yellow text-base font-semibold text-navy">
              Fund the first leap
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
