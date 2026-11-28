import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import type { PublicEducation, PublicProfile } from '../types/portfolio';

interface AnimatedStatProps {
  value: number;
  decimals: number;
  label: string;
  reducedMotion: boolean;
}

function AnimatedStat({
  value,
  decimals,
  label,
  reducedMotion,
}: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    const duration = 800;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, reducedMotion]);

  return (
    <div
      ref={ref}
      className="p-6 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] shadow-sm"
    >
      <div className="font-heading text-3xl sm:text-4xl font-bold text-[#3478E5] dark:text-[#22D3EE] tabular-nums">
        {displayValue.toFixed(decimals)}
      </div>
      <p className="mt-1.5 text-sm font-medium text-[#475A77] dark:text-[#96A6BD]">
        {label}
      </p>
    </div>
  );
}

interface AboutSectionProps {
  profile: PublicProfile;
  education: PublicEducation | null;
  projectCount: number;
  reducedMotion: boolean;
}

export default function AboutSection({
  profile,
  education,
  projectCount,
  reducedMotion,
}: AboutSectionProps) {
  const parsedCgpa = education ? Number.parseFloat(education.cgpa) : NaN;
  const stats = [
    ...(education && Number.isFinite(parsedCgpa)
      ? [{ label: 'BSc Computer Science CGPA', value: parsedCgpa, decimals: 2 }]
      : []),
    { label: 'Published Projects', value: projectCount, decimals: 0 },
    ...(education?.certTitle
      ? [{ label: `${education.certIssuer || 'Verified'} Certification`, value: 1, decimals: 0 }]
      : []),
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
                About Me
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
                Computer Science graduate focused on practical, maintainable software
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#475A77] dark:text-[#96A6BD]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {stats.map((stat) => (
                <AnimatedStat
                  key={stat.label}
                  value={stat.value}
                  decimals={stat.decimals}
                  label={stat.label}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D]">
              <h3 className="font-heading text-base font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                Profile Summary
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#475A77] dark:text-[#96A6BD]">Location</dt>
                  <dd className="font-medium text-[#0B1426] dark:text-[#EAF0FB] text-right">
                    {profile.location}
                  </dd>
                </div>
                {education && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#475A77] dark:text-[#96A6BD]">Degree</dt>
                    <dd className="font-medium text-[#0B1426] dark:text-[#EAF0FB] text-right">
                      {education.degree}
                    </dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#475A77] dark:text-[#96A6BD]">Availability</dt>
                  <dd className="font-medium text-[#3478E5] dark:text-[#22D3EE] text-right">
                    {profile.availabilityLabel}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
