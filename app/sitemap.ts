import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const paths = ["", "/technology", "/impact", "/story", "/partnerships", "/support", "/early-access", "/contact", "/privacy"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
