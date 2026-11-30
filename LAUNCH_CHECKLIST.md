# Before launch: missing assets, credentials and decisions

## Assets
1. A founder photograph of Gloria Norvor, portrait, at least 1200 pixels wide.
2. Authentic photography for the Designed for underserved populations section, taken with consent. Show capable professionals, not recipients of charity. Optional photography for the hero.
3. Final logo files if you want the wordmark refined. The current mark is built in code (components/Logo.tsx).

## Credentials and integrations
1. Hosting account (Vercel or similar) and a domain name.
2. Supabase project, with the schema run and both keys added as environment variables.
3. A real contact mailbox, added as NEXT_PUBLIC_CONTACT_EMAIL.
4. Platform level rate limiting or a CAPTCHA if spam appears.
5. Analytics are not installed. Add a privacy friendly option only after the privacy notice covers it.

## Legal and governance
1. Confirm legal registration, name availability and the nonprofit status wording.
2. Replace the draft privacy notice with one approved by a lawyer or data protection adviser, including the data controller and the hosting region.
3. Confirm data protection registration requirements in Ghana and for any other country you serve.
4. Confirm payment infrastructure before adding any donation button. None exists now.

## Facts to validate before sending to funders
1. The LinkedIn Visibility Academy claim: past cohort of over 240 participants across 14 countries. Your document flagged this for validation. It appears on the Our Story page.
2. The founder story wording and the claim of a remote role with a US company.
3. Statistics were checked against the cited pages on 27 November 2026. The ILO page gives 85.8 million young men and 173.3 million young women who were NEET in 2024, which sum to 259.1 million. The Ghana Statistical Service page gives 32.4 percent for ages 15 to 24, as an average of the first three quarters of 2025, as a share of the labour force. The ILO has since published Global Employment Trends for Youth 2026, which reports more than 257 million NEET young people in 2025. Decide whether to keep the 2024 figure from your document or update to the newer release.
4. All impact targets and the 100,000 dollar budget arithmetic: 100,000 divided by 10,000 is 10, and 100,000 divided by 300 is about 333.

## Content gaps
1. The Request the concept note and Request our impact framework buttons lead to enquiry forms, because those documents do not exist yet on the site. Add downloads when ready.
2. Confirm every call to action destination.

## Quality checks still to run on the live site
1. Lighthouse on mobile.
2. A manual screen reader and keyboard pass, and a WCAG 2.2 AA audit by a person.
3. Testing on a low cost Android phone on a slow connection.
