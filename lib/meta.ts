import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | LeapAI`, description, url: path, type: "website", siteName: "LeapAI", locale: "en_GB" },
    twitter: { card: "summary_large_image", title: `${title} | LeapAI`, description },
  };
}
