import faceAttendanceImg from '../assets/images/project_face_attendance_1794669337227.jpg';
import myProgressImg from '../assets/images/project_my_progress_1794669337134.jpg';
import driveCityImg from '../assets/images/project_drive_city_1794669337545.jpg';

export type ProjectFilterCategory =
  | 'All Projects'
  | 'Python'
  | 'Web Development'
  | '3D Projects';

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: 'Python Applications' | 'Web Applications' | '3D / Interactive Projects';
  filterGroup: Exclude<ProjectFilterCategory, 'All Projects'>;
  status: 'Completed' | 'Active / Iterating';
  image: string;
  imageAlt: string;
  description: string;
  problemAddressed: string;
  objective: string;
  technologies: string[];
  featuresImplemented: string[];
  workInProgress: string[];
  challenges: string[];
  futureImprovements: string[];
  githubRepoUrl?: string;
  liveDemoUrl?: string;
}

export const PROJECT_FILTERS: readonly ProjectFilterCategory[] = [
  'All Projects',
  'Python',
  'Web Development',
  '3D Projects',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'face-recognition-attendance',
    title: 'Face Recognition Attendance System',
    categoryLabel: 'Python Applications',
    filterGroup: 'Python',
    status: 'Completed',
    image: faceAttendanceImg,
    imageAlt:
      'Face Recognition Attendance System preview showing webcam face detection bounding box, attendance log table, and CSV export workflow',
    description:
      'A camera-based face recognition attendance application built with Python, Flask, and OpenCV that detects registered faces and records structured attendance logs with CSV export.',
    problemAddressed:
      'Manual paper attendance sheets and roll calls are slow, repetitive, and prone to human transcription mistakes.',
    objective:
      'Automate attendance capture from a live webcam stream through a clean Flask web interface and export clean CSV records.',
    technologies: ['Python', 'Flask', 'OpenCV', 'HTML', 'CSS'],
    featuresImplemented: [
      'Real-time face detection from live camera stream',
      'Face recognition workflow matching registered profiles',
      'Attendance record logging with timestamps',
      'Structured attendance view in HTML/CSS',
      'CSV export for spreadsheet reporting',
    ],
    workInProgress: [],
    challenges: [
      'Maintaining steady detection accuracy under changing indoor lighting conditions.',
      'Avoiding duplicate attendance entries while a user stays visible in consecutive camera frames.',
    ],
    futureImprovements: [
      'Add liveness checks to prevent photo-based spoofing.',
      'Connect attendance logs to a relational PostgreSQL database with multi-class filtering.',
    ],
  },
  {
    id: 'my-progress-pwa',
    title: 'My Progress — Student Management PWA',
    categoryLabel: 'Web Applications',
    filterGroup: 'Web Development',
    status: 'Active / Iterating',
    image: myProgressImg,
    imageAlt:
      'My Progress student management application preview showing dashboard, weekly calendar, daily tasks, and study progress bars',
    description:
      'A personal study management web application built with React, Vite, Tailwind CSS, IndexedDB, and Dexie.js featuring a student dashboard, tasks, calendar, study planning, and progress tracking.',
    problemAddressed:
      'Students often split schedules, checklists, and study targets across disconnected notes and apps, making daily progress hard to review.',
    objective:
      'Provide a unified, responsive personal workspace in the browser backed by IndexedDB via Dexie.js for structured local persistence.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'IndexedDB', 'Dexie.js'],
    featuresImplemented: [
      'Student overview dashboard summarizing active study priorities',
      'Daily task management with local IndexedDB persistence',
      'Calendar view for scheduling upcoming study sessions',
      'Study planner organized by subject and goals',
      'Progress tracking visualizations across subjects',
    ],
    workInProgress: [
      'Service worker caching and full offline PWA installability verification',
    ],
    challenges: [
      'Keeping dashboard summary metrics synchronized immediately with IndexedDB updates through Dexie.js.',
      'Designing a calendar and planner interface that remains legible on compact mobile screens.',
    ],
    futureImprovements: [
      'Complete service worker registration for full offline installable PWA support.',
      'Add optional export/import backup of local IndexedDB study data.',
    ],
  },
  {
    id: 'drive-city-3d',
    title: 'Drive City — 3D Driving Simulator',
    categoryLabel: '3D / Interactive Projects',
    filterGroup: '3D Projects',
    status: 'Active / Iterating',
    image: driveCityImg,
    imageAlt:
      'Drive City 3D Driving Simulator preview showing a blue car on an illuminated city road surrounded by buildings',
    description:
      'A browser-based 3D driving simulator created with Three.js, JavaScript, and React featuring an interactive city road environment, vehicle controls, and follow camera movement.',
    problemAddressed:
      'Delivering an interactive 3D driving scene directly in web browsers without heavy installs requires balanced geometry and smooth camera damping.',
    objective:
      'Build an accessible WebGL driving sandbox in React and Three.js with responsive steering and camera tracking.',
    technologies: ['Three.js', 'JavaScript', 'React'],
    featuresImplemented: [
      '3D city road and building environment rendered in WebGL',
      'Interactive vehicle acceleration, braking, and steering controls',
      'Smooth follow camera tracking vehicle direction',
      'Responsive viewport scaling across desktop and mobile browsers',
    ],
    workInProgress: [
      'Traffic AI vehicles and expanded intersection rules',
      'Enhanced mobile touch steering HUD refinements',
    ],
    challenges: [
      'Smoothing camera follow interpolation during sharp turns without visual jitter.',
      'Keeping scene geometry lightweight for reliable rendering on mid-range mobile devices.',
    ],
    futureImprovements: [
      'Add basic autonomous traffic cars and collision boundaries.',
      'Introduce selectable camera angles and day/night lighting toggles.',
    ],
  },
];
