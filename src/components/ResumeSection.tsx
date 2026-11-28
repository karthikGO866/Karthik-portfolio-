import { Download, ExternalLink, FileText, Printer } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import type { SkillCategory, SkillItem } from '../data/skills';
import type { PublicEducation, PublicProfile } from '../types/portfolio';

const SKILL_GROUPS: readonly SkillCategory[] = [
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Specialized',
] as const;

interface ResumeSectionProps {
  profile: PublicProfile;
  education: PublicEducation | null;
  projects: ProjectItem[];
  skills: SkillItem[];
  onDownloadResume: () => void;
}

export default function ResumeSection({
  profile,
  education,
  projects,
  skills,
  onDownloadResume,
}: ResumeSectionProps) {
  return (
    <section
      id="resume"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
              Resume Center
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB]">
              Preview &amp; download PDF resume
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>

            {profile.resumePdfUrl && (
              <a
                href={profile.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                <span>View Uploaded PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
              <span>Print</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="pb-6 border-b border-slate-200 dark:border-[#1E3150] flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#3478E5] dark:text-[#22D3EE] mb-1">
                <FileText className="w-3.5 h-3.5" />
                <span>Resume Preview</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                {profile.name}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#475A77] dark:text-[#96A6BD]">
                {profile.title}
              </p>
            </div>

            <div className="text-xs sm:text-sm text-[#475A77] dark:text-[#96A6BD] space-y-1 md:text-right">
              <p>{profile.location}</p>
              <p>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors"
                >
                  {profile.email}
                </a>
              </p>
              <p>{profile.phone}</p>
              <p>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3478E5] dark:text-[#22D3EE] hover:underline"
                >
                  github.com/{profile.githubUsername}
                </a>
              </p>
              {profile.linkedinUrl && (
                <p>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3478E5] dark:text-[#22D3EE] hover:underline"
                  >
                    LinkedIn Profile
                  </a>
                </p>
              )}
            </div>
          </div>

          {education && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-200 dark:border-[#1E3150]">
              <div className="space-y-1.5">
                <h4 className="font-heading text-sm font-semibold text-[#3478E5] dark:text-[#22D3EE]">
                  Education
                </h4>
                <p className="font-heading text-base font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                  {education.degree}
                </p>
                <p className="text-sm text-[#475A77] dark:text-[#96A6BD] tabular-nums">
                  Status: {education.status} · CGPA: {education.cgpa}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-heading text-sm font-semibold text-[#3478E5] dark:text-[#22D3EE]">
                  Certification
                </h4>
                <p className="font-heading text-base font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                  {education.certTitle}
                </p>
                <p className="text-sm text-[#475A77] dark:text-[#96A6BD]">
                  {education.certIssuer}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-[#1E3150]">
            <h4 className="font-heading text-sm font-semibold text-[#3478E5] dark:text-[#22D3EE]">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {SKILL_GROUPS.map((cat) => {
                const items = skills
                  .filter((s) => s.category === cat)
                  .map((s) => (s.status ? `${s.name} (${s.status})` : s.name));
                if (items.length === 0) return null;
                return (
                  <div key={cat} className="space-y-0.5">
                    <span className="font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                      {cat}:{' '}
                    </span>
                    <span className="text-[#475A77] dark:text-[#96A6BD]">
                      {items.join(', ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold text-[#3478E5] dark:text-[#22D3EE]">
              Featured Projects
            </h4>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="font-heading text-base font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                      {project.title}
                    </h5>
                    <span className="text-xs font-mono text-[#3478E5] dark:text-[#22D3EE]">
                      {project.technologies.join(' · ')}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
