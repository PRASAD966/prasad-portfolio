import type { ArchGraph } from '../types'

// CONCEPTUAL architectures. They illustrate typical patterns for the technologies on the résumé,
// not verified production topology.
const n = (id: string, label: string, kind: ArchGraph['nodes'][number]['kind'], x: number, y: number, detail: string) => ({ id, label, kind, x, y, detail })

export const architectures: ArchGraph[] = [
  {
    id: 'imagegen',
    title: 'Generative AI image generation',
    summary: 'Prompt and reference image flow through a ComfyUI workflow graph to a diffusion model.',
    nodes: [
      n('p', 'Prompt + inputs', 'input', 0, 80, 'Text prompt and optional reference image.'),
      n('api', 'Flask REST API', 'process', 220, 80, 'Validates requests and queues generation jobs.'),
      n('cf', 'ComfyUI workflow', 'process', 440, 80, 'A node graph that wires samplers, LoRA adapters and conditioning.'),
      n('dm', 'Diffusion model', 'model', 660, 0, 'Text-to-image or image-to-image sampling with Hugging Face Diffusers / PyTorch.'),
      n('lora', 'LoRA / PEFT', 'model', 660, 160, 'Lightweight adapters that tune style or subject.'),
      n('out', 'Generated image', 'output', 880, 80, 'Result returned to the caller.'),
    ],
    edges: [['p', 'api'], ['api', 'cf'], ['cf', 'dm'], ['cf', 'lora'], ['dm', 'out'], ['lora', 'out']],
  },
  {
    id: 'tryon',
    title: 'AI virtual try-on',
    summary: 'Pose estimation and preprocessing prepare a garment and person for diffusion-based generation.',
    nodes: [
      n('ph', 'Person photo', 'input', 0, 0, 'Customer or model image.'),
      n('g', 'Garment image', 'input', 0, 160, 'Product image from the catalogue.'),
      n('pose', 'OpenPose', 'model', 220, 0, 'Detects body keypoints for alignment.'),
      n('cv', 'OpenCV preprocessing', 'process', 220, 160, 'Resize, mask and normalise inputs.'),
      n('gen', 'Diffusion try-on workflow', 'model', 460, 80, 'ComfyUI graph that composites the garment using diffusion models.'),
      n('onnx', 'ONNX models', 'model', 460, 220, 'Optimised helper models for inference.'),
      n('res', 'Try-on result', 'output', 700, 80, 'Image returned via REST API.'),
    ],
    edges: [['ph', 'pose'], ['g', 'cv'], ['pose', 'gen'], ['cv', 'gen'], ['onnx', 'gen'], ['gen', 'res']],
  },
  {
    id: 'gpu',
    title: 'GPU inference',
    summary: 'Application servers delegate heavy generation to remote GPU workers.',
    nodes: [
      n('app', 'Studio app', 'input', 0, 80, 'User-facing application.'),
      n('api', 'Flask REST API', 'process', 220, 80, 'Orchestrates requests and results.'),
      n('q', 'Job queue', 'store', 440, 80, 'Conceptual queue between app and GPU.'),
      n('gpu', 'RunPod GPU worker', 'infra', 660, 80, 'Runs diffusion inference on GPU.'),
      n('store', 'Asset storage', 'store', 880, 80, 'Stores generated assets (conceptual).'),
    ],
    edges: [['app', 'api'], ['api', 'q'], ['q', 'gpu'], ['gpu', 'store'], ['store', 'api']],
  },
  {
    id: 'comfy',
    title: 'ComfyUI workflow',
    summary: 'A typical text-to-image node graph. Node names follow ComfyUI conventions.',
    nodes: [
      n('ck', 'Load Checkpoint', 'model', 0, 80, 'Loads the base diffusion model.'),
      n('lo', 'Load LoRA', 'model', 220, 0, 'Applies a LoRA adapter.'),
      n('cl', 'CLIP Text Encode', 'process', 220, 160, 'Turns the prompt into conditioning.'),
      n('ks', 'KSampler', 'process', 440, 80, 'Iterative denoising.'),
      n('vae', 'VAE Decode', 'process', 660, 80, 'Latent to pixels.'),
      n('sv', 'Save Image', 'output', 880, 80, 'Writes the output image.'),
    ],
    edges: [['ck', 'lo'], ['ck', 'cl'], ['lo', 'ks'], ['cl', 'ks'], ['ks', 'vae'], ['vae', 'sv']],
  },
  {
    id: 'rag',
    title: 'RAG pipeline',
    summary: 'Documents are chunked and embedded; queries retrieve context for grounded answers.',
    nodes: [
      n('doc', 'Documents', 'input', 0, 0, 'Source documents.'),
      n('ch', 'Chunking', 'process', 220, 0, 'Split into passages.'),
      n('emb', 'Embeddings', 'model', 440, 0, 'Vector representations (Hugging Face).'),
      n('faiss', 'FAISS index', 'store', 660, 0, 'Vector storage and similarity search.'),
      n('q', 'User query', 'input', 0, 160, 'Question from the user.'),
      n('ret', 'Semantic search', 'process', 440, 160, 'Nearest chunks to the query.'),
      n('llm', 'LLM generation', 'model', 660, 160, 'Answers using retrieved context.'),
      n('ans', 'Grounded answer', 'output', 880, 160, 'Response based on the documents.'),
    ],
    edges: [['doc', 'ch'], ['ch', 'emb'], ['emb', 'faiss'], ['q', 'ret'], ['faiss', 'ret'], ['ret', 'llm'], ['llm', 'ans']],
  },
  {
    id: 'agent',
    title: 'Agentic AI system',
    summary: 'A LangGraph-style loop where an LLM chooses tools and loops until done.',
    nodes: [
      n('t', 'Trigger (webhook)', 'input', 0, 80, 'Inbound event, e.g. a support message or lead.'),
      n('n8n', 'n8n workflow', 'process', 220, 80, 'Routes the event and calls the agent.'),
      n('ag', 'LangGraph agent', 'model', 440, 80, 'State machine around an LLM.'),
      n('tool', 'Tools / REST APIs', 'infra', 660, 0, 'External systems the agent can call.'),
      n('rag', 'RAG retrieval', 'store', 660, 160, 'Private-document context.'),
      n('resp', 'Response / action', 'output', 880, 80, 'Reply or business action.'),
    ],
    edges: [['t', 'n8n'], ['n8n', 'ag'], ['ag', 'tool'], ['ag', 'rag'], ['tool', 'resp'], ['rag', 'resp']],
  },
  {
    id: 'seo',
    title: 'SEO automation',
    summary: 'Job request → automation workers → data processing → database → WebSocket updates → dashboard.',
    nodes: [
      n('job', 'Job request', 'input', 0, 80, 'User submits keywords and domains.'),
      n('wk', 'Automation workers', 'process', 200, 80, 'Playwright / Selenium headless browsers (Xvfb on Linux).'),
      n('dp', 'Data processing', 'process', 400, 80, 'Pandas cleaning and aggregation.'),
      n('db', 'MySQL', 'store', 600, 80, 'Stores results and job state.'),
      n('ws', 'WebSocket updates', 'infra', 800, 80, 'Flask-SocketIO pushes job progress.'),
      n('ui', 'Dashboard', 'output', 1000, 80, 'Live progress and reports.'),
    ],
    edges: [['job', 'wk'], ['wk', 'dp'], ['dp', 'db'], ['db', 'ws'], ['ws', 'ui']],
  },
  {
    id: 'api',
    title: 'REST API integration',
    summary: 'A Flask service that integrates internal and third-party APIs.',
    nodes: [
      n('cl', 'Client', 'input', 0, 80, 'Web app or workflow tool.'),
      n('gu', 'Gunicorn + Nginx', 'infra', 220, 80, 'Process server and reverse proxy with SSL.'),
      n('fl', 'Flask API', 'process', 440, 80, 'Routes, validation, OAuth.'),
      n('ext', 'Third-party APIs', 'infra', 660, 0, 'Integrated external services.'),
      n('db', 'MySQL', 'store', 660, 160, 'Persistence.'),
      n('rs', 'JSON response', 'output', 880, 80, 'Result to the client.'),
    ],
    edges: [['cl', 'gu'], ['gu', 'fl'], ['fl', 'ext'], ['fl', 'db'], ['ext', 'rs'], ['db', 'rs']],
  },
]

export const archById = (id: string) => architectures.find((a) => a.id === id)
