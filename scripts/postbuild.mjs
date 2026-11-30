import { copyFileSync, writeFileSync, existsSync } from 'node:fs'
// SPA fallback for GitHub Pages direct navigation + sitemap + robots
copyFileSync('dist/index.html', 'dist/404.html')
const base = 'https://prasad966.github.io/prasad-portfolio'
const routes = ['', 'expertise', 'projects', 'projects/aivastra', 'projects/rankplex', 'projects/ai-agents', 'architecture', 'analytics', 'experience', 'contact']
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${base}/${r}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
if (!existsSync('dist/404.html')) process.exit(1)
console.log('postbuild ok')
