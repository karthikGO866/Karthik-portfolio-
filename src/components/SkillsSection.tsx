import { useState } from 'react';
import {
  BookOpen,
  Box,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Palette,
  Server,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, type SkillItem } from '../data/skills';
import type { LearningTopic } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  currentlyLearning: LearningTopic[];
  reducedMotion: boolean;
}

function getSkillIcon(name: string, category: SkillItem['category']) {
  const lower = name.toLowerCase();
  if (lower.includes('python') || lower.includes('javascript')) return Code2;
  if (lower.includes('html') || lower.includes('css')) return FileCode2;
  if (lower === 'react') return Layers;
  if (lower.includes('tailwind')) return Palette;
  if (lower.includes('flask') || lower.includes('node')) return Server;
  if (lower.includes('sql')) return Database;
  if (lower.includes('opencv')) return Cpu;
  if (lower.includes('three')) return Box;
  if (lower.includes('git')) return GitBranch;
  if (lower.includes('vs code')) return Terminal;
  if (category === 'Frontend') return Code2;
  return Code2;
}

export default function SkillsSection({
  skills,
  currentlyLearning,
  reducedMotion,
}: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SKILL_CATEGORIES)[number]>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const visibleSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
              Technical Skills
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
              Languages, frameworks, databases, and specialized tools
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] self-start lg:self-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3478E5] text-white'
                      : 'text-[#475A77] dark:text-[#96A6BD] hover:text-[#0B1426] dark:hover:text-[#EAF0FB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Cards Grid */}
        {visibleSkills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleSkills.map((skill, idx) => {
              const Icon = getSkillIcon(skill.name, skill.category);
              const isHovered = hoveredSkill === skill.name;
              return (
                <motion.article
                  key={skill.name}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.25,
                    delay: reducedMotion ? 0 : Math.min(idx * 0.025, 0.18),
                  }}
                  onHoverStart={() => !reducedMotion && setHoveredSkill(skill.name)}
                  onHoverEnd={() =>
                    setHoveredSkill((prev) => (prev === skill.name ? null : prev))
                  }
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -4,
                          boxShadow:
                            '0 14px 32px -12px rgba(52, 120, 229, 0.28), 0 0 18px -6px rgba(34, 211, 238, 0.2)',
                          transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                        }
                  }
                  className="relative overflow-hidden p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5]/65 dark:hover:border-[#22D3EE]/50 transition-colors"
                >
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      opacity: !reducedMotion && isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3478E5]/10 via-[#22D3EE]/5 to-transparent"
                  />

                  <div className="relative z-10 flex items-center gap-3">
                    <motion.div
                      animate={
                        !reducedMotion && isHovered
                          ? { scale: 1.06 }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="w-10 h-10 rounded-xl bg-[#3478E5]/10 dark:bg-[#3478E5]/15 flex items-center justify-center text-[#3478E5] dark:text-[#22D3EE] shrink-0"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                        <span>{skill.category}</span>
                        {skill.status && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="text-[#3478E5] dark:text-[#22D3EE] font-medium">
                              {skill.status}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {skill.summary}
                  </p>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] text-center text-sm text-[#475A77] dark:text-[#96A6BD]">
            No published skills in this category yet.
          </div>
        )}

        {/* Currently Learning Section */}
        {currentlyLearning.length > 0 && (
          <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-4">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-[#3478E5] dark:text-[#22D3EE]" />
              <h3 className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                Currently Learning
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              {currentlyLearning.map((item) => (
                <div key={item.topic} className="space-y-1.5">
                  <h4 className="font-heading text-sm font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                    {item.topic}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
