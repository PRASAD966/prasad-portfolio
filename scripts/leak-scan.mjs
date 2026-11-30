// Fails if private data appears in source, public assets or the production build.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const dirs = ['src', 'public', 'dist', 'index.html', '.github']
// Generic patterns only: the exact private values are never written in tracked files.
// Exact personal values (phone, email) go in scripts/private-patterns.json (git-ignored): ["regex", ...]
const patterns = [
  [/\+91[\s-]?\d{5}[\s-]?\d{5}|\b[6-9]\d{4}[\s-]\d{5}\b/, 'phone-number-like string'],
  [/[A-Za-z0-9._%+-]+@gmail\.com/i, 'gmail address'],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/github_pat_[A-Za-z0-9_]{20,}/, 'GitHub PAT'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [/Prasad_Gugulothu_Resume/i, 'reference to private résumé PDF'],
]
try {
  for (const s of JSON.parse(readFileSync('scripts/private-patterns.json', 'utf8'))) patterns.push([new RegExp(s, 'i'), 'private personal value'])
} catch { /* file is optional and git-ignored */ }
// Approval-gated résumé figures: must not appear in tracked source or in a public build.
// Local owner previews built with the private metrics file may set ALLOW_METRICS_IN_DIST=1 (never in CI/deploy).
const gated = [/20,000\+/, /500K[–-]1M/, /\b200\+ (?:client|domain)/, /90[–-]96\s?%/, /~\s?90\s?%/, /10[–-]15 min/]
const allowGatedInDist = process.env.ALLOW_METRICS_IN_DIST === '1'
const textExt =new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.html', '.css', '.svg', '.md', '.yml', '.yaml', '.txt', '.xml'])
let bad = 0, files = 0
function walk(p) {
  let st
  try { st = statSync(p) } catch { return }
  if (st.isDirectory()) { for (const f of readdirSync(p)) walk(join(p, f)); return }
  if (extname(p) === '.pdf') { console.error('PDF present in publishable path:', p); bad++; return }
  if (!textExt.has(extname(p))) return
  files++
  const t = readFileSync(p, 'utf8')
  for (const [re, label] of patterns) if (re.test(t)) { console.error(`LEAK (${label}) in ${p}`); bad++ }
  const norm = p.replace(/\\/g, '/')
  if (!norm.endsWith('src/data/metrics.private.ts') && !(allowGatedInDist && norm.startsWith('dist/'))) {
    for (const re of gated) if (re.test(t)) { console.error(`LEAK (approval-gated metric ${re}) in ${p}`); bad++ }
  }
}
dirs.forEach(walk)
if (bad) process.exit(1)
console.log(`leak scan passed (${files} files)`)
