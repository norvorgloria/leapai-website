import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "LeapAI | Intelligence for human advancement", template: "%s | LeapAI" },
  description: SITE.description,
  applicationName: "LeapAI",
  openGraph: {
    type: "website",
    siteName: "LeapAI",
    locale: "en_GB",
    title: "LeapAI | Intelligence for human advancement",
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: "LeapAI | Intelligence for human advancement", description: SITE.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#081B40", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen antialiased">
        <a href="#main" className="skip-link rounded bg-yellow px-4 py-2 font-semibold text-navy">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
