import { lazy, Suspense, useState, useEffect } from 'react';
import {
  ArrowDown,
  Code2,
  Download,
  FolderGit2,
  Github,
  Laptop,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { PublicEducation, PublicProfile } from '../types/portfolio';
import { getFallbackPublicData } from '../services/portfolioService';

const LazyThreeDScene = lazy(() => import('./ThreeDScene'));

interface HeroSectionProps {
  profile: PublicProfile;
  education: PublicEducation | null;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onDownloadResume: () => void;
}

function Static3DFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#3478E5]/15 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE] mb-3">
        <Laptop className="w-8 h-8" />
      </div>
      <p className="text-xs font-mono text-[#76AAFF]">
        Python · React · Three.js
      </p>
    </div>
  );
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'KG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function HeroSection({
  profile,
  education,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleReducedMotion,
  onDownloadResume,
}: HeroSectionProps) {
  const fallback = getFallbackPublicData();
  const roles =
    profile.roles.length > 0 ? profile.roles : fallback.profile.roles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState(roles[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [show3D, setShow3D] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [publicPhotoAvailable, setPublicPhotoAvailable] = useState(false);

  // Check /profile.jpg fallback if admin has not uploaded a custom profilePhotoUrl
  useEffect(() => {
    setPhotoFailed(false);
    if (profile.profilePhotoUrl) {
      setPublicPhotoAvailable(false);
      return;
    }
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setPublicPhotoAvailable(true);
    };
    img.onerror = () => {
      if (active) setPublicPhotoAvailable(false);
    };
    img.src = '/profile.jpg';
    return () => {
      active = false;
    };
  }, [profile.profilePhotoUrl]);

  useEffect(() => {
    const id = window.setTimeout(() => setShow3D(true), 120);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(roles[0] || '');
      return;
    }

    const safeIdx = roleIndex % roles.length;
    const currentRole = roles[safeIdx] || '';
    let timeoutId: number;

    if (!isDeleting && typedRole === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = typedRole.length + (isDeleting ? -1 : 1);
      timeoutId = window.setTimeout(
        () => setTypedRole(currentRole.slice(0, nextLength)),
        isDeleting ? 40 : 72
      );
    }

    return () => clearTimeout(timeoutId);
  }, [typedRole, isDeleting, roleIndex, reducedMotion, roles]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const activePhotoSrc =
    !photoFailed && profile.profilePhotoUrl
      ? profile.profilePhotoUrl
      : !photoFailed && publicPhotoAvailable
        ? '/profile.jpg'
        : null;

  return (
    <section
      id="home"
      className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden"
    >
      {/* Subtle coding-themed technical grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #3478E5 1px, transparent 1px), linear-gradient(to bottom, #3478E5 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[420px] rounded-full bg-[#3478E5]/10 dark:bg-[#22D3EE]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Recruiter-Focused Typography & Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability & Location Line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#475A77] dark:text-[#96A6BD]">
              <span className="inline-flex items-center gap-1.5 text-[#3478E5] dark:text-[#22D3EE]">
                <Code2 className="w-4 h-4 shrink-0" />
                <span>{profile.availabilityLabel}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{profile.location}</span>
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1] text-[#0B1426] dark:text-white [text-wrap:balance]">
                {profile.heroHeading}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#475A77] dark:text-[#96A6BD] max-w-2xl">
                {profile.heroSubheading}
              </p>
            </div>

            {/* Roles Display + Live Typing Highlight */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-medium text-[#1E2E4A] dark:text-[#EAF0FB]">
                {profile.title}
              </p>

              <p className="text-sm font-mono text-[#3478E5] dark:text-[#22D3EE] min-h-[1.35rem]">
                Focus: {typedRole}
                {!reducedMotion && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-4 ml-1 align-middle bg-[#3478E5] dark:bg-[#22D3EE] animate-pulse"
                  />
                )}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View My Projects</span>
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-[#0B1426] dark:text-[#EAF0FB] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E5]"
              >
                <Download className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-[#0B1426] dark:text-[#EAF0FB] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E5]"
              >
                <Mail className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                <span>Contact Me</span>
              </button>

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${profile.name} GitHub profile`}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5] text-[#0B1426] dark:text-[#EAF0FB] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E5]"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            {/* Experience Controls */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#475A77] dark:text-[#96A6BD]">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E3150] bg-white/80 dark:bg-[#101B2D]/80 hover:border-[#3478E5] text-[#1E2E4A] dark:text-[#EAF0FB] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>Dark Theme</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#3478E5]" />
                    <span>Light Theme</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E3150] bg-white/80 dark:bg-[#101B2D]/80 hover:border-[#3478E5] text-[#1E2E4A] dark:text-[#EAF0FB] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#3478E5] dark:text-[#22D3EE]" />
                <span>
                  {reducedMotion ? 'Reduced Motion: On' : 'Animations: Standard'}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Developer Scene + Recruiter Portrait Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Interactive 3D Laptop Viewport */}
            <div className="relative w-full h-[290px] sm:h-[320px] rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white/70 dark:bg-[#0D1628]/90 overflow-hidden shadow-lg">
              {show3D ? (
                <Suspense fallback={<Static3DFallback />}>
                  <LazyThreeDScene theme={theme} reducedMotion={reducedMotion} />
                </Suspense>
              ) : (
                <Static3DFallback />
              )}

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#475A77] dark:text-[#96A6BD]">
                <span>Interactive 3D Workspace</span>
                <span>{reducedMotion ? 'Static View' : 'Move / Drag'}</span>
              </div>
            </div>

            {/* Profile Card Rendering Uploaded Photo or Initials Placeholder */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-br from-[#3478E5] to-[#22D3EE] shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#080F1E] flex items-center justify-center">
                    {activePhotoSrc ? (
                      <img
                        src={activePhotoSrc}
                        alt={`Portrait of ${profile.name}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span
                        aria-label={`${profile.name} initials placeholder`}
                        className="font-heading text-lg font-bold text-[#EAF0FB]"
                      >
                        {getInitials(profile.name)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-[#0B1426] dark:text-[#EAF0FB] truncate">
                    {profile.name}
                  </p>
                  <p className="text-xs text-[#475A77] dark:text-[#96A6BD] truncate tabular-nums">
                    {education
                      ? `BSc Computer Science · CGPA ${education.cgpa}`
                      : profile.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 sm:mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll down to About section"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
