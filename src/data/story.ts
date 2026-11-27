export interface StoryChapter {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  /** Tint applied to the 3D scene while this chapter is active (hex). */
  tint: number;
}

// Every statement here comes from the CV. No invented timeline, dates or metrics.
export const storyChapters: StoryChapter[] = [
  {
    id: 'learn',
    label: 'Foundation',
    title: 'It starts with fundamentals',
    text: 'An Information Technology undergraduate in the 3rd year of a B.Tech, strengthening core computer science through data structures and algorithms.',
    points: ['B.Tech Information Technology · Class of 2028', 'Arrays, Trees, Graphs, Dynamic Programming, Greedy', 'C, Python, JavaScript, TypeScript and SQL'],
    tint: 0x3b82f6,
  },
  {
    id: 'build',
    label: 'Building',
    title: 'Then I build things end to end',
    text: 'From responsive React interfaces to secure Node.js and MongoDB back ends, I turn ideas into working, deployed applications.',
    points: ['CareerPath AI: career guidance platform', 'Dermiscope: AI-assisted dermatology analysis', 'Stock Market Simulator: virtual trading with live charts'],
    tint: 0x6366f1,
  },
  {
    id: 'compete',
    label: 'Competing',
    title: 'And test it under pressure',
    text: 'Hackathons are where ideas meet deadlines. Ideation, rapid prototyping and pitching with a team.',
    points: ['Hackyard Build 2026 · IIT Guwahati · Finalist', 'Hackforge — SRIJAN 2026 · Jadavpur University · Finalist', 'National hackathon · IIT Kharagpur · Participant'],
    tint: 0x06b6d4,
  },
  {
    id: 'now',
    label: 'Now',
    title: 'Currently building what is next',
    text: 'Working on queue intelligence and scientific-discovery tooling while sharpening DSA and looking for product engineering, AI/ML and full-stack roles.',
    points: ['LineZero: predictive queue management platform (in progress)', 'AxiomZero: AI-driven scientific discovery engine (in progress)', 'Open to internships and collaboration'],
    tint: 0x10b981,
  },
];
