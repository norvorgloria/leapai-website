import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "yellow" | "blue" | "outline" | "outline-light" | "text";
const styles: Record<Variant, string> = {
  yellow: "bg-yellow text-navy hover:bg-[#ffe27a] shadow-[0_1px_0_rgba(8,27,64,.25)]",
  blue: "bg-blue text-white hover:bg-blue-700",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "border-2 border-white/60 text-white hover:bg-white hover:text-navy",
  text: "text-blue hover:text-blue-700 underline underline-offset-4 decoration-2 px-0",
};

export function Button({
  href,
  children,
  variant = "yellow",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Link>
  );
}
