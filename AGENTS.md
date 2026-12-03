# AGENTS.md

Guidance for AI coding agents working on this repository. Read `README.md` for the project overview.

## Project

Marketing website for Auditspherre, a system audit firm in Mumbai. Next.js 15 App Router, React 19, TypeScript, plain CSS. Hosted on Vercel; every push to `main` deploys to the live site at https://www.auditspherre.com.

## Commands

```bash
npm install       # install dependencies
npm run dev       # local dev server on http://localhost:3000
npm run build     # production build; also type-checks. Must pass before committing
```

There are no tests or linters beyond the type check in `npm run build`.

## Where things live

- `lib/content.ts`: all copy and data (contact details, exchanges, services, steps, partners). Change content here, not in page files.
- `lib/site.ts`: `SITE_URL`, `NAV_LINKS`, `ROUTES` (sitemap) and `pageMeta()` for per-page metadata.
- `lib/schema.ts`: JSON-LD structured data.
- `app/*/page.tsx`: one file per page. Each exports `metadata` built with `pageMeta()`.
- `app/globals.css`: all styles. Design tokens (colours, fonts) are CSS variables at the top. No Tailwind or CSS modules.
- `app/api/contact/route.ts`: contact form endpoint, sends through the Resend REST API with `fetch` (no SDK).
- `components/`: shared UI (Nav, Footer, Logo, CtaBand, JsonLd, GoogleAnalytics).
- `public/llms.txt`: hand-written site summary for AI assistants.

## Rules

### Writing style
- **Do not use em dashes (—) or en dashes (–)** anywhere in site copy, metadata, alt text, emails or docs. Use a comma, colon, full stop or a plain hyphen instead. The owner wants the site not to read as AI-written.
- Use British/Indian English spelling (organisation, specialising, centre).
- Keep the tone professional and plain. Avoid marketing filler.

### Content and SEO
- Canonical domain is `https://www.auditspherre.com`. Never hardcode the address without www.
- Every new page needs: `metadata` via `pageMeta()`, an entry in `ROUTES` in `lib/site.ts`, a breadcrumb via `breadcrumbSchema()`, and exactly one `<h1>`.
- Keep meta descriptions under about 160 characters.
- When contact details, services or partners change, update `lib/content.ts` **and** `public/llms.txt`.
- The public email is `contact@auditspherre.com`. Do not add a phone number to the site unless asked.

### Layout
- Check changes at mobile width (375px) as well as desktop. Layout stacks into one column below 920px.
- `.sticky` is desktop-only on purpose. On mobile it caused the heading to overlap the list below it.

### Secrets and config
- Never commit API keys or `.env.local`. Configuration comes from environment variables listed in `.env.example` and `README.md`.
- If you add an environment variable, add it to `.env.example` and the table in `README.md`.
- `NEXT_PUBLIC_*` variables are exposed to the browser. Never put secrets in them.

### Git
- `main` is production. Run `npm run build` before committing.
- `old-main` holds the previous site for reference. Do not delete or merge it.
- Do not change DNS-related docs or values without being asked. Email (GoDaddy) and Resend records must stay as they are.
