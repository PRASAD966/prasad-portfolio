// Post-build for a client-routed app on GitHub Pages:
//  1. Prerender a real index.html per route (HTTP 200, per-page title/description/canonical/Open Graph) so every URL is indexable.
//  2. 404.html = SPA fallback for unknown paths (noindex).
//  3. sitemap.xml + robots.txt.
// The prerendered pages are the same app shell: the client router renders the actual content, exactly as before.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname } from 'node:path'

const ORIGIN = 'https://prasad966.github.io'
const BASE = '/prasad-portfolio/'
const seo = JSON.parse(readFileSync('src/data/seo.json', 'utf8'))
const shell = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const nav = [['', 'Home'], ['expertise', 'Expertise'], ['projects', 'Projects'], ['architecture', 'Architecture'], ['analytics', 'Analytics'], ['experience', 'Experience'], ['contact', 'Contact']]
const setTag = (html, re, tag) => (re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n  </head>`))

function render(route, { title, description }) {
  const url = `${ORIGIN}${BASE}${route ? route + '/' : ''}`
  let h = shell
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  h = setTag(h, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
  h = setTag(h, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  h = setTag(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`)
  h = setTag(h, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`)
  h = setTag(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  h = setTag(h, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(title)}" />`)
  h = setTag(h, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(description)}" />`)
  if (route.startsWith('projects/')) {
    const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}${BASE}` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${ORIGIN}${BASE}projects/` },
      { '@type': 'ListItem', position: 3, name: title.split(' | ')[0], item: url }] }
    h = h.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n  </head>`)
  }
  // crawler-visible summary for clients that do not run JavaScript
  const links = nav.map(([r, n]) => `<a href="${BASE}${r ? r + '/' : ''}">${n}</a>`).join(' · ')
  h = h.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><h1>${esc(title.split(' | ')[0])}</h1><p>${esc(description)}</p><nav>${links}</nav><p>GitHub: <a href="https://github.com/PRASAD966">github.com/PRASAD966</a></p></noscript>`)
  return h
}

let count = 0
for (const [route, meta] of Object.entries(seo)) {
  if (route === '404') continue
  const out = route ? `dist/${route}/index.html` : 'dist/index.html'
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, render(route, meta))
  count++
}

// 404 fallback: app shell, not indexable
writeFileSync('dist/404.html', setTag(shell.replace(/<link rel="canonical"[^>]*>\s*/, ''), /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />'))

const today = new Date().toISOString().slice(0, 10)
const urls = Object.keys(seo).filter((r) => r !== '404')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((r) => `  <url><loc>${ORIGIN}${BASE}${r ? r + '/' : ''}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`)
if (!existsSync('dist/404.html') || count !== urls.length) process.exit(1)
console.log(`postbuild ok (${count} prerendered routes)`)
