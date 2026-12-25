# BloomStack — Unresolved Facts & Launch Checklist (Private)

> **Do not serve this file publicly or add it to the sitemap.**  
> All unresolved values are centralized in `src/content/site-config.ts` and kept hidden from public pages until the founders confirm them.

## 1. Launch Blockers

- [ ] **Legal review & approval of legal pages:** Have a qualified lawyer review Privacy Policy, Terms of Service, Cookie Policy, and Accessibility Statement for BloomStack's actual jurisdiction and practices. Flip `SITE_CONFIG.legalApproved.*` to `true` only once approved (currently excluded from `sitemap.xml` and marked `noindex`).
- [ ] **Dedicated BloomStack Gmail inbox + Apps Script setup:** Create the free Gmail inbox, deploy `google-apps-script/Code.gs`, configure `ENQUIRY_TO_EMAIL`, `APPS_SCRIPT_WEB_APP_URL`, and `APPS_SCRIPT_SHARED_SECRET` on Netlify, and test both `/contact` and `/get-a-quote` end to end.
- [ ] **Production site URL:** Set `NEXT_PUBLIC_SITE_URL` on Netlify to the exact live free subdomain (e.g. `https://<site-name>.netlify.app`) with no trailing slash before final launch so canonicals, Open Graph tags, `robots.txt`, and `sitemap.xml` match production.
- [ ] **Brand wordmark approval:** Confirm or replace the proposed geometric BloomStack SVG mark in `src/components/BrandMark.tsx`.

## 2. Company & Contact Facts

- [ ] Registered legal company name (`SITE_CONFIG.legalCompanyName`) — currently displays `© {year} BloomStack. All rights reserved.`
- [ ] Registered business address (`SITE_CONFIG.registeredAddress`)
- [ ] Governing jurisdiction & dispute venue (`SITE_CONFIG.governingJurisdiction`, `SITE_CONFIG.disputeVenue`)
- [ ] Minimum age for Privacy Policy children clause (`SITE_CONFIG.childrenMinimumAge`)
- [ ] Public contact email (`SITE_CONFIG.contactEmail`)
- [ ] Privacy contact email (`SITE_CONFIG.privacyEmail`)
- [ ] Careers application email/process (`SITE_CONFIG.careersApplicationEmail`)
- [ ] Public phone number, location statement, and working hours with timezone (`phone`, `location`, `businessHours`)
- [ ] Official social profile URLs (`SITE_CONFIG.socialProfiles`)
- [ ] Target markets statement (`SITE_CONFIG.targetMarketsStatement`)

## 3. Founders, Story & Portfolio

- [ ] Founding year & founder story (`SITE_CONFIG.foundingYear`)
- [ ] Confirm BloomStack naming rationale (`SITE_CONFIG.namingRationaleConfirmed`)
- [ ] Founders' names, roles, 60–80 word bios, and portraits (`SITE_CONFIG.founders`)
- [ ] Real portfolio projects labeled `Client Project`, `Internal Product`, or `Demonstration Project` with verified outcomes only (`src/content/portfolio.ts`) — currently hidden on `/` and honest empty state shown on `/our-work`
- [ ] Genuine testimonials with written permission (`SITE_CONFIG.testimonials`) — currently hidden on `/`

## 4. Services, Stack & Process Confirmations

- [ ] Confirm exact technologies/frameworks/design tools genuinely used (`src/content/pages.ts` → `TECHNOLOGY_CATEGORIES[].confirmedTools`) — currently showing neutral architectural layers & selection criteria only
- [ ] Confirm response-time commitment (`SITE_CONFIG.responseTimeCommitment`)
- [ ] Confirm budget currency & ranges for Get a Quote (`SITE_CONFIG.budgetRanges`) — currently optional free-text field
- [ ] Confirm form estimated completion time (`SITE_CONFIG.formEstimatedMinutes`) — currently omitted
- [ ] Confirm engagement models (fixed-price / phased / time-based)
- [ ] Confirm code ownership, IP handover, NDA practice, post-launch support/maintenance & hosting terms
- [ ] Confirm whether native mobile app development is offered (FAQ omitted until confirmed)
- [ ] Confirm whether marketing / user acquisition is outside scope (FAQ omitted until confirmed)
- [ ] Confirm communication cadence & tools and that process/culture statements reflect real practice
- [ ] Confirm any industry delivery experience claims before adding them to `/industries`

## 5. Insights & Careers

- [ ] Real published articles (`src/content/insights.ts`) — the 12-article plan in `docs/bloomstack-website-content.md` is intentionally NOT published as live articles
- [ ] Open roles (`SITE_CONFIG.openRoles`) — currently hidden with honest empty state on `/careers`

## 6. Post-Launch Accessibility & Performance

- [ ] Run real-browser Lighthouse / PageSpeed Insights audit on the live Netlify URL (lab data + real mobile device check)
- [ ] Run full manual keyboard & screen-reader accessibility audit before claiming any WCAG conformance level (`SITE_CONFIG.accessibilityTargetLevel`)
