import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project site: https://prasad966.github.io/prasad-portfolio/
export default defineConfig({
  base: process.env.VITE_BASE ?? '/prasad-portfolio/',
  plugins: [react(), tailwindcss()],
  server: { port: 5181, strictPort: true },
  test: { environment: 'jsdom', include: ['tests/unit/**/*.test.{ts,tsx}'], globals: true },
} as import('vite').UserConfig)


