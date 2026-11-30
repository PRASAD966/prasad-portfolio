// Renders public/graphics/og-image.png (1200x630) for social previews. SVG og:images are not supported by LinkedIn/X/Facebook.
import { chromium } from 'playwright'
const html = `<html><body style="margin:0;width:1200px;height:630px;background:#0B1018;font-family:'Segoe UI',Arial,sans-serif;position:relative;overflow:hidden">
<svg width="1200" height="630" style="position:absolute;inset:0"><defs><pattern id="g" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#273549" stroke-width="1" opacity=".45"/></pattern></defs><rect width="1200" height="630" fill="url(#g)"/>
<g stroke="#38BDF8" stroke-width="1.6" fill="none" opacity=".8"><path d="M820 150 C900 150 900 315 980 315"/><path d="M820 480 C900 480 900 315 980 315"/><path d="M980 315 C1040 315 1040 210 1100 210"/><path d="M980 315 C1040 315 1040 420 1100 420"/></g>
<g fill="#111A26" stroke="#38BDF8" stroke-width="2"><circle cx="820" cy="150" r="16"/><circle cx="820" cy="480" r="16"/><circle cx="980" cy="315" r="34"/><circle cx="1100" cy="210" r="16"/><circle cx="1100" cy="420" r="16"/></g>
<circle cx="980" cy="315" r="70" fill="none" stroke="#273549" stroke-dasharray="4 8"/><circle cx="980" cy="315" r="125" fill="none" stroke="#273549"/></svg>
<div style="position:absolute;left:72px;top:150px;width:700px">
<div style="font:600 18px Consolas,monospace;letter-spacing:.2em;color:#38BDF8">PYTHON DEVELOPER | GENERATIVE AI &amp; AUTOMATION</div>
<div style="font-size:92px;font-weight:700;line-height:1;color:#F1F5F9;margin-top:28px;letter-spacing:-2px">Prasad<br>Gugulothu</div>
<div style="font-size:38px;color:#38BDF8;margin-top:28px">Generative AI &amp; Python Engineer</div>
<div style="font-size:24px;color:#94A3B8;margin-top:16px">LLMs · RAG · Agentic AI · Computer Vision · Automation</div></div>
<div style="position:absolute;left:72px;bottom:44px;font:20px Consolas,monospace;color:#64748B">prasad966.github.io/prasad-portfolio</div>
</body></html>`
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.setContent(html)
await p.waitForTimeout(300)
await p.screenshot({ path: 'public/graphics/og-image.png' })
await b.close()
console.log('og-image.png written')
