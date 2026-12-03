# Auditspherre — Corporate Website

Next.js 15 (App Router, TypeScript) site for Auditspherre. Static pages with a serverless contact endpoint, ready for Vercel.

## Pages

| Route         | File                         |
| ------------- | ---------------------------- |
| `/`           | `app/page.tsx`               |
| `/about`      | `app/about/page.tsx`         |
| `/services`   | `app/services/page.tsx`      |
| `/leadership` | `app/leadership/page.tsx`    |
| `/approach`   | `app/approach/page.tsx`      |
| `/contact`    | `app/contact/page.tsx`       |

Shared UI lives in `components/` (Nav, Footer, Logo, CtaBand). All copy and data (services, steps, partners, contact details) is in `lib/content.ts` — edit there to update every page.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo. Framework is auto-detected as Next.js.
3. Add environment variables (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` — e.g. `https://www.auditspherre.com`
   - `RESEND_API_KEY` — from https://resend.com (optional; without it the form opens the visitor's email app)
   - `CONTACT_TO` — inbox that receives enquiries
   - `CONTACT_FROM` — sender on a domain verified in Resend
4. Add your custom domain under Project → Settings → Domains.

## SEO

- Per-page `metadata` (title, description, keywords, canonical, Open Graph, Twitter)
- JSON-LD: Organization/ProfessionalService (layout), BreadcrumbList, Service, Person, HowTo
- `app/sitemap.ts` → `/sitemap.xml`, `app/robots.ts` → `/robots.txt`, `app/manifest.ts` → `/manifest.webmanifest`
- `public/llms.txt` — plain-text summary for AI assistants
- Icons: `app/icon.svg`, `app/apple-icon.png`; social image: `app/opengraph-image.png`

After launch, submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
