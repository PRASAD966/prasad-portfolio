import type { CaseStudy } from '../types'

// All metrics are RÉSUMÉ-REPORTED (not independently verified production telemetry).
// Gated by `showMetrics` in profile.ts until approved for public disclosure.
export const projects: CaseStudy[] = [
  {
    id: 'aivastra',
    title: 'Aivastra',
    tagline: 'AI Virtual Try-On & Catalogue Generation',
    status: 'In production, ongoing development',
    website: 'https://aivastra.com',
    repoNote:
      'Company-owned source is private and is not published. A separate, sanitized engineering showcase is kept in a private personal repository until disclosure is approved.',
    problem:
      'Fashion and jewellery merchants need catalogue imagery and try-on previews without running a studio shoot for every product.',
    objective:
      'Provide a platform that generates catalogue images and virtual try-on results from diffusion-based workflows, exposed through REST APIs and a studio application.',
    contribution: [
      'Design ComfyUI workflow graphs for text-to-image and image-to-image generation using diffusion models and prompt engineering.',
      'Work with LoRA / PEFT, PyTorch, Hugging Face Diffusers, OpenPose, OpenCV and ONNX for garment alignment, generation and inference workflows.',
      'Deploy and integrate generation services through Flask REST APIs and RunPod GPU inference for catalogue workflows and the Studio application.',
    ],
    stack: ['Python', 'PyTorch', 'Hugging Face Diffusers', 'ComfyUI', 'LoRA', 'OpenPose', 'OpenCV', 'ONNX', 'Flask', 'REST APIs', 'RunPod'],
    challenges: [
      { challenge: 'Garments must line up with a person’s pose', solution: 'Pose estimation (OpenPose) and image preprocessing (OpenCV) feed the generation workflow for garment alignment.' },
      { challenge: 'Generation is GPU-heavy', solution: 'Generation services run on RunPod GPU inference behind Flask REST APIs, separating the app from compute.' },
      { challenge: 'Repeatable, tunable image quality', solution: 'ComfyUI workflow graphs combine diffusion models, prompt engineering and LoRA / PEFT adaptation.' },
    ],
    achievements: [
      { label: 'Generation runs', note: 'across try-on and image-generation workflows (résumé-reported)' },
      { label: 'Realistic quality', note: 'internal evaluation / testing (résumé-reported)' },
    ],
    features: [
      { name: 'Garment virtual try-on', status: 'pending-verification' },
      { name: 'AI garment catalogue generation', status: 'pending-verification' },
      { name: 'Jewellery catalogue & try-on', status: 'pending-verification' },
      { name: 'Image-to-video generation', status: 'pending-verification' },
      { name: 'AI Stylist', status: 'pending-verification' },
      { name: 'Hairstyle virtual try-on', status: 'pending-verification' },
      { name: 'Shopify embedded app', status: 'pending-verification' },
      { name: 'Text-to-image / image-to-image workflows', status: 'resume-reported' },
      { name: 'Catalogue workflows + Studio application', status: 'resume-reported' },
    ],
    designNotes: [
      "Separating GPU generation from the web/API layer lets the application stay responsive while heavy diffusion jobs run on dedicated GPU workers (RunPod).",
      "ComfyUI expresses a generation pipeline as a node graph, which makes workflows inspectable and easy to iterate on compared with a single monolithic script.",
      "LoRA / PEFT adapt a base diffusion model with a small set of trained weights, which is far cheaper than fine-tuning a full model.",
      "Pose estimation (OpenPose) and image preprocessing (OpenCV) give the generator body structure to align garments against, rather than relying on the prompt alone.",
    ],
    security: [
      'No company source code, credentials, model weights or internal topology are published.',
      'Diagrams on this site are conceptual and sanitized, not production infrastructure.',
      'Screenshots appear only after explicit approval.',
    ],
    archId: 'tryon',
    accent: '#38BDF8',
  },
  {
    id: 'rankplex',
    title: 'RankPlex',
    tagline: 'SEO Automation SaaS',
    status: 'Built and shipped',
    website: 'https://rankplex.cloud',
    repoNote: 'The production codebase is private and is not published here.',
    problem: 'Agencies and site owners check keyword rankings and competitors manually, which does not scale across many domains.',
    objective: 'Automate rank tracking, competitor analysis and keyword research at scale with live job progress and automated reports.',
    contribution: [
      'Built and shipped the SEO automation platform for rank tracking, competitor analysis and keyword research.',
      'Engineered browser automation, headless browser automation, web scraping and data extraction with Playwright, Selenium and Undetected-ChromeDriver, using proxy/VPN rotation.',
      'Automated reporting and built real-time dashboards with Flask-SocketIO / WebSockets for live job progress.',
      'Deployed on Linux with MySQL, Supervisor, Xvfb, Gunicorn, SSL and OAuth and integrated production APIs and services.',
    ],
    stack: ['Python', 'Flask', 'Flask-SocketIO', 'Playwright', 'Selenium', 'Undetected-ChromeDriver', 'MySQL', 'Pandas', 'Gunicorn', 'Supervisor', 'Xvfb', 'Linux'],
    challenges: [
      { challenge: 'Scraping reliability across many keywords', solution: 'Headless browser automation with proxy/VPN rotation and multiple automation engines.' },
      { challenge: 'Users need to see long jobs progress', solution: 'Flask-SocketIO / WebSockets stream live job progress to dashboards.' },
      { challenge: 'Headless browsers on a server', solution: 'Linux deployment with Xvfb, Supervisor-managed processes and Gunicorn.' },
    ],
    achievements: [
      { label: 'Keywords handled', note: 'approximate (résumé-reported)' },
      { label: 'Client domains', note: 'résumé-reported' },
      { label: 'Scraping success rate', note: 'approximate (résumé-reported)' },
      { label: 'Concurrent users', note: 'live job progress (résumé-reported)' },
      { label: '100-keyword report', note: 'approximate (résumé-reported)' },
    ],
    designNotes: [
      "Rank checks are slow and failure-prone, so work is run as background jobs with live progress pushed over WebSockets instead of blocking a request.",
      "Using more than one automation engine (Playwright, Selenium, Undetected-ChromeDriver) plus proxy / VPN rotation is a reliability measure for scraping workflows.",
      "On a Linux server, Xvfb provides a virtual display for browsers, Supervisor keeps worker processes running, and Gunicorn serves the Flask app.",
      "Pandas handles cleaning and aggregation of extracted data before it is stored in MySQL and turned into reports.",
    ],
    security: ['OAuth and SSL used in deployment (résumé).', 'Internal operational details and confidential business metrics stay private until approved.'],
    archId: 'seo',
    accent: '#818CF8',
  },
  {
    id: 'ai-agents',
    title: 'AI Chatbots & Agent Workflows',
    tagline: 'LLM, RAG and Agentic AI Systems',
    status: 'Delivered workflows (private business use)',
    repoNote: 'Client and business workflows are private. The RAG demo on this site uses sanitized sample data.',
    problem: 'Businesses need support, lead-generation and internal automation that answers from their own documents rather than guessing.',
    objective: 'Combine n8n and LangGraph workflows with RAG so answers are grounded in private documents and wired into business tools.',
    contribution: [
      'Designed n8n and LangGraph workflows for lead generation, customer support and business automation using webhooks and REST API integration.',
      'Built RAG chatbots with document chunking, FAISS vector storage, semantic search and LLM answer generation grounded in private documents.',
    ],
    stack: ['Python', 'n8n', 'LangChain', 'LangGraph', 'LLMs', 'FAISS', 'Hugging Face', 'Webhooks', 'REST APIs'],
    challenges: [
      { challenge: 'Answers must stay grounded in the source documents', solution: 'Chunk documents, retrieve with FAISS semantic search, and pass retrieved context to the LLM.' },
      { challenge: 'Workflows must reach business tools', solution: 'Webhooks and REST API integration connect n8n / LangGraph flows to external systems.' },
    ],
    achievements: [],
    designNotes: [
      "RAG reduces unsupported answers by retrieving relevant document chunks first and asking the LLM to answer only from that context.",
      "Chunking and a FAISS vector index make semantic search over private documents fast without sending the whole corpus to the model each time.",
      "n8n handles integration glue (webhooks, REST calls to business tools), while LangGraph models multi-step agent decisions as an explicit state graph.",
    ],
    security: ['No private documents, customer data or confidential workflows are exposed.', 'The interactive RAG demo is educational and uses fictional sample text.'],
    archId: 'rag',
    accent: '#3FB950',
  },
]

export const getProject = (id: string) => projects.find((p) => p.id === id)
