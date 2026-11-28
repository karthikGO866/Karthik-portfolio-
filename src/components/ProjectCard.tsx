import { useState } from 'react';
import { ArrowUpRight, Eye, Github, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  reducedMotion: boolean;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  index,
  reducedMotion,
  onSelect,
}: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.3,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      onHoverStart={() => !reducedMotion && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -6,
              boxShadow:
                '0 18px 40px -14px rgba(52, 120, 229, 0.32), 0 0 22px -6px rgba(34, 211, 238, 0.22)',
              transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
            }
      }
      className="relative group flex flex-col rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] overflow-hidden hover:border-[#3478E5]/70 dark:hover:border-[#22D3EE]/55 transition-colors"
    >
      {/* Subtle Framer Motion Glow Overlay */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: !reducedMotion && isHovered ? 1 : 0,
          scale: !reducedMotion && isHovered ? 1 : 0.96,
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3478E5]/10 via-[#22D3EE]/5 to-transparent"
      />
      {/* Project Screenshot Preview */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.title}`}
        className="relative aspect-video w-full overflow-hidden bg-[#0D1628] text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3478E5]"
      >
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#101B2D] to-[#080F1E] text-center">
            <Layers className="w-8 h-8 text-[#22D3EE] mb-2" />
            <span className="font-heading text-sm font-semibold text-[#EAF0FB]">
              {project.title}
            </span>
          </div>
        )}
      </button>

      {/* Card Content */}
      <div className="relative z-10 flex-1 p-6 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          {/* Unboxed Category + Development Status Metadata */}
          <p className="text-xs font-medium text-[#475A77] dark:text-[#96A6BD] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[#3478E5] dark:text-[#22D3EE]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
          </p>

          <h3 className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB] leading-snug">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
            {project.description}
          </p>

          {/* Main Implemented Features */}
          <ul className="space-y-1.5 pt-1 text-xs text-[#475A77] dark:text-[#96A6BD]">
            {project.featuresImplemented.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1 h-1 rounded-full bg-[#3478E5] dark:bg-[#22D3EE] shrink-0"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <p className="pt-2 text-xs font-mono text-[#1E2E4A] dark:text-[#EAF0FB]/90">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#1E3150] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3478E5] hover:bg-[#2766CC] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>

          <div className="flex items-center gap-3">
            {project.githubRepoUrl && (
              <a
                href={project.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repo</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#3478E5] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
