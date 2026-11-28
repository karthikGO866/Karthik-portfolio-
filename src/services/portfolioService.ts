import { PROFILE } from '../data/profile';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SKILLS, type SkillItem } from '../data/skills';
import type { PublicEducation, PublicProfile } from '../types/portfolio';
import { downloadResumePdf } from '../utils/generateResumePdf';

export function getFallbackPublicData(): {
  profile: PublicProfile;
  education: PublicEducation;
  projects: ProjectItem[];
  skills: SkillItem[];
} {
  return {
    profile: {
      brand: PROFILE.brand,
      name: PROFILE.name,
      title: PROFILE.title,
      roles: PROFILE.roles,
      heroHeading: PROFILE.heroHeading,
      heroSubheading: PROFILE.heroSubheading,
      availabilityLabel: PROFILE.availabilityLabel,
      location: PROFILE.location,
      email: PROFILE.email,
      phone: PROFILE.phone,
      githubUsername: PROFILE.githubUsername,
      githubUrl: PROFILE.githubUrl,
      linkedinUrl: PROFILE.linkedinUrl,
      profilePhotoUrl: '',
      resumePdfUrl: '',
      aboutParagraphs: PROFILE.aboutParagraphs,
      currentlyLearning: PROFILE.currentlyLearning,
      roadmap: PROFILE.roadmap,
    },
    education: {
      degree: PROFILE.education.degree,
      cgpa: PROFILE.education.cgpa,
      status: PROFILE.education.status,
      highlights: PROFILE.education.highlights,
      certTitle: PROFILE.certification.title,
      certIssuer: PROFILE.certification.issuer,
      certFocus: PROFILE.certification.focus,
    },
    projects: PROJECTS,
    skills: SKILLS,
  };
}

export function triggerResumeDownload(
  profile?: PublicProfile | null,
  education?: PublicEducation | null,
  projects?: ProjectItem[],
  skills?: SkillItem[]
): void {
  downloadResumePdf({
    profile: profile || undefined,
    education: education || undefined,
    projects,
    skills,
  });
}
