import { Award, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import type { PublicEducation } from '../types/portfolio';

interface EducationSectionProps {
  education: PublicEducation;
  reducedMotion: boolean;
}

export default function EducationSection({
  education,
  reducedMotion,
}: EducationSectionProps) {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
            Education &amp; Certification
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB]">
            Academic foundation and verified training
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35 }}
            className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#3478E5]/10 dark:bg-[#3478E5]/15 flex items-center justify-center text-[#3478E5] dark:text-[#22D3EE] shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <p className="text-xs font-medium text-[#475A77] dark:text-[#96A6BD] tabular-nums">
                <span>{education.status}</span>
                <span aria-hidden="true"> · </span>
                <span className="text-[#3478E5] dark:text-[#22D3EE] font-semibold">
                  CGPA {education.cgpa}
                </span>
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                {education.degree}
              </h3>
              <ul className="space-y-2.5 pt-2 text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                {education.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3478E5] dark:bg-[#22D3EE] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.35, delay: reducedMotion ? 0 : 0.06 }}
            className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#3478E5]/10 dark:bg-[#3478E5]/15 flex items-center justify-center text-[#3478E5] dark:text-[#22D3EE] shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <p className="text-xs font-medium text-[#3478E5] dark:text-[#22D3EE]">
                Certification
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                {education.certTitle}
              </h3>
              <p className="text-sm font-medium text-[#1E2E4A] dark:text-[#EAF0FB]/90">
                Issued by {education.certIssuer}
              </p>
              <p className="pt-1 text-sm leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
                {education.certFocus}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
