// Backwards-compatible barrel re-exporting from centralized data modules
export { PROFILE } from './profile';
export { SKILLS, SKILL_CATEGORIES, type SkillItem, type SkillCategory } from './skills';
export {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectItem,
  type ProjectFilterCategory,
} from './projects';

import { PROFILE } from './profile';

export const PERSONAL_INFO = {
  name: PROFILE.name,
  brand: PROFILE.brand,
  title: PROFILE.title,
  location: PROFILE.location,
  email: PROFILE.email,
  phone: PROFILE.phone,
  githubUsername: PROFILE.githubUsername,
  githubUrl: PROFILE.githubUrl,
  statement: PROFILE.heroSubheading,
  typingRoles: PROFILE.roles,
};

export const ABOUT_PARAGRAPHS = PROFILE.aboutParagraphs;
export const EDUCATION = PROFILE.education;
export const CERTIFICATION = PROFILE.certification;
export const PROFILE_STATS = [
  { label: 'BSc Computer Science CGPA', value: 7.87, decimals: 2 },
  { label: 'Featured Projects', value: 3, decimals: 0 },
  { label: 'Python Certification', value: 1, decimals: 0 },
] as const;
