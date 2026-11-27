export interface Project {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  github?: string;
  live?: string;
  status?: 'in-progress';
}

// Only links that are verifiably known are set. The CV shows Live/GitHub buttons for the
// three completed projects but does not include their URLs, so `github` / `live` are left
// undefined and the buttons are not rendered. Add the URLs here to enable them.
export const currentProject: Project = {
  id: 'linezero',
  title: 'LineZero',
  status: 'in-progress',
  description:
    'An intelligent queue management platform featuring predictive forecasting, a real-time digital twin and self-healing optimization to reduce waiting times and improve operational efficiency.',
  highlights: [
    'Predictive Queue Forecasting',
    'Interactive Queue Digital Twin',
    'Self-Healing Queue Optimization',
    'SLA & Customer Experience Intelligence',
  ],
  // Stack taken from the LineZero repository README (FastAPI + SimPy back end, React + TypeScript front end).
  tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'SimPy'],
  github: 'https://github.com/keshavdhanuka098/linezero',
};

export const projects: Project[] = [
  {
    id: 'careerpath-ai',
    title: 'CareerPath AI',
    description:
      'Full-stack AI career guidance platform that helps students and professionals find suitable career paths from their skills and interests.',
    highlights: [
      'Personalized career recommendations',
      'Salary insights',
      'Learning roadmaps',
      'Skill-gap analysis',
      'JWT authentication and admin panel',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT Auth', 'AI APIs'],
  },
  {
    id: 'dermiscope',
    title: 'Dermiscope',
    description:
      'AI-assisted dermatology analysis platform for skin condition awareness, with clear reporting in a responsive health-tech interface.',
    highlights: ['Multi-step skin image analysis workflow', 'AI API integration', 'Responsive health-tech interface'],
    tags: ['React', 'JavaScript', 'AI APIs', 'CSS'],
  },
  {
    id: 'stock-market-simulator',
    title: 'Stock Market Simulator',
    description:
      'Virtual stock trading simulator for practicing investment strategies without financial risk.',
    highlights: ['Simulated trading engine', 'Portfolio tracker', 'Interactive performance charts', 'Market visualizations'],
    tags: ['React', 'Chart.js', 'JavaScript'],
  },
];
