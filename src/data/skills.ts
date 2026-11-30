import type { ProjectId, Skill } from '../types'

export const categories = [
  'Programming Languages',
  'Generative AI & LLMs',
  'ML & Computer Vision',
  'Backend & APIs',
  'Automation & Data',
  'Infrastructure & Deployment',
  'Engineering Practices',
  'Developer Tools',
] as const

const A: ProjectId = 'aivastra'
const R: ProjectId = 'rankplex'
const G: ProjectId = 'ai-agents'

// [name, category, logoKey|'', projects, evidence]
type Row = [string, (typeof categories)[number], string, ProjectId[], ('resume' | 'tooling')?]
const rows: Row[] = [
  ['Python', 'Programming Languages', 'python', [A, R, G]],
  ['JavaScript', 'Programming Languages', 'javascript', []],
  ['SQL', 'Programming Languages', '', [R]],

  ['Generative AI', 'Generative AI & LLMs', '', [A, G]],
  ['LLMs', 'Generative AI & LLMs', '', [G]],
  ['RAG', 'Generative AI & LLMs', '', [G]],
  ['Agentic AI', 'Generative AI & LLMs', '', [G]],
  ['LangChain', 'Generative AI & LLMs', 'langchain', [G]],
  ['LangGraph', 'Generative AI & LLMs', 'langgraph', [G]],
  ['Hugging Face', 'Generative AI & LLMs', 'huggingface', [A, G]],
  ['LLM Fine-Tuning', 'Generative AI & LLMs', '', []],
  ['LoRA / PEFT', 'Generative AI & LLMs', '', [A]],
  ['Diffusion Models', 'Generative AI & LLMs', '', [A]],
  ['ComfyUI', 'Generative AI & LLMs', '', [A]],
  ['Prompt Engineering', 'Generative AI & LLMs', '', [A, G]],
  ['Text-to-Image', 'Generative AI & LLMs', '', [A]],
  ['Image-to-Image', 'Generative AI & LLMs', '', [A]],

  ['PyTorch', 'ML & Computer Vision', 'pytorch', [A]],
  ['HF Diffusers', 'ML & Computer Vision', 'huggingface', [A]],
  ['OpenCV', 'ML & Computer Vision', 'opencv', [A]],
  ['OpenPose', 'ML & Computer Vision', '', [A]],
  ['ONNX', 'ML & Computer Vision', 'onnx', [A]],
  ['FAISS', 'ML & Computer Vision', '', [G]],
  ['Pandas', 'ML & Computer Vision', 'pandas', [R]],
  ['NumPy', 'ML & Computer Vision', 'numpy', []],
  ['PyTesseract', 'ML & Computer Vision', '', []],
  ['EasyOCR', 'ML & Computer Vision', '', []],

  ['Flask', 'Backend & APIs', 'flask', [A, R]],
  ['REST APIs', 'Backend & APIs', '', [A, G]],
  ['WebSockets', 'Backend & APIs', '', [R]],
  ['Flask-SocketIO', 'Backend & APIs', 'socketio', [R]],
  ['Webhooks', 'Backend & APIs', '', [G]],
  ['Gunicorn', 'Backend & APIs', 'gunicorn', [R]],
  ['Uvicorn', 'Backend & APIs', '', []],

  ['n8n', 'Automation & Data', 'n8n', [G]],
  ['AI Agents', 'Automation & Data', '', [G]],
  ['Playwright', 'Automation & Data', 'playwright', [R]],
  ['Selenium', 'Automation & Data', 'selenium', [R]],
  ['Undetected-ChromeDriver', 'Automation & Data', '', [R]],
  ['Browser Automation', 'Automation & Data', '', [R]],
  ['Headless Automation', 'Automation & Data', '', [R]],
  ['Web Scraping', 'Automation & Data', '', [R]],
  ['Data Extraction', 'Automation & Data', '', [R]],
  ['Proxy / VPN Rotation', 'Automation & Data', '', [R]],

  ['MySQL', 'Infrastructure & Deployment', 'mysql', [R]],
  ['Linux', 'Infrastructure & Deployment', 'linux', [R]],
  ['Docker', 'Infrastructure & Deployment', 'docker', []],
  ['Git', 'Infrastructure & Deployment', 'git', []],
  ['GitHub', 'Infrastructure & Deployment', 'github', []],
  ['CI/CD', 'Infrastructure & Deployment', 'githubactions', []],
  ['Supervisor', 'Infrastructure & Deployment', '', [R]],
  ['Xvfb', 'Infrastructure & Deployment', '', [R]],
  ['Nginx', 'Infrastructure & Deployment', 'nginx', []],
  ['SSL', 'Infrastructure & Deployment', '', [R]],
  ['OAuth', 'Infrastructure & Deployment', '', [R]],
  ['RunPod / GPU Inference', 'Infrastructure & Deployment', '', [A]],

  ['OOP', 'Engineering Practices', '', []],
  ['SDLC', 'Engineering Practices', '', []],
  ['API Integration', 'Engineering Practices', '', [A, G]],
  ['System Integration', 'Engineering Practices', '', []],
  ['Batch Processing', 'Engineering Practices', '', []],
  ['Dependency Management', 'Engineering Practices', '', []],

  ['Visual Studio Code', 'Developer Tools', 'vscode', [], 'tooling'],
  ['Claude Code', 'Developer Tools', 'anthropic', [], 'tooling'],
  ['GitHub CLI', 'Developer Tools', 'github', [], 'tooling'],
  ['GitLab', 'Developer Tools', 'gitlab', [], 'tooling'],
  ['Shopify CLI', 'Developer Tools', 'shopify', [], 'tooling'],
]

export const skills: Skill[] = rows.map(([name, category, logo, projects, evidence]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name,
  category,
  logo: logo || undefined,
  evidence: evidence ?? 'resume',
  projects,
}))

// Technologies with official logos shown on the globe (subset with real marks).
export const globeSkillIds = skills.filter((s) => s.logo && s.logo !== 'vscode').map((s) => s.id)
