import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  FolderGit2,
  Github,
  GraduationCap,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import type { SkillCategory, SkillItem } from '../data/skills';
import { useGitHubData } from '../hooks/useGitHubData';
import type { PublicEducation, PublicProfile } from '../types/portfolio';

const SKILL_GROUPS: readonly SkillCategory[] = [
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Specialized',
] as const;

interface DeveloperDashboardProps {
  profile: PublicProfile;
  education: PublicEducation | null;
  projects: ProjectItem[];
  skills: SkillItem[];
}

export default function DeveloperDashboard({
  profile,
  education,
  projects,
  skills,
}: DeveloperDashboardProps) {
  const {
    profile: ghProfile,
    loading,
    error,
  } = useGitHubData(profile.githubUsername);

  const repoDisplay = loading
    ? 'Loading...'
    : error || !ghProfile
      ? 'Check GitHub'
      : String(ghProfile.public_repos);

  return (
    <section
      id="dashboard"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
              Developer Dashboard
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
              Verified academic record, technical stack, and engineering roadmap
            </h2>
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-xs font-medium text-[#0B1426] dark:text-[#EAF0FB] transition-colors self-start sm:self-auto"
          >
            <Github className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
            <span>@{profile.githubUsername}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Verified Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {education && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#475A77] dark:text-[#96A6BD]">
                <span>Education</span>
                <GraduationCap className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
              </div>
              <p className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB] tabular-nums">
                CGPA {education.cgpa}
              </p>
              <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                {education.degree}
              </p>
            </div>
          )}

          {education && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#475A77] dark:text-[#96A6BD]">
                <span>Certification</span>
                <Award className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
              </div>
              <p className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB] leading-snug">
                {education.certTitle}
              </p>
              <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                {education.certIssuer}
              </p>
            </div>
          )}

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#475A77] dark:text-[#96A6BD]">
              <span>Published Projects</span>
              <FolderGit2 className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
            </div>
            <p className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB] tabular-nums">
              {projects.length}
            </p>
            <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
              Python, Web &amp; 3D Builds
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#475A77] dark:text-[#96A6BD]">
              <span>Public GitHub Repos</span>
              <Github className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
            </div>
            <p className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB] tabular-nums">
              {repoDisplay}
            </p>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#3478E5] dark:text-[#22D3EE] hover:underline"
            >
              <span>github.com/{profile.githubUsername}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Categorized Technical Stack & Project Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Skill Categories Matrix */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5">
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                Technical Stack Overview
              </h3>
              <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                Organized by domain with learning technologies labeled clearly.
              </p>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-[#1E3150]">
              {SKILL_GROUPS.map((group) => {
                const groupSkills = skills.filter((s) => s.category === group);
                return (
                  <div
                    key={group}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#475A77] dark:text-[#96A6BD] w-28 shrink-0">
                      {group}
                    </span>
                    <div className="flex-1 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                      {groupSkills.length > 0 ? (
                        groupSkills.map((skill) => (
                          <span
                            key={skill.name}
                            className="text-[#0B1426] dark:text-[#EAF0FB] font-medium"
                          >
                            {skill.name}
                            {skill.status && (
                              <span className="ml-1 text-xs font-normal text-[#3478E5] dark:text-[#22D3EE]">
                                ({skill.status})
                              </span>
                            )}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-[#96A6BD]">None listed</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Project Completion & Development Roadmap */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5">
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                Project Status &amp; Roadmap
              </h3>
              <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                Honest status across published portfolio builds and learning milestones.
              </p>
            </div>

            <div className="space-y-3">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1E3150] bg-[#F8FAFD] dark:bg-[#080F1E]/70 flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                      {proj.title}
                    </p>
                    <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                      {proj.categoryLabel}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                      proj.status === 'Completed'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#3478E5] dark:text-[#22D3EE]'
                    }`}
                  >
                    {proj.status === 'Completed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    <span>{proj.status}</span>
                  </span>
                </div>
              ))}
            </div>

            {profile.roadmap.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-[#1E3150] space-y-2.5">
                <p className="text-xs font-semibold text-[#475A77] dark:text-[#96A6BD]">
                  Development Roadmap
                </p>
                <ul className="space-y-2 text-xs text-[#475A77] dark:text-[#96A6BD]">
                  {profile.roadmap.map((step) => (
                    <li
                      key={step.title}
                      className="flex items-start justify-between gap-3"
                    >
                      <span className="text-[#0B1426] dark:text-[#EAF0FB] font-medium">
                        {step.title}
                      </span>
                      <span className="text-[#3478E5] dark:text-[#22D3EE] shrink-0">
                        {step.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
