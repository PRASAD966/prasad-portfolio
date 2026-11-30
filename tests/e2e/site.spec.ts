import { test, expect } from '@playwright/test'

const routes: [string, RegExp][] = [
  ['', /Building\s+Intelligent/],
  ['expertise', /A working toolkit/],
  ['projects', /Real-world case studies/],
  ['projects/aivastra', /Aivastra/],
  ['projects/rankplex', /RankPlex/],
  ['projects/ai-agents', /AI Chatbots/],
  ['architecture', /How these systems fit together/],
  ['analytics', /Public engineering activity/],
  ['experience', /Career timeline/],
  ['contact', /Let.s build something intelligent/],
]

for (const [path, heading] of routes) {
  test(`direct navigation: /${path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(path)
    await expect(page.locator('h1, h2').filter({ hasText: heading }).first()).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('theme switch persists', async ({ page }) => {
  await page.goto('')
  const before = await page.locator('html').getAttribute('data-theme')
  await page.getByRole('button', { name: /Switch to/ }).click()
  const after = await page.locator('html').getAttribute('data-theme')
  expect(after).not.toBe(before)
  await page.reload()
  expect(await page.locator('html').getAttribute('data-theme')).toBe(after)
})

test('nav links navigate and mark active', async ({ page }) => {
  await page.goto('')
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/projects$/)
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
})

test('mobile navigation opens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('')
  await page.getByRole('button', { name: 'Toggle menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Architecture' })).toBeVisible()
})

test('technology filter works', async ({ page }) => {
  await page.goto('expertise')
  await page.getByRole('button', { name: 'Developer Tools' }).click()
  await expect(page.getByRole('list', { name: '5 technologies' })).toBeVisible()
})

test('architecture explorer switches views and lists accessible text', async ({ page }) => {
  await page.goto('architecture')
  await page.getByRole('tab', { name: 'RAG pipeline' }).click()
  await expect(page.getByRole('heading', { name: 'RAG pipeline' })).toBeVisible()
  await page.locator('summary', { hasText: 'Accessible text version' }).click()
  await expect(page.getByText('FAISS index').first()).toBeVisible()
  await page.locator('.react-flow__node').first().click()
})

test('RAG demo steps through stages', async ({ page }) => {
  await page.goto('projects/ai-agents')
  await page.getByRole('button', { name: 'Next stage' }).click()
  await page.getByRole('button', { name: 'Next stage' }).click()
  await page.getByRole('button', { name: 'Next stage' }).click()
  await page.getByRole('button', { name: 'Next stage' }).click()
  await page.getByRole('button', { name: 'Next stage' }).click()
  await expect(page.getByText(/source: c1/)).toBeVisible()
})

test('analytics shows real data and update timestamp', async ({ page }) => {
  await page.goto('analytics')
  await expect(page.getByText(/Last successful update/)).toBeVisible()
  await expect(page.getByRole('img', { name: /Contribution heatmap/ })).toBeVisible()
})

test('analytics shows unavailable state when data fails', async ({ page }) => {
  await page.route('**/analytics/github.json', (r) => r.abort())
  await page.goto('analytics')
  await expect(page.getByRole('alert')).toContainText('unavailable')
})

test('reduced motion still renders full content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('')
  await expect(page.getByText('Flagship project', { exact: true })).toBeVisible()
  await expect(page.getByText('[demo] 12 passed')).toBeVisible()
})

test('no private data in rendered pages', async ({ page }) => {
  for (const p of ['', 'experience', 'contact']) {
    await page.goto(p)
    const t = await page.content()
    expect(t).not.toMatch(/\+91[\s-]?\d{5}[\s-]?\d{5}|\b[6-9]\d{4}[\s-]\d{5}\b|@gmail\.com/i)
  }
})

test('unknown route shows 404 view', async ({ page }) => {
  await page.goto('nope')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
