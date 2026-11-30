# Deployment

## Option 1: Vercel (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel choose Add New Project and import the repository. The Next.js preset is detected automatically.
3. Add the environment variables listed below.
4. Deploy, then add your domain under Settings, Domains.

## Option 2: any Node host

Run npm ci, npm run build, then npm start. Node 20 or newer. Put a reverse proxy with HTTPS in front.

## Supabase setup

1. Create a Supabase project. Choose a region close to your users.
2. Open the SQL editor and run supabase/schema.sql. It creates the submissions table with row level security switched on and no public policies, so the browser can never read or write it.
3. Copy the project URL and the service role key from Project Settings, API.
4. Add both to your host as environment variables. Never prefix the service role key with NEXT_PUBLIC and never commit it.
5. Submit a test from each form and confirm a row appears in the table.

## Environment variables

| Name | Required | Notes |
| --- | --- | --- |
| NEXT_PUBLIC_SITE_URL | Yes | Your live address, used for canonical links, sitemap and sharing previews |
| SUPABASE_URL | For forms | Server side only |
| SUPABASE_SERVICE_ROLE_KEY | For forms | Server side only, treat as a password |
| NEXT_PUBLIC_CONTACT_EMAIL | Optional | Shown on the Contact page and in the form fallback message once a real mailbox exists |
| NEXT_PUBLIC_PRIVACY_URL | Optional | Defaults to /privacy |

## After the first deploy

1. Visit /sitemap.xml and /robots.txt.
2. Paste the home address into a sharing debugger for LinkedIn and WhatsApp to check the preview card.
3. Run Lighthouse on mobile for the home page and fix anything below 90.
4. Add platform level rate limiting for /api/submit. The built in limiter is per server instance only.
