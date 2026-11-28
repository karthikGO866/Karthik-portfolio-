import { jsPDF } from 'jspdf';
import { PROFILE } from '../data/profile';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/skills';
import type { PublicEducation, PublicProfile } from '../types/portfolio';

export interface ResumePdfOptions {
  profile?: PublicProfile;
  education?: PublicEducation;
  projects?: ProjectItem[];
  skills?: SkillItem[];
}

export function downloadResumePdf(options: ResumePdfOptions = {}): void {
  const activeProfile = options.profile || {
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
  };

  const activeEducation = options.education || {
    degree: PROFILE.education.degree,
    cgpa: PROFILE.education.cgpa,
    status: PROFILE.education.status,
    highlights: PROFILE.education.highlights,
    certTitle: PROFILE.certification.title,
    certIssuer: PROFILE.certification.issuer,
    certFocus: PROFILE.certification.focus,
  };

  const activeProjects = options.projects ?? PROJECTS;
  const activeSkills = options.skills ?? SKILLS;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(12, 23, 43);
  doc.text(activeProfile.name, marginX, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(37, 99, 235);
  doc.text(activeProfile.title, marginX, y);
  y += 16;

  doc.setFontSize(9.5);
  doc.setTextColor(75, 94, 122);
  doc.text(
    `${activeProfile.location}  |  ${activeProfile.email}  |  ${activeProfile.phone}`,
    marginX,
    y
  );
  y += 13;
  const linkParts = [`GitHub: ${activeProfile.githubUrl}`];
  if (activeProfile.linkedinUrl) {
    linkParts.push(`LinkedIn: ${activeProfile.linkedinUrl}`);
  }
  doc.text(linkParts.join('  |  '), marginX, y);
  y += 16;

  doc.setDrawColor(210, 220, 235);
  doc.setLineWidth(1);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 20;

  const addSectionHeading = (title: string) => {
    ensureSpace(36);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(12, 23, 43);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(1.2);
    doc.line(marginX, y, marginX + 42, y);
    y += 15;
  };

  // Summary
  addSectionHeading('Profile Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 54, 78);
  const summaryLines = doc.splitTextToSize(
    activeProfile.heroSubheading,
    contentWidth
  );
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 14 + 14;

  // Education
  addSectionHeading('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(12, 23, 43);
  doc.text(activeEducation.degree, marginX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(37, 99, 235);
  doc.text(
    `${activeEducation.status}  |  CGPA: ${activeEducation.cgpa}`,
    pageWidth - marginX,
    y,
    { align: 'right' }
  );
  y += 15;
  doc.setTextColor(60, 74, 98);
  doc.setFontSize(9.5);
  for (const item of activeEducation.highlights) {
    const lines = doc.splitTextToSize(`• ${item}`, contentWidth - 8);
    ensureSpace(lines.length * 13);
    doc.text(lines, marginX + 6, y);
    y += lines.length * 13 + 3;
  }
  y += 10;

  // Technical Skills
  addSectionHeading('Technical Skills');
  const categories: SkillCategory[] = [
    'Frontend',
    'Backend',
    'Database',
    'Tools',
    'Specialized',
  ];

  for (const cat of categories) {
    const items = activeSkills
      .filter((s) => s.category === cat)
      .map((s) => (s.status ? `${s.name} (${s.status})` : s.name));
    if (items.length === 0) continue;
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(12, 23, 43);
    doc.text(`${cat}:`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(50, 64, 88);
    const lines = doc.splitTextToSize(items.join(', '), contentWidth - 95);
    doc.text(lines, marginX + 95, y);
    y += Math.max(15, lines.length * 13 + 3);
  }
  y += 10;

  // Featured Projects
  addSectionHeading('Featured Projects');
  for (const project of activeProjects) {
    ensureSpace(72);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(12, 23, 43);
    doc.text(`${project.title} (${project.status})`, marginX, y);
    y += 13;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text(`Technologies: ${project.technologies.join(', ')}`, marginX, y);
    y += 13;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(50, 64, 88);
    const overviewLines = doc.splitTextToSize(
      project.description,
      contentWidth
    );
    doc.text(overviewLines, marginX, y);
    y += overviewLines.length * 13 + 4;

    for (const feat of project.featuresImplemented.slice(0, 3)) {
      const featLines = doc.splitTextToSize(`• ${feat}`, contentWidth - 8);
      ensureSpace(featLines.length * 12.5);
      doc.text(featLines, marginX + 6, y);
      y += featLines.length * 12.5 + 2;
    }
    y += 10;
  }

  // Certification
  addSectionHeading('Certification');
  ensureSpace(34);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(12, 23, 43);
  doc.text(
    `${activeEducation.certTitle} — ${activeEducation.certIssuer}`,
    marginX,
    y
  );
  y += 13;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(60, 74, 98);
  const certLines = doc.splitTextToSize(
    activeEducation.certFocus,
    contentWidth
  );
  doc.text(certLines, marginX, y);

  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Karthik_GO_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
