import { useState } from 'react';
import {
  PROJECT_FILTERS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/projects';
import ProjectCard from './ProjectCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({
  projects,
  reducedMotion,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>('All Projects');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
              Featured Projects
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
              Practical software across Python, web apps, and 3D graphics
            </h2>
          </div>

          {/* Project Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3478E5] text-white'
                      : 'text-[#475A77] dark:text-[#96A6BD] hover:text-[#0B1426] dark:hover:text-[#EAF0FB]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                reducedMotion={reducedMotion}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] text-center text-sm text-[#475A77] dark:text-[#96A6BD]">
            No published projects match this filter yet.
          </div>
        )}
      </div>
    </section>
  );
}
