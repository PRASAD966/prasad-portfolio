import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const url = process.env.URL ?? 'http://localhost:5181'
const base = process.env.BASEPATH ?? ''
const out = '../reports/screenshots'
mkdirSync(out, { recursive: true })
const pages = ['', 'expertise', 'projects', 'projects/aivastra', 'projects/rankplex', 'projects/ai-agents', 'architecture', 'analytics', 'experience', 'contact']
const sizes = (process.env.SIZES ?? '1440,390').split(',').map(Number)
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
for (const w of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w > 800 ? 900 : 844 } })
  const page = await ctx.newPage()
  const errs = []
  page.on('pageerror', (e) => errs.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  for (const p of pages) {
    await page.goto(`${url}${base}/${p}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 220)) } window.scrollTo(0, 0) })
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${out}/${w}-${p.replace('/', '_') || 'home'}.png`, fullPage: true })
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
    console.log(w, p || 'home', ov ? 'HORIZONTAL OVERFLOW' : 'ok')
  }
  console.log('errors', w, [...new Set(errs)].slice(0, 8))
  await ctx.close()
}
await browser.close()
