# Auditspherre website

Corporate website for **Auditspherre**, a Mumbai system audit firm empanelled with NSE, BSE, NCDEX, MSE and MCX.

- **Live:** https://www.auditspherre.com (the address without www redirects here)
- **Stack:** Next.js 15 (App Router), React 19, TypeScript, plain CSS
- **Hosting:** Vercel, deployed automatically from `main`
- **Contact form email:** Resend

## Pages

| Route         | File                      |
| ------------- | ------------------------- |
| `/`           | `app/page.tsx`            |
| `/about`      | `app/about/page.tsx`      |
| `/services`   | `app/services/page.tsx`   |
| `/leadership` | `app/leadership/page.tsx` |
| `/approach`   | `app/approach/page.tsx`   |
| `/contact`    | `app/contact/page.tsx`    |

## Project layout

```
app/                  Pages, layout, global CSS, SEO routes and images
  api/contact/        Contact form endpoint (sends email through Resend)
  contact/            Contact page and the form component
  globals.css         All styles (colours and fonts are CSS variables at the top)
  sitemap.ts, robots.ts, manifest.ts
  icon.svg, apple-icon.png, opengraph-image.png, twitter-image.png
components/           Nav, Footer, Logo, CtaBand, JsonLd, GoogleAnalytics
lib/
  content.ts          All site copy and data: contact details, exchanges, services, steps, partners
  site.ts             Site URL, name, nav links, sitemap routes, pageMeta() helper
  schema.ts           Structured data (JSON-LD) for Google
public/
  llms.txt            Plain-text summary of the site for AI assistants
  icon-512.png
```

### Editing content

Most text changes belong in `lib/content.ts`. Change it once and every page that uses it updates.

If you change contact details, services or partners, also update `public/llms.txt`, which is written by hand.

## Run locally

Needs Node.js 18.18 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Check a production build before pushing:

```bash
npm run build
```

## Environment variables

Set these in Vercel under Project → Settings → Environment Variables, and in `.env.local` for local work. Redeploy after changing them.

| Variable                   | Type in Vercel | Purpose |
| -------------------------- | -------------- | ------- |
| `NEXT_PUBLIC_SITE_URL`     | Config         | `https://www.auditspherre.com`. Used for canonical URLs, the sitemap and share links |
| `RESEND_API_KEY`           | Secret         | Resend API key with sending access |
| `CONTACT_TO`               | Config         | Inbox that receives enquiries (`contact@auditspherre.com`) |
| `CONTACT_FROM`             | Config         | Sender on the verified domain, e.g. `Auditspherre <noreply@auditspherre.com>` |
| `NEXT_PUBLIC_GA_ID`        | Config         | Optional. Google Analytics 4 measurement ID (`G-...`). Analytics only loads when set |
| `GOOGLE_SITE_VERIFICATION` | Config         | Optional. Search Console HTML tag code, if not verifying through DNS |
| `BING_SITE_VERIFICATION`   | Config         | Optional. Bing Webmaster Tools code |

Never commit real keys. `.env.local` is ignored by Git.

## Contact form

The form posts to `/api/contact`, which sends the enquiry through Resend with the visitor's email as the reply-to address. If sending fails, or `RESEND_API_KEY` is missing, the form opens the visitor's own email app with the enquiry filled in.

Resend sends from `auditspherre.com`, which is verified with DNS records on the `send` subdomain and `resend._domainkey` in GoDaddy.

## Deployment

Every push to `main` deploys to production on Vercel. Other branches get preview deployments.

DNS is managed in GoDaddy:

| Record              | Points to |
| ------------------- | --------- |
| `A @`               | Vercel (`216.198.79.1`) |
| `CNAME www`         | Vercel (`...vercel-dns-017.com`) |
| MX, SPF, DKIM       | GoDaddy email. Do not change |
| `send`, `resend._domainkey` | Resend. Do not change |

## SEO

- Each page sets its own title, description, canonical URL and share image through `pageMeta()` in `lib/site.ts`
- Structured data for Google: organisation, website, breadcrumbs, services, people and methodology
- `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest` are generated from `app/`
- Share image: `app/opengraph-image.png` (1200 × 630)

When adding a page, add it to `ROUTES` in `lib/site.ts` so it appears in the sitemap, and to `NAV_LINKS` if it belongs in the menu.

## Branches

- `main`: the live site
- `old-main`: the previous site (Pages Router build with the v1, v2 and v3 design previews), kept for reference
