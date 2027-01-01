# Hajduk Lions AAU

Boys U14 and U17 travel basketball in Lynchburg, VA, run by experienced coaches with proven results and a focus on player development. This is a Next.js App Router site ready to connect to Vercel.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Registration lives at [http://localhost:3000/register](http://localhost:3000/register). The unlisted post-roster scholarship page is `/scholarship-apply` and is not linked from the public site.

```bash
npm run lint
npm run build
```

## Edit dates, gym, fee, and contact in seconds

Open [`src/config/site.ts`](src/config/site.ts). That file holds:

- Spring 2027 primary and makeup tryout dates with U14 and U17 session times
- Tryout gym venue, address, and venue-only footnote
- Tryout fee (`$10 per player`) and payment note
- Stripe payment links (`tryoutPaymentUrl` and `tuitionPaymentUrl`). Leave both empty for test/placeholder mode so no live charges are collected.
- Spring 2027 season tuition (`$800`) and the public scholarship note
- Parent handbook PDF at `public/Hajduk-Lions-Parent-Handbook.pdf`
- Practice days, times, and gym confirmation note
- Tentative Tournament Schedule, including the hosted Lynchburg Spring Classic and Big Shots slate (dates and events are tentative and subject to change)
- Lynchburg Spring Classic event details, format and capacity, team entry fee, optional age-based pricing, and spectator gate
- Sponsorship tiers, gear add-ons, the advertising disclosure, and Sponsor a Lion player scholarship tiers
- Parent FAQ answers for tryouts, tuition, commitment, and communication
- Refund Policy at `/refund-policy` and Privacy Policy at `/privacy-policy`
- About Us staff names, roles, card summaries, and full coach bios
- Public contact emails:
  - General / footer / FAQ / main contact: `info@hajduklions.com`
  - Tryouts and registration: `tryouts@hajduklions.com`
  - Sponsorships: `sponsors@hajduklions.com`
  - Lynchburg Spring Classic team entry: `tournaments@hajduklions.com`
  - Coaching and staff: `coach@hajduklions.com`
  - Keep `billing@` and `darko@` off the public marketing pages
- Social handles
- Optional external registration URL

Save, commit, and push. Vercel will rebuild from `main` after you connect the repo.

## Connect to Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new).
2. Import `dsedlar/hajduklions`.
3. Keep the default Next.js settings (`npm run build`).
4. Add environment variables if you want registrations delivered automatically (below).
5. Deploy. Do not buy a domain from this repo; attach one later in the Vercel dashboard if you want.

## Plug in registration delivery

The form posts to `src/app/api/register/route.ts`. The API validates every required field, then:

1. Forwards the registration if a webhook URL is configured.
2. Otherwise returns a verified confirmation so the site still works before email is wired.

### Option A — Vercel environment variable (recommended)

In the Vercel project: **Settings → Environment Variables**

| Name | Value |
| --- | --- |
| `REGISTRATION_WEBHOOK_URL` | Your Formspree, Zapier, Make, or custom HTTPS endpoint |
| `TOURNAMENT_REGISTRATION_WEBHOOK_URL` | Optional separate endpoint for `/lynchburg-spring-classic` team registrations. Falls back to `REGISTRATION_WEBHOOK_URL` if empty. |
| `SCHOLARSHIP_WEBHOOK_URL` | Optional separate endpoint for unlisted `/scholarship-apply` submissions. Falls back to `REGISTRATION_WEBHOOK_URL` if empty. |

Redeploy after saving.

You can also put a fallback URL in `siteConfig.registrationWebhookUrl`, but the environment variable is preferred so the destination stays out of git.

### Option B — Formspree

1. Create a form at [https://formspree.io](https://formspree.io).
2. Copy the form endpoint, for example `https://formspree.io/f/xxxxxxxx`.
3. Set `REGISTRATION_WEBHOOK_URL` to that endpoint in Vercel.
4. Submit a test registration from `/register` and confirm it arrives in Formspree.

The API sends JSON with `Accept: application/json`, which Formspree accepts.

### Option C — Resend

Resend is an email API, not a drop-in form webhook. Two clean paths:

1. Point `REGISTRATION_WEBHOOK_URL` at a small serverless function or Zapier/Make step that receives the JSON and sends mail through Resend.
2. Or extend `src/app/api/register/route.ts` to call the Resend API with `RESEND_API_KEY` after validation.

Until one of those is live, the confirmation screen still appears and families can follow up at the dedicated public inbox for that form (`tryouts@`, `tournaments@`, or `coach@`).

### Option D — any webhook

Any URL that accepts `POST` `application/json` works: Zapier Catch Hook, Make, n8n, or your own API.

## Logos

- `scripts/logo-source-lion.png` — original uploaded lion mark
- `public/hajduk-lions-logo.svg` / `public/hajduk-lions-logo-transparent.png` — crimson `#C8102E` master with a transparent outer field and white face/mane cutouts
- `public/hajduk-lions-logo-navbar.png` — same crimson mark for the dark navbar, hero, and footer
- `public/hajduk-lions-logo-knockout.svg` / `public/hajduk-lions-logo-knockout.png` — all-white knockout for solid crimson `#C8102E` surfaces
- `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png`, `public/og.png` — browser, home-screen, and social images

Regenerate every logo variant from the source mark:

```bash
python3 scripts/generate-logos.py
```

The generator needs Python Pillow, NumPy, OpenCV, Potrace, and ImageMagick. After regenerating the master PNG, stamp the new mark onto the parent handbook without changing handbook copy:

```bash
python3 scripts/update-handbook-logo.py
```

The top-left navbar lion sits directly on the black header. Do not put a white box behind it.

## Brand notes

- Palette: black `#0A0A0A` / `#111111`, crimson `#C8102E`, white `#FFFFFF`
- Public coach name: **Coach Sedlar**
- Legal name: **Hajduk Lions LLC**
