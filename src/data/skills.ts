export type SkillIcon = 'code' | 'layout' | 'globe' | 'server' | 'network' | 'database' | 'wrench';

export interface SkillCategory {
  title: string;
  icon: SkillIcon;
  items: string[];
}

// Source of truth: CV. Nothing is rated or ranked; these are the technologies used.
export const skillCategories: SkillCategory[] = [
  { title: 'Programming Languages', icon: 'code', items: ['C', 'JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL'] },
  {
    title: 'Frontend Development',
    icon: 'layout',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Flexbox & Grid', 'Responsive Design', 'Chart.js', 'Three.js'],
  },
  { title: 'DOM & Browser', icon: 'globe', items: ['DOM Manipulation', 'Event Handling', 'Fetch API'] },
  {
    title: 'Backend Development',
    icon: 'server',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'Mongoose',
      'JWT Authentication',
      'Middleware',
      'CRUD Operations',
      'MVC Architecture',
      'API Integration',
    ],
  },
  {
    title: 'Data Structures & Algorithms',
    icon: 'network',
    items: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Greedy Algorithms', 'Recursion'],
  },
  { title: 'Database', icon: 'database', items: ['MySQL', 'MongoDB', 'DBMS', 'Normalization'] },
  {
    title: 'Tools & Deployment',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Postman', 'Netlify', 'Vercel', 'Render', 'VS Code'],
  },
];
