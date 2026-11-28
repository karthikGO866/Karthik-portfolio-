import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Github,
  Lightbulb,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import type { ProjectItem } from '../data/projects';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  projects?: ProjectItem[];
  githubUrl?: string;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectDetailModal({
  project,
  projects = [],
  githubUrl = PROFILE.githubUrl,
  reducedMotion,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const hasMultiple = projects.length > 1 && currentIndex >= 0;
  const prevProject = hasMultiple
    ? currentIndex > 0
      ? projects[currentIndex - 1]
      : projects[projects.length - 1]
    : null;
  const nextProject = hasMultiple
    ? currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects[0]
    : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040914]/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#0B1528] text-[#0B1426] dark:text-[#EAF0FB] shadow-2xl"
          >
            {/* Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-slate-200 dark:border-[#1E3150] bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-sm">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Projects</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E3150] text-[#475A77] dark:text-[#96A6BD] hover:text-[#0B1426] dark:hover:text-[#EAF0FB] hover:border-[#3478E5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#475A77] dark:text-[#96A6BD] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[#3478E5] dark:text-[#22D3EE]">
                    {project.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Status: {project.status}</span>
                </p>
                <h2
                  id="project-modal-title"
                  className="font-heading text-2xl sm:text-3xl font-bold tracking-tight"
                >
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#475A77] dark:text-[#96A6BD]">
                  {project.description}
                </p>
              </div>

              {/* 7. Screenshot / Visual Preview */}
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#1E3150] bg-[#080F1E]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover"
                />
              </div>

              {/* 1. Problem Being Addressed & 2. Project Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-heading text-base font-semibold">
                    1. Problem Being Addressed
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {project.problemAddressed}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading text-base font-semibold flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                    <span>2. Project Objective</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {project.objective}
                  </p>
                </div>
              </div>

              {/* 3. Technologies Used */}
              <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-[#1E3150]">
                <h3 className="font-heading text-base font-semibold">
                  3. Technologies Used
                </h3>
                <p className="text-sm font-mono text-[#3478E5] dark:text-[#22D3EE]">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              {/* 4. Features Implemented & Work in Progress */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#1E3150]">
                <h3 className="font-heading text-base font-semibold">
                  4. Features Implemented
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.featuresImplemented.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#475A77] dark:text-[#96A6BD]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE] mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {project.workInProgress.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-semibold text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Work in Progress</span>
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#475A77] dark:text-[#96A6BD]">
                      {project.workInProgress.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 5. Development Challenges & 6. Future Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-[#1E3150]">
                <div className="space-y-3">
                  <h3 className="font-heading text-base font-semibold flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                    <span>5. Development Challenges</span>
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {project.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3478E5] shrink-0"
                        />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-heading text-base font-semibold flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                    <span>6. Future Improvements</span>
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {project.futureImprovements.map((improvement) => (
                      <li key={improvement} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0"
                        />
                        <span>{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Links & Prev/Next Navigation */}
              <div className="pt-6 border-t border-slate-200 dark:border-[#1E3150] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {(project.githubRepoUrl || githubUrl) && (
                    <a
                      href={project.githubRepoUrl || githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>
                        {project.githubRepoUrl
                          ? 'View Repository'
                          : 'GitHub Profile'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#3478E5] text-[#3478E5] dark:text-[#22D3EE] text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#1E3150] text-xs sm:text-sm font-medium hover:border-[#3478E5] transition-colors cursor-pointer"
                  >
                    Back to Projects
                  </button>
                </div>

                {prevProject && nextProject && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-[#1E3150] text-xs font-medium hover:border-[#3478E5] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-[#1E3150] text-xs font-medium hover:border-[#3478E5] transition-colors cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
