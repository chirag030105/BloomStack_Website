# BloomStack Website

Production website for **BloomStack — Software built to grow.** built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Lucide icons, Zod, and GSAP (`@gsap/react` + ScrollTrigger + SplitText).

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components by default, static generation for marketing pages)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`src/app/globals.css` with centralized Teal Trust palette & accessible contrast tokens)
- **Typography:** Manrope (600, 700, 800) & Inter (400, 500, 600) via `next/font/google`
- **Motion:** GSAP + `@gsap/react` + `ScrollTrigger` + `SplitText` (standard free no-charge GSAP license)
- **Icons:** `lucide-react`
- **Validation:** `zod` (authoritative server-side + client-side validation)
- **Database:** None (mailbox-only enquiry delivery)

## Routes Implemented (24 Page Types + 3 Dynamic Templates)

- `/` — Homepage
- `/about` — About Us
- `/services` — Services Overview
- `/services/website-web-application-development`
- `/services/ui-ux-design`
- `/services/custom-software-development`
- `/services/crm-erp-development`
- `/services/ai-automation-solutions`
- `/services/digital-product-development`
- `/our-work` (+ `/our-work/[project-slug]`)
- `/industries`
- `/technologies`
- `/process`
- `/insights` (+ `/insights/[article-slug]`, `/insights/category/[category-slug]`)
- `/careers`
- `/contact`
- `/get-a-quote`
- `/faq`
- `/privacy-policy`
- `/terms-of-service`
- `/cookie-policy`
- `/accessibility`
- Custom `404` (`src/app/not-found.tsx`)
- `/thank-you` (`noindex`, session-flag gated)
- Server API endpoints: `POST /api/contact` and `POST /api/quote`
- Generated SEO assets: `/robots.txt`, `/sitemap.xml`, `/icon`, `/apple-icon`, `/opengraph-image`

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Zero-Cost Enquiry Email Setup (Google Apps Script + Gmail)

No database, Sheets, Drive, or admin dashboard is used. Both `/contact` and `/get-a-quote` submit to same-origin Next.js API routes (`/api/contact`, `/api/quote`), which proxy securely to a Google Apps Script web app running `MailApp` as the BloomStack Gmail account.

1. Create or choose a dedicated free Gmail inbox for BloomStack (for example, `bloomstack.team@gmail.com` — never invent a public address until confirmed).
2. Open [https://script.google.com](https://script.google.com) signed into that account and create a new project.
3. Paste the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) into `Code.gs`.
4. Open **Project Settings → Script Properties** and add:
   - `SHARED_SECRET`: a long random secret string (e.g. generate 32+ random bytes).
   - `ENQUIRY_TO_EMAIL`: the dedicated BloomStack Gmail inbox address.
5. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me (the BloomStack Gmail account)
   - **Who has access:** Anyone (required for server-to-server POST from Netlify; requests are gated by `SHARED_SECRET`, validation, size limits, and origin checks on the server proxy).
6. Authorize the `MailApp` permission when prompted and copy the deployed `/exec` URL.
7. Add these **server-only** environment variables in Netlify (and `.env.local` for local testing — never prefix secrets with `NEXT_PUBLIC_`):
   - `ENQUIRY_TO_EMAIL`
   - `APPS_SCRIPT_WEB_APP_URL`
   - `APPS_SCRIPT_SHARED_SECRET`
   - `ENQUIRY_TIMEZONE` (default: `Asia/Kolkata`)
8. Test both `/contact` and `/get-a-quote` and confirm:
   - Each email arrives in the inbox with the right subject (`New Contact Enquiry – BloomStack` or `New Project Enquiry – BloomStack`).
   - Clicking Reply addresses the customer's validated email via `Reply-To`.
   - Invalid submissions return HTTP 400 and keep form values intact.
   - Missing credentials return HTTP 503 with an honest error message (no fake success).

> **Quota note:** Consumer `@gmail.com` accounts allow **100 email recipients/day** (rolling 24-hour reset). Paid Google Workspace accounts allow 1,500/day.

## Zero-Cost Hosting on Netlify Free

> **Do not deploy BloomStack's commercial website on Vercel Hobby**, whose terms restrict Hobby plans to personal/non-commercial use.

Netlify's Free plan currently permits commercial use within its **300 credits/month hard limit** (no auto-recharge on Free; sites pause until reset if exceeded). Rough baseline rates: ~15 credits per production deploy, ~20 credits/GB bandwidth, ~10 credits/GB-hour compute, ~2 credits/10k requests.

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Connect it in Netlify (`Build command: npm run build`, `Publish directory: .next`, `NODE_VERSION=22` — already set in `netlify.toml`). Do **not** pin `@netlify/plugin-nextjs`; Netlify auto-detects and keeps the OpenNext adapter updated.
3. Set `NEXT_PUBLIC_SITE_URL` to your exact Netlify subdomain (e.g. `https://bloomstack-site.netlify.app`, no trailing slash).
4. Set `NEXT_PUBLIC_ALLOW_INDEXING=false` on preview/branch deploys if needed.
5. Configure the server-only email environment variables listed above.
6. Monitor monthly credit consumption in Netlify and avoid enabling paid billing or auto-recharge.

## Updating Content Later

- **Company facts, contact details, legal approval flags, founders, testimonials, careers:** edit `src/content/site-config.ts` and check off items in `UNRESOLVED.md`.
- **Services copy & FAQs:** edit `src/content/services.ts`.
- **Confirmed technologies:** populate `confirmedTools` in `src/content/pages.ts`.
- **Portfolio case studies:** add real, authorized, properly labeled entries to `src/content/portfolio.ts` (`published: true`). Routes `/our-work/[project-slug]`, homepage Selected Work, and `sitemap.xml` update automatically.
- **Insights articles:** add real articles to `src/content/insights.ts` (`published: true`). Article routes, category routes, and `sitemap.xml` update automatically.

## Future Migration (Custom Domain + Resend + Paid Hosting)

1. Purchase a custom domain and point DNS to Netlify (or migrate seamlessly to Vercel Pro or another commercial host — no rebuild required).
2. Update `NEXT_PUBLIC_SITE_URL` to the new custom domain.
3. Verify the domain in Resend, generate a sending-only API key, and swap the `sendEnquiryEmail()` implementation in `src/lib/email-adapter.ts` without changing any form component or API route.
