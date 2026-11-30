// Live production verification (read-only). Usage: node scripts/live-check.mjs > ../reports/live-check.json
import { chromium } from 'playwright'
const BASE = 'https://prasad966.github.io/prasad-portfolio/'
const routes = ['', 'expertise', 'projects', 'projects/aivastra', 'projects/rankplex', 'projects/ai-agents', 'architecture', 'analytics', 'experience', 'contact']
const out = { base: BASE, pages: [], files: {}, links: [], profile: {} }
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })

for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp })
  const page = await ctx.newPage()
  const errs = [], failed = []
  page.on('pageerror', (e) => errs.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160)))
  page.on('requestfailed', (r) => failed.push(r.url()))
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`) })
  for (const r of routes) {
    const resp = await page.goto(BASE + r, { waitUntil: 'networkidle' })
    await page.waitForTimeout(800)
    const info = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.content ?? null,
      canonical: document.querySelector('link[rel=canonical]')?.href ?? null,
      og: document.querySelector('meta[property="og:title"]')?.content ?? null,
      h1: document.querySelectorAll('h1').length,
      imgsNoAlt: [...document.images].filter((i) => !i.alt && !i.getAttribute('aria-hidden')).length,
      brokenImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      textLen: document.body.innerText.length,
    }))
    out.pages.push({ viewport: name, route: '/' + r, status: resp?.status(), ...info })
  }
  out[`errors_${name}`] = [...new Set(errs)]
  out[`failed_${name}`] = [...new Set(failed)]
  if (name === 'desktop') {
    // analytics page content
    await page.goto(BASE + 'analytics', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    out.analyticsText = (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 900)
    out.heatmap = await page.getByRole('img', { name: /Contribution heatmap/ }).count()
    // external + internal links on home
    await page.goto(BASE, { waitUntil: 'networkidle' })
    out.links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href))])
    await page.screenshot({ path: '../reports/live/live-home-desktop.png' })
  } else { await page.goto(BASE, { waitUntil: 'networkidle' }); await page.waitForTimeout(1200); await page.screenshot({ path: '../reports/live/live-home-mobile.png' }) }
  await ctx.close()
}

// static files + SPA fallback + deep link
for (const f of ['sitemap.xml', 'robots.txt', '404.html', 'graphics/og-image.svg', 'icons/favicon.svg', 'analytics/github.json']) {
  const r = await fetch(BASE + f); out.files[f] = { status: r.status, type: r.headers.get('content-type'), bytes: (await r.text()).length }
}
const deep = await fetch(BASE + 'projects/rankplex'); out.deepLink = { status: deep.status, note: 'GitHub Pages serves 404.html (SPA fallback) with status 404 for unknown paths' }
out.http = { redirectFromHttp: (await fetch(BASE.replace('https', 'http'), { redirect: 'manual' })).status }

// external link check (HEAD/GET, lenient)
const ext = out.links.filter((l) => !l.startsWith(BASE))
out.externalLinks = []
for (const l of ext) { try { const r = await fetch(l, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0' } }); out.externalLinks.push([l, r.status]) } catch (e) { out.externalLinks.push([l, 'error ' + e.message]) } }

// profile page
const pctx = await b.newContext({ viewport: { width: 1200, height: 900 }, colorScheme: 'dark' })
const pp = await pctx.newPage()
const imgFail = []
pp.on('response', (r) => { if (r.status() >= 400) imgFail.push(`${r.status()} ${r.url()}`) })
await pp.goto('https://github.com/PRASAD966', { waitUntil: 'networkidle' })
await pp.waitForTimeout(2500)
out.profile = await pp.evaluate(() => ({
  imgs: [...document.querySelectorAll('article img, .markdown-body img')].map((i) => ({ alt: (i.alt || '').slice(0, 50), ok: i.complete && i.naturalWidth > 0, src: (i.currentSrc || i.src).slice(-60) })),
  hasReadme: !!document.querySelector('article.markdown-body'),
}))
out.profile.failedRequests = imgFail
await pp.screenshot({ path: '../reports/live/live-profile.png', fullPage: true })
await b.close()
console.log(JSON.stringify(out, null, 1))
