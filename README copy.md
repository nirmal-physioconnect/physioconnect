# PhysioConnect — Next.js website

A component-based Next.js App Router conversion of the supplied single-page HTML website.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS v4 PostCSS integration (custom design tokens and responsive component CSS in `app/globals.css`)
- `next-themes` for system/light/dark theme persistence
- Lucide icons
- Zod validation for the server-side waitlist endpoint

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Add your existing category images

Copy your six existing PNG files into `public/assets/` using these exact names:

- `ortho-joint.png`
- `post-surgery.png`
- `neuro-physio.png`
- `sports-injury.png`
- `geriatric-care.png`
- `womens-ergonomics.png`

The components reference them using root-relative paths such as `/assets/ortho-joint.png`. Keep your Open Graph image at `public/images/og-cover.jpg` and add your favicon at `public/favicon.ico` if you have them.

## Waitlist integration — important

The original HTML deliberately had an empty `FORM_ENDPOINT` and displayed an error rather than pretending a registration succeeded. This conversion preserves that safe behaviour.

Configure `WAITLIST_WEBHOOK_URL` in `.env.local` and in your hosting provider's environment settings. It must be an HTTPS endpoint that accepts the JSON payload and returns a 2xx status only after it has durably stored the registration. The Next.js API route validates all submitted fields server-side and returns an error if the backend is not configured or does not accept the request. Do not expose a service-role key or private backend secret in browser code.

Before production, connect this route to your actual database (for example, a Supabase server-side insert with a narrowly scoped policy/RPC) or a trusted webhook. Add rate limiting at the hosting/WAF or API layer and configure monitoring for failed submissions.

## Cookies and privacy

The cookie preference interface supports necessary, analytics and marketing choices, stores the selection in local storage, and includes a persistent settings button. No analytics/marketing scripts are included by default. If you add any, gate their loading on the corresponding saved consent. The included `/privacy` page is a starter placeholder, not legal advice; replace it with a reviewed policy and real contact details before launch.

## Production checks

```bash
npm run build
npm run start
```

Also test mobile navigation, dark/light/system themes, all six image paths, keyboard navigation, reduced-motion preferences, cookie consent on a clean browser profile, and successful/failed waitlist submissions against the real backend.
