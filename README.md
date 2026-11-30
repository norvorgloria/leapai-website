# LeapAI website

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Only three runtime dependencies: next, react and react-dom. Fonts (Space Grotesk and Inter) are self hosted through Fontsource, so no request goes to Google at runtime.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

Home, Our Technology, Our Impact, Our Story, Partnerships, Support Our Mission, Early Access, Contact, plus a draft Privacy notice. Sitemap and robots are generated, and every page has its own title, description and Open Graph data. A default Open Graph image is generated in app/opengraph-image.tsx.

## Structure

| Path | Purpose |
| --- | --- |
| app/globals.css | Design tokens: brand colours, fonts, animations, reduced motion rules |
| lib/site.ts | Site wide constants: navigation, targets, funding stages, sources, founder photo switch |
| lib/forms.ts | Form definitions and validation, shared by the browser and the server |
| components/ui | Button, Section, Reveal, CountUp, PhotoPlaceholder |
| components/sections | Every homepage section, reused on inner pages |
| components/forms/EnquiryForm.tsx | The one form component behind all four forms |
| app/api/submit/route.ts | Server validation, spam trap, rate limit, Supabase insert |
| supabase/schema.sql | Table and row level security for submissions |

## How the forms behave

The four forms (early access, partnership, funding, contact) validate in the browser and again on the server. The success message appears only after the server has received a 201 from Supabase. If SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing, the API answers 503 and the form tells the visitor plainly that nothing was sent or saved. Every form has a privacy consent checkbox that must be ticked.

## Replacing placeholders

1. Founder photograph: add the image to public/images, then set FOUNDER_PHOTO in lib/site.ts, for example "/images/founder.jpg".
2. Other photography: the PhotoPlaceholder component accepts a src prop. Use it in components/sections/Underserved.tsx.
3. Privacy notice: replace the draft in app/privacy/page.tsx or set NEXT_PUBLIC_PRIVACY_URL to the approved notice.

## Content rules built into the site

Impact figures are labelled as proposed 2027 targets. The product demo is labelled as a concept with sample data. There are no testimonials, partner logos or invented stories. There is no donate button, because payment arrangements are not confirmed.
