# Legal Compliance & Privacy Restoration Guide (`Golden Group Travels`)

This project has been cleanly separated into two Git branches so the **SEO & canonical domain fixes** can be reviewed and deployed independently while the **legal & cookie compliance system** awaits final administrative confirmation from management.

---

## 1. Branch & Backup Inventory

| Branch / Tag | Purpose | Contents |
| :--- | :--- | :--- |
| **`legal-compliance-pending`** *(branch)*<br>**`legal-compliance-pending-backup`** *(tag)* | Complete, untouched backup of the full legal compliance + SEO implementation | • All 6 legal pages (`Privacy`, `CGU`, `CGV`, `Cancellation & Refund`, `Cookies`, `Mentions légales`) in 4 languages (`fr`, `ar`, `en`, `es`)<br>• Original Booking Conditions & Cancellation source (`docs/legal/booking-conditions-source.txt`)<br>• Verified company fiscal registration info (`M.R GOLDEN GROUPE SARL`, RC `172551/RABAT`, ICE `003384482000067`, IF `54021118`, TP `26306485`)<br>• GDPR / Moroccan Law 09-08 Cookie Consent Banner & Granular Preferences Modal (`src/utils/consent.tsx`, `src/components/CookieConsentBanner.tsx`)<br>• Consent-gated Google Analytics 4 (`G-453M4XZZCQ`), Travelpayouts Drive, Google Maps, Expedia, Aviasales & affiliate widgets (`src/components/ConsentBlockedPlaceholder.tsx`)<br>• Mandatory booking terms acceptance checkboxes & WhatsApp notices (`src/components/LegalFormConsentBlock.tsx`)<br>• Footer legal navigation bar & "Manage Cookies" controls<br>• All SEO, canonical, `vercel.json`, `robots.txt`, and `sitemap.xml` fixes |
| **`seo-release`** *(currently checked out)* | Clean production release containing **only** the live site + SEO & domain fixes | • Identical design, GSAP/Three.js animations, travel programs, pricing, WhatsApp forms, Google Maps planner, and affiliate widgets<br>• `vercel.json` 301 redirects (`www` & production `vercel.app` → `https://goldengrouptravels.com/:path*`) and `X-Robots-Tag: noindex, nofollow, noarchive` for `*.vercel.app` previews<br>• Canonical URLs, Open Graph/Twitter cards, `sitemap.xml` (18 active public routes), `robots.txt`, and enriched `TravelAgency` / `WebSite` Schema.org JSON-LD<br>• Direct pre-legal GA4 & partner widget loading (no banner, no checkboxes, no legal routes) |
| **`main`** | Initial full snapshot matching `legal-compliance-pending` prior to separation | Full backup commit before `seo-release` was branched |

---

## 2. Preserved Legal Compliance Files (Stored on `legal-compliance-pending`)

The following files were removed **only** from the `seo-release` branch and remain safely committed on `legal-compliance-pending` and tagged in `legal-compliance-pending-backup`:

- `docs/legal/booking-conditions-source.txt` — Complete original Arabic, French, and English Booking Conditions and Cancellation Policy document supplied by management.
- `src/data/legalPagesData.ts` — Full 4-language content (`fr`, `ar`, `en`, `es`) for all 6 legal pages, verified company identification, cookie inventory tables, cross-links, and form/banner copy.
- `src/components/LegalDocumentPage.tsx` — Responsive template rendering all 6 legal pages with draft notices, separated contact info, horizontally scrollable cookie tables, and cross-links.
- `src/components/LegalFormConsentBlock.tsx` — Booking & inquiry acceptance checkbox + WhatsApp inquiry notice across all forms.
- `src/components/CookieConsentBanner.tsx` — Non-blocking cookie consent banner & granular preferences modal.
- `src/components/ConsentBlockedPlaceholder.tsx` — Placeholder rendered before consent for Google Maps and external partner widgets.
- `src/utils/consent.tsx` — Consent state persistence (`ggt_cookie_consent_v1`), Consent Mode v2 sync, Travelpayouts Drive injection/removal, and cookie cleanup on revocation.

Additionally, consent & legal integrations inside these shared files are preserved intact on `legal-compliance-pending`:
- `index.html` (no pre-consent GA4/Travelpayouts Drive scripts; Consent Mode handles loading)
- `src/utils/analytics.ts` (Consent Mode v2 defaults, GPC/DNT opt-out support, cookie deletion, legal route titles)
- `src/utils/seo.ts` (legal route SEO metadata resolution)
- `public/sitemap.xml` (includes all 6 legal page URLs)
- `src/App.tsx` (`ConsentProvider`, `AnalyticsConsentSync`, `FooterLegalBar`, `<CookieConsentBanner />`, and the 6 legal `<Route>` entries)
- `src/components/AviasalesFlightWidget.tsx`, `ExpediaFlightWidget.tsx`, `ExpediaSearchWidget.tsx`, `IsolatedWidgetFrame.tsx`, `ThirdPartyScriptWidget.tsx`, `TravelPlannerMapSection.tsx`, `TravelSearchEngine.tsx`, `ProgramBookingSection.tsx`

