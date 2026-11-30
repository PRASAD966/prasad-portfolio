# Maintenance

## Run locally
`npm install` then `npm run dev` → http://localhost:5181/prasad-portfolio/ (port is strict; 5180 was occupied on the dev machine).

## Update content
| Change | File |
|---|---|
| Name, headline, links, email (when approved) | `src/data/profile.ts` |
| Experience / education / ATS summary | `src/data/profile.ts` |
| Add or edit a skill | `src/data/skills.ts` (one row: name, category, logo key, projects). New logos: add the simple-icons export to `scripts/gen-logos.mjs`, run `node scripts/gen-logos.mjs` |
| Add a project | add a `CaseStudy` to `src/data/projects.ts` and a view in `CaseStudyPage.tsx`; add its `ProjectId` in `src/types` |
| Architecture views | `src/data/architectures.ts` (nodes x/y + edges) |
| Update résumé | edit `profile.ts` / `skills.ts` / `projects.ts`; the ATS text on Experience renders from the same data |
| Approved screenshots | put in `public/assets/`, reference from the case study; add alt text |

## Publish résumé-reported metrics (needs approval)
Figures are kept out of the repo. `src/data/metrics.private.ts` is git-ignored and used only for owner previews (`npm run dev`, or build with `VITE_SHOW_METRICS=1` and scan with `ALLOW_METRICS_IN_DIST=1`). Public builds contain no figures and show "Pending approval".

After approval, in one deliberate commit: add the values back to the achievements in `src/data/projects.ts` (update the type and the `Metric` call), remove the approved patterns from the `gated` list in `scripts/leak-scan.mjs`, and set `VITE_SHOW_METRICS: '1'` in `.github/workflows/deploy.yml`.

## GitHub analytics
Produced by `PRASAD966/PRASAD966` (`analytics.yml`, every ~6h). The portfolio copies the JSON at build time (`scripts/fetch-analytics.mjs`, falls back to the committed copy). To refresh locally: run `python scripts/update_analytics.py` in the profile repo with `GITHUB_TOKEN=$(gh auth token)`, then copy `data/github.json` to `public/analytics/github.json`.

API failures: the script keeps the last good values and records messages in `errors`; the site shows "unavailable" states. Rate limit → wait and re-run the workflow (`workflow_dispatch`).

## Deploy (after approval)
1. Repo Settings → Pages → Source: GitHub Actions.
2. `git push origin main`.
3. Actions → "Deploy to GitHub Pages" → Run workflow. (Optionally uncomment `push`/`schedule` triggers.)
Rollback: re-run the deploy workflow on a previous good commit (`git revert` then push, or dispatch from an earlier ref).

## Troubleshooting
- Blank page on Pages: check `base` in `vite.config.ts` matches the repo name.
- Direct URL 404: ensure `dist/404.html` exists (postbuild).
- Build OOM: `NODE_OPTIONS=--max-old-space-size=4096`.
- Leak scan fails: remove the flagged private data; never whitelist it.
