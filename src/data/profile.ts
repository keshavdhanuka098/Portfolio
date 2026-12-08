export const profile = {
  name: 'Keshov Dhanuka',
  headline: 'Full Stack Developer | AI Applications | DSA',
  roles: ['Full Stack Developer', 'AI Applications', 'DSA'],
  academic: {
    degree: 'B.Tech Information Technology',
    year: '3rd Year | 5th Semester',
    graduation: 'Expected Graduation: 2028',
  },
  intro:
    'I build full-stack, AI-powered web applications end to end, from responsive React interfaces to secure Node.js and MongoDB back ends. I care about practical, production-oriented software, and I sharpen my problem-solving through DSA and hackathons.',
  summary:
    'Information Technology undergraduate building full-stack, AI-powered web applications end to end, from responsive React interfaces to secure Node.js and MongoDB back ends. Shipped production-deployed projects spanning career guidance, healthcare and fintech. Two-time hackathon finalist and national-level hackathon participant at IIT Kharagpur. Currently building AxiomZero, an AI-driven scientific discovery engine that chooses its own experiments to uncover hidden equations from noisy data (React + TypeScript front end, Python FastAPI back end). Actively strengthening DSA and seeking roles in product engineering, AI/ML and full-stack development.',
  cvUrl: '/Keshov_Dhanuka_CV.pdf',
} as const;

export const contact = {
  email: 'keshavdhanuka74@gmail.com',
  phone: { label: '+91-8420930585', href: 'tel:+918420930585' },
  github: { label: 'github.com/keshavdhanuka098', href: 'https://github.com/keshavdhanuka098' },
  linkedin: { label: 'linkedin.com/in/keshov-dhanuka', href: 'https://linkedin.com/in/keshov-dhanuka' },
  instagram: { label: 'instagram.com/keshav_dhanuka___', href: 'https://www.instagram.com/keshav_dhanuka___/' },
  location: 'Kolkata, West Bengal, India',
} as const;

export const navItems = [
  { id: 'story', label: 'Story' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
] as const;

export const sectionIds = ['home', ...navItems.map((n) => n.id)] as const;

export const learning = [
  {
    title: 'Competitive programming & DSA',
    text: 'Active competitive programmer focusing on Arrays, Trees, Graphs, Dynamic Programming and Greedy Algorithms.',
  },
  {
    title: 'Open source & GitHub',
    text: 'Open-source contributor on GitHub; maintains multiple full-stack projects with live deployments.',
  },
  {
    title: 'Hackathons & teamwork',
    text: 'Team collaborator across national and university-level hackathons: ideation, rapid prototyping and pitching under pressure.',
  },
] as const;
