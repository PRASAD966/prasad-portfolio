// Publication-safe profile dataset. NEVER add phone numbers, private emails or unapproved company data here.
export const profile = {
  name: 'Prasad Gugulothu',
  positioning: 'Generative AI & Python Engineer',
  role: 'Python Developer | Generative AI & Automation',
  org: 'Nice Digitals',
  location: 'Hyderabad, India',
  headline: 'Building Intelligent Systems with Generative AI, Python & Automation',
  intro:
    'Python developer building Generative AI, LLM, RAG, Agentic AI and automation systems for production applications. From diffusion-based virtual try-on to SEO automation SaaS and agentic chatbots.',
  specializations: ['Generative AI', 'LLM Engineering', 'RAG', 'Agentic AI', 'Computer Vision', 'API Engineering', 'Automation'],
  links: {
    github: 'https://github.com/PRASAD966',
    linkedin: 'https://www.linkedin.com/in/prasad-gugulothu-757a93325/',
    aivastra: 'https://aivastra.com',
    rankplex: 'https://rankplex.cloud',
    portfolio: 'https://prasad966.github.io/prasad-portfolio/',
  },
  // Approved professional email: pending. Leave empty until the owner approves one for publication.
  email: '' as string,
  githubUser: 'PRASAD966',
}

// Résumé-reported metrics are shown only when approved for public disclosure.
// Dev server and builds with VITE_SHOW_METRICS=1 display them for owner review.
export const showMetrics: boolean = import.meta.env.DEV || import.meta.env.VITE_SHOW_METRICS === '1'

export const experience = [
  {
    kind: 'work',
    title: 'Python Developer | Generative AI & Automation',
    org: 'Nice Digitals, Hyderabad, India',
    period: 'Jan 2025 – Present',
    points: [
      'Joined as a Python Developer and expanded into Generative AI, LLM, automation and computer-vision development across production applications and internal business workflows.',
      'Build and integrate LLM/RAG pipelines, agentic workflows, diffusion-based image generation, REST APIs and automation services using Python.',
      'Apply OOP, SDLC, CI/CD, Linux deployment, API integration and production troubleshooting across application and inference workflows.',
    ],
  },
  {
    kind: 'education',
    title: 'B.Tech, Electrical & Electronics Engineering',
    org: 'JNTUH University, Hyderabad, India',
    period: 'Nov 2021 – May 2024',
    points: [],
  },
  {
    kind: 'cert',
    title: 'Python Full Stack Development',
    org: 'Naresh IT Technologies (Naresh IT)',
    period: 'Certification',
    points: [],
  },
] as const

export const atsSummary =
  'Python Developer building Generative AI, LLM, RAG, Agentic AI and automation systems in production. Developed n8n/LangGraph chatbot workflows, an SEO automation SaaS, and an AI virtual try-on and catalogue-generation platform using Python, ComfyUI, diffusion models, LoRA/PEFT, PyTorch, OpenCV, REST APIs and Linux-based deployment. Experienced across OOP, SDLC, CI/CD, prompt engineering, API integration and GPU inference.'
