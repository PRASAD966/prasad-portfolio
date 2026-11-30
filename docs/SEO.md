# SEO and discoverability

## How indexing works for this site
The app is a client-routed React single-page app on GitHub Pages. Unknown paths on GitHub Pages return HTTP 404, so the build **prerenders one real `index.html` per route** (`scripts/postbuild.mjs`). Each page therefore answers HTTP 200 with its own `<title>`, description, canonical URL and Open Graph tags, and the app then renders the content in the browser, which Google can execute. Metadata for every route lives in one file: `src/data/seo.json` (used by both the prerender and the runtime hook `usePageSeo`).

| Item | Where |
|---|---|
| Titles, descriptions | `src/data/seo.json` |
| Canonical + OG tags (runtime) | `usePageSeo()` in `src/hooks/index.ts` |
| Prerendered HTML per route, 404.html (noindex), `sitemap.xml` | `scripts/postbuild.mjs` |
| Social image | `public/graphics/og-image.png` (regenerate: `node scripts/make-og.mjs`) |
| Structured data | `index.html` (Person), BreadcrumbList injected on case studies |
| Add a new page | add the route, add an entry in `seo.json` (a unit test enforces unique titles and sensible lengths) |

## Limitation to know about
`robots.txt` must live at the **host root** (`https://prasad966.github.io/robots.txt`). A project site can only serve `/prasad-portfolio/robots.txt`, which crawlers ignore. It is harmless, but **submit the sitemap in Search Console** rather than relying on robots.txt discovery. A root robots.txt would need a `PRASAD966/prasad966.github.io` user-site repository (optional).

## Google Search Console (you must do this: it needs your Google account)
1. Open <https://search.google.com/search-console> and click **Add property → URL prefix**.
2. Enter `https://prasad966.github.io/prasad-portfolio/`.
3. Choose **HTML file** verification and download the file Google gives you (e.g. `google1234abcd.html`).
4. Put it in `public/` (it is served at the site path), commit, deploy, then click **Verify**.
   - Alternative: HTML tag method: paste the `<meta name="google-site-verification" ...>` tag into `index.html`.
5. In **Sitemaps**, submit `https://prasad966.github.io/prasad-portfolio/sitemap.xml`.
6. Use **URL Inspection** on the home page and a case study, then **Request indexing**.
7. Re-check after a few days: Pages → *Indexed* vs *Not indexed* (with reasons). **Indexing is not guaranteed and is not claimed until Search Console shows it.**

Optional: import the property into **Bing Webmaster Tools** from Search Console.

## Checks run on 2026-11-30 against the live site (before these fixes are published)
- Deep links (`/projects`, `/expertise`, ...) returned **HTTP 404** (served via 404.html) → fixed by prerendering.
- Every page declared the **home page as canonical** → fixed (self-referencing canonicals).
- 6 pages had **no h1** → fixed (one h1 per page, tested).
- `og:image` was an **SVG** (not supported by LinkedIn/X/Facebook) → fixed with a 1200x630 PNG.
- `sitemap.xml` / `robots.txt` / HTTPS (301 http→https) were fine.
