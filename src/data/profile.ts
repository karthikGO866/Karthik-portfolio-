export interface ProfileConfig {
  brand: string;
  name: string;
  title: string;
  roles: string[];
  heroHeading: string;
  heroSubheading: string;
  availabilityLabel: string;
  location: string;
  email: string;
  phone: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string | null;
  profileImagePath: string;
  aboutParagraphs: string[];
  education: {
    degree: string;
    cgpa: string;
    status: string;
    highlights: string[];
  };
  certification: {
    title: string;
    issuer: string;
    focus: string;
  };
  currentlyLearning: {
    topic: string;
    focus: string;
  }[];
  roadmap: {
    title: string;
    status: 'Completed' | 'In Progress' | 'Planned';
    description: string;
  }[];
}

export const PROFILE: ProfileConfig = {
  brand: 'KARTHIK.DEV',
  name: 'Karthik G. O.',
  title: 'Junior Software Developer | Python Developer | Frontend Developer',
  roles: ['Junior Software Developer', 'Python Developer', 'Frontend Developer'],
  heroHeading: 'Building Digital Experiences Through Code.',
  heroSubheading:
    "I'm Karthik G. O., a Computer Science graduate passionate about Python development, modern web technologies, and interactive applications.",
  availabilityLabel: 'Open to entry-level opportunities',
  location: 'Kudligi, Karnataka, India',
  email: 'karthikeya52584@gmail.com',
  phone: '+91 8660024064',
  githubUsername: 'karthikGO866',
  githubUrl: 'https://github.com/karthikGO866',
  // Leave null until a verified LinkedIn URL is provided
  linkedinUrl: null,
  // Place a profile.jpg inside /public/profile.jpg to display your photo automatically
  profileImagePath: '/profile.jpg',
  aboutParagraphs: [
    'I am a Bachelor of Science in Computer Science graduate from Kudligi, Karnataka with a CGPA of 7.87. My academic coursework built a solid foundation in programming fundamentals, data structures, relational databases, and software design.',
    'My development work spans Python backend and computer vision applications using Flask and OpenCV, responsive frontend web applications built with React and Tailwind CSS, and interactive 3D browser scenes powered by Three.js.',
    'I enjoy turning practical ideas into clean, working software and continuously strengthening my engineering toolkit across backend APIs, databases, and accessible web interfaces as I pursue entry-level software developer opportunities.',
  ],
  education: {
    degree: 'Bachelor of Science in Computer Science',
    cgpa: '7.87',
    status: 'Graduated',
    highlights: [
      'Core academic grounding in Data Structures, Algorithms, Database Management Systems, and Object-Oriented Programming.',
      'Applied computer science concepts through practical projects across Python computer vision, browser storage apps, and WebGL 3D graphics.',
    ],
  },
  certification: {
    title: 'Python Programming Certificate',
    issuer: 'REVA University',
    focus:
      'Core Python syntax, functions, object-oriented programming, file handling, and structured problem solving.',
  },
  currentlyLearning: [
    {
      topic: 'Node.js & Express APIs',
      focus: 'Building RESTful backend services, request validation, and server-side routing in JavaScript/TypeScript.',
    },
    {
      topic: 'PostgreSQL',
      focus: 'Relational schema modeling, SQL indexing, and integrating structured databases with web applications.',
    },
    {
      topic: 'Testing & Deployment Workflows',
      focus: 'Automated form and UI verification, responsive accessibility checks, and CI/CD hosting workflows.',
    },
  ],
  roadmap: [
    {
      title: 'BSc Computer Science & Python Certification',
      status: 'Completed',
      description: 'Graduated with 7.87 CGPA and completed Python Programming certification from REVA University.',
    },
    {
      title: 'Portfolio Projects (Computer Vision, Study App, 3D Simulator)',
      status: 'Completed',
      description: 'Built core applications across Flask/OpenCV, React/IndexedDB, and Three.js with ongoing refinements.',
    },
    {
      title: 'Full-Stack Backend Depth (Node.js & PostgreSQL)',
      status: 'In Progress',
      description: 'Expanding backend API architecture, relational database modeling, and cloud deployment experience.',
    },
    {
      title: 'Entry-Level Software Developer Role',
      status: 'Planned',
      description: 'Seeking an engineering team where I can contribute to production software and learn from senior engineers.',
    },
  ],
};
