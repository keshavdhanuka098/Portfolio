export interface StackGroup {
  label: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: StackGroup[];
  github?: string;
  live?: string;
  ongoing?: boolean;
}

// Stacks are taken from each repository's package.json / requirements.txt / README
// (github.com/keshavdhanuka098). Live links are only the ones the READMEs list.
export const projects: Project[] = [
  {
    id: 'ghostgrid',
    title: 'GhostGrid',
    tagline: 'Infrastructure dependency explorer',
    ongoing: true,
    description:
      'Maps how infrastructure assets depend on each other, versions the graph like code (Graph-Git), runs what-if failure cascades and extracts graph features for machine learning.',
    highlights: [
      'Graph-Git: version the dependency graph like code',
      'What-if failure and cascade simulation',
      'Graph feature extraction for ML',
      'Optional Gemini / Groq AI explanations',
    ],
    stack: [
      { label: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4'] },
      { label: 'Backend', items: ['Node.js', 'Express 5', 'SQLite', 'FastAPI'] },
      { label: 'ML / AI', items: ['Python', 'scikit-learn', 'XGBoost', 'Gemini', 'Groq'] },
    ],
    github: 'https://github.com/keshavdhanuka098/ghostgrid',
  },
  {
    id: 'linezero',
    title: 'LineZero',
    tagline: 'Queue intelligence with a Digital Twin',
    ongoing: true,
    description:
      'Monitor, predict, simulate and optimize waiting lines. A digital twin starts from the real queue state, projects it forward, injects failures and surges, and evaluates self-healing recovery plans.',
    highlights: [
      'Predictive queue forecasting',
      'Interactive queue Digital Twin',
      'Self-healing queue optimization',
      'SLA & customer experience intelligence',
    ],
    stack: [
      { label: 'Frontend', items: ['React 18', 'TypeScript', 'Vite', 'Zustand', 'Recharts', 'GSAP', 'Three.js'] },
      { label: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'SimPy'] },
      { label: 'ML', items: ['scikit-learn', 'NumPy', 'pandas'] },
    ],
    github: 'https://github.com/keshavdhanuka098/linezero',
  },
  {
    id: 'royalthrottle',
    title: 'RoyalThrottle',
    tagline: 'Cinematic Royal Enfield showcase',
    description:
      'A luxury-inspired Royal Enfield showcase with immersive scrolling effects, an interactive bike gallery and detailed specifications, from vintage classics to the latest models.',
    highlights: [
      'Cinematic scroll animations',
      'Interactive bike showcase and gallery',
      'Vintage to latest collection with specs',
    ],
    stack: [
      { label: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS'] },
      { label: 'Motion & 3D', items: ['Framer Motion', 'GSAP', 'Three.js'] },
    ],
    github: 'https://github.com/keshavdhanuka098/royalthrottle',
    live: 'https://royallthrottle.netlify.app/',
  },
  {
    id: 'ai-spend-auditor',
    title: 'AI Spend Auditor',
    tagline: 'Audit engine for AI tool spending',
    description:
      'A SaaS landing page plus an interactive audit engine that benchmarks a team’s AI subscriptions, flags redundant seats and surfaces savings, with a live dashboard comparing current and optimized spend.',
    highlights: [
      'Precision audit engine with tool benchmarks',
      'Recharts dashboard: current vs optimized spend',
      'Audit history saved locally, one-click export',
    ],
    stack: [
      { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
      { label: 'Motion & Data', items: ['Framer Motion', 'Recharts', 'Lucide'] },
    ],
    github: 'https://github.com/keshavdhanuka098/ai-spend-auditor',
    live: 'https://ai-spend-auditor-gamma.vercel.app/',
  },
];
