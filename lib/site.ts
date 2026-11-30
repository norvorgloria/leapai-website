export const SITE = {
  name: "LeapAI",
  tagline: "Intelligence for human advancement.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.org",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "admin@glorianorvor.com",
  founderLinkedIn: "https://www.linkedin.com/in/gloria-norvor/",
  privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL ?? "/privacy",
  description:
    "LeapAI is an emerging nonprofit technology initiative building AI powered employment infrastructure so underserved young people and women can access meaningful work. Starting in Ghana. Built for a world beyond borders.",
};

export const FOUNDER_PHOTO: string | null = "/images/founder.jpg";

export const NAV = [
  { href: "/technology", label: "Our Technology" },
  { href: "/impact", label: "Our Impact" },
  { href: "/story", label: "Our Story" },
  { href: "/partnerships", label: "Partnerships" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/technology", label: "Our Technology" },
  { href: "/impact", label: "Our Impact" },
  { href: "/story", label: "Our Story" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/support", label: "Support Our Mission" },
  { href: "/early-access", label: "Early Access" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOURCES = {
  ilo: {
    label: "ILO, World Employment and Social Outlook: Trends 2025",
    href: "https://www.ilo.org/resource/news/economic-recovery-losing-steam-new-ilo-report-says",
  },
  gss: {
    label: "Ghana Statistical Service, Ghana in Numbers",
    href: "https://ghin.statsghana.gov.gh/business-and-economy",
  },
};

export const TARGETS = {
  assisted: 10000,
  women: 6000,
  paid: 300,
  sustained: 200,
  earnings: 300000,
  costPerPerson: 10,
  costPerOutcome: 333,
};

export const FUNDING_STAGES = [
  { amount: 5000, name: "Validate", text: "Validate the problem and prototype with beneficiaries and employers." },
  { amount: 20000, name: "Build", text: "Build and test the first AI employment agent." },
  { amount: 25000, name: "Expand", text: "Expand delivery and build institutional partnerships." },
  { amount: 50000, name: "Scale and evaluate", text: "Scale access and evaluate employment and income outcomes." },
] as const;
