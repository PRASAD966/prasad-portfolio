import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: [['list'], ['json', { outputFile: '../reports/playwright-results.json' }]],
  use: { baseURL: 'http://localhost:5182/prasad-portfolio/', launchOptions: { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } },
  webServer: { command: 'npm run preview', url: 'http://localhost:5182/prasad-portfolio/', reuseExistingServer: true, timeout: 60000 },
})
