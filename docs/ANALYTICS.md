# Website analytics (optional, OFF by default)

**Current state:** no analytics, no cookies, no third-party requests. The code for Google Analytics 4 exists but is inert: it loads only when **a measurement ID is configured at build time AND the visitor clicks Accept**. Do Not Track and Global Privacy Control are treated as Decline.

## Options
| Option | Cookies | Consent banner needed (EU/UK style rules)? | Cost | Notes |
|---|---|---|---|---|
| **Google Analytics 4** (implemented, gated) | Yes | **Yes**, before any measurement | Free | Most familiar to recruiters; data goes to Google |
| GoatCounter | No | Generally no (vendor position; confirm for your situation) | Free for non-commercial | Simple, privacy-friendly |
| Plausible / Umami / Fathom | No | Generally no | Paid or self-host | Good dashboards |
| Cloudflare Web Analytics | No | Generally no | Free | Requires the site behind Cloudflare |
| GitHub traffic insights | n/a | n/a | Free | Repo clones/views only, not the Pages site |

**Recommendation:** for a personal portfolio a cookieless tool (GoatCounter or Plausible) gives the numbers you need without a consent banner. Keep GA4 only if you specifically want Google's reports.

## Privacy and consent (summary, not legal advice)
- GA4 uses cookies and sends data to Google: under GDPR/ePrivacy (EU/UK visitors) and good practice elsewhere (India's DPDP Act, 2023 expects consent for processing personal data) you need **prior consent**, a **privacy notice** (see `/privacy`) and an easy way to decline. This is what `ConsentBanner` does.
- IP anonymisation is enabled in the config (`anonymize_ip`); GA4 does not store IPs anyway.
- Do not add analytics events that include personal data.

## Enable GA4 (requires your approval)
1. Create a GA4 property at <https://analytics.google.com> → Admin → Data streams → Web → `https://prasad966.github.io`. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
2. In GitHub: repository **prasad-portfolio → Settings → Secrets and variables → Actions → Variables → New repository variable**
   - Name: `VITE_GA_MEASUREMENT_ID`  Value: your `G-...` ID (it is public by design, so a *variable*, not a secret).
3. The deploy workflow already passes it to the build (`env: VITE_GA_MEASUREMENT_ID: ${{ vars.VITE_GA_MEASUREMENT_ID }}`). Re-run **Deploy to GitHub Pages**.
4. Visit the site: a consent banner appears; after Accept, check **GA4 → Reports → Realtime**.
5. To turn it off: delete the variable and redeploy. The banner and script disappear.

## Local test (never commit a real ID)
```powershell
$env:VITE_GA_MEASUREMENT_ID='G-TEST123456'; npm run build; npm run preview
```
Verified behaviour: no choice → no requests; Decline → no requests; Accept → `gtag/js` loads and page views are sent on route change.

## Switch to a cookieless provider instead
Remove the `ConsentBanner` usage in `src/layouts/Layout.tsx` (or leave it inert), add the provider's one-line script in `index.html`, and update `/privacy` text accordingly.
