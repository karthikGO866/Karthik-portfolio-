export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools'
  | 'Specialized';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  status?: 'Learning';
  summary: string;
}

export const SKILL_CATEGORIES: readonly ('All' | SkillCategory)[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Specialized',
] as const;

export const SKILLS: SkillItem[] = [
  {
    name: 'HTML5',
    category: 'Frontend',
    summary: 'Semantic document landmarks, accessible forms, and SEO-friendly markup.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    summary: 'Responsive Grid and Flexbox layouts, transitions, and cross-browser styling.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    summary: 'Modern ES6+ client logic, async API integration, and browser state handling.',
  },
  {
    name: 'React',
    category: 'Frontend',
    summary: 'Modular component architecture, custom hooks, and responsive single-page apps.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    summary: 'Utility-first UI systems, dual-theme styling, and mobile-first breakpoints.',
  },
  {
    name: 'Python',
    category: 'Backend',
    summary: 'Application logic, scripting, Flask web services, and OpenCV vision workflows.',
  },
  {
    name: 'Flask',
    category: 'Backend',
    summary: 'Python web routes, camera feed integration, and lightweight backend templates.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    status: 'Learning',
    summary: 'Server-side JavaScript runtime and Express API endpoints.',
  },
  {
    name: 'SQLite',
    category: 'Database',
    summary: 'Lightweight embedded relational storage for local applications.',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    status: 'Learning',
    summary: 'Relational schema design, SQL queries, and production data persistence.',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools',
    summary: 'Version control, commit workflows, repository management, and collaboration.',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    summary: 'Primary development environment with integrated terminal, linting, and debugging.',
  },
  {
    name: 'OpenCV',
    category: 'Specialized',
    summary: 'Webcam frame capture, face detection, and recognition workflow integration.',
  },
  {
    name: 'Three.js',
    category: 'Specialized',
    summary: 'Interactive browser 3D scenes, lighting, camera damping, and WebGL rendering.',
  },
];
