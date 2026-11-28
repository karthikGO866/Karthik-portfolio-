export interface LearningTopic {
  topic: string;
  focus: string;
}

export interface RoadmapStep {
  title: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  description: string;
}

export interface PublicProfile {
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
  profilePhotoUrl: string;
  resumePdfUrl: string;
  aboutParagraphs: string[];
  currentlyLearning: LearningTopic[];
  roadmap: RoadmapStep[];
}

export interface PublicEducation {
  degree: string;
  cgpa: string;
  status: string;
  highlights: string[];
  certTitle: string;
  certIssuer: string;
  certFocus: string;
}