---

## 3. How to Restore the Legal Implementation Later (Without Losing SEO Fixes)

Once the client approves the legal documentation, use **either** option below depending on whether additional edits were made on `seo-release` in the meantime.

### Option A — Quick Switch (If no new commits were added to `seo-release` after separation)

Because `legal-compliance-pending` already includes **both** the complete legal implementation **and** all current SEO & domain fixes:

```bash
# 1. Verify working directory is clean
git status

# 2. Switch back to the full legal + SEO branch
git checkout legal-compliance-pending

# 3. Verify dependencies, TypeScript, and production build
npm run lint
npm run build
```

### Option B — Safe Merge (If you made extra commits on `seo-release` / `main` first)

If you deployed `seo-release` and later committed more changes on `seo-release` (e.g., extra SEO tweaks, new tours, or content updates), merge `legal-compliance-pending` carefully so you keep **every** newer SEO fix while restoring all legal features:

```bash
# 1. Ensure your latest SEO/production changes are committed on seo-release
git checkout seo-release
git status

# 2. Create an integration branch to test the merge safely
git checkout -b integrate-legal-and-seo

# 3. Merge the full legal backup branch into the integration branch
git merge legal-compliance-pending
```

#### Resolving Expected Merge Conflicts (SEO + Legal)
If `index.html`, `public/sitemap.xml`, `src/utils/seo.ts`, `vercel.json`, or `src/App.tsx` report merge conflicts:
1. **`vercel.json`:** Keep **all** redirects, `*.vercel.app` `X-Robots-Tag: noindex, nofollow, noarchive` headers, and CSP headers from the latest `seo-release`.
2. **`index.html`:**
   - **Keep** all SEO meta tags (`application-name`, `canonical`, `og:*`, `twitter:*`, and `ggt-structured-data` JSON-LD) from `seo-release`.
   - **Remove** the inline GA4 `<script async src="https://www.googletagmanager.com/gtag/js?id=G-453M4XZZCQ">` and Travelpayouts Drive `<script src="https://tpembars.com/NjAzMTc2.js?t=603176">` tags from `index.html` so `src/utils/consent.tsx` and `src/utils/analytics.ts` load them strictly after consent.
3. **`public/sitemap.xml`:** Keep all non-www `https://goldengrouptravels.com/...` URLs from `seo-release` **and** keep the 6 legal page `<url>` blocks from `legal-compliance-pending`.
4. **`src/utils/seo.ts`:** Keep all latest `seo-release` canonical/meta/preview-`noindex`/JSON-LD logic **and** restore the `LEGAL_DOCUMENTS`, `LEGAL_PAGE_ORDER`, `LEGAL_ROUTES` import and loop inside `resolveRouteSeo()`.
5. **`src/App.tsx`, `src/utils/analytics.ts`, widgets & forms:** Accept the `legal-compliance-pending` versions (`ConsentProvider`, `AnalyticsConsentSync`, `FooterLegalBar`, `<CookieConsentBanner />`, legal routes, `LegalFormConsentBlock`, and `ConsentBlockedPlaceholder`) while keeping `<SeoHeadSync />` intact.

#### Final Pre-Deployment Checklist After Restoring Legal Compliance
1. Remove draft notices in `src/data/legalPagesData.ts` (`draftNotice` / `lastDraftNote`) **only when management confirms final approval** of the texts and legal entity (`M.R GOLDEN GROUPE SARL`).
2. Run validation:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
3. Verify in browser DevTools (Incognito) that:
   - Before accepting cookies, zero `_ga` cookies or third-party scripts load.
   - All 6 legal routes render cleanly in `fr`, `ar`, `en`, and `es`.
   - Booking forms require the acceptance checkbox before generating the WhatsApp summary.
   - Canonical tags and `sitemap.xml` exclusively use `https://goldengrouptravels.com/`.

---

## 4. Verifying Recoverability via Git

To inspect or recover any legal file from `legal-compliance-pending` at any time without switching branches:

```bash
# List all legal-only files preserved on the backup branch
git ls-tree -r --name-only legal-compliance-pending | grep -E "legal|Legal|consent|Consent|Cookie"

# Compare differences between seo-release and legal-compliance-pending
git diff --stat seo-release..legal-compliance-pending

# Test-build the backup branch in a detached worktree or after checkout
git checkout legal-compliance-pending && npx tsc --noEmit && npm run build
```
