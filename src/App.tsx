import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetailModal from './components/ProjectDetailModal';
import DeveloperTerminal from './components/DeveloperTerminal';
import GitHubSection from './components/GitHubSection';
import DeveloperDashboard from './components/DeveloperDashboard';
import EducationSection from './components/EducationSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ScrollProgressBar from './components/ScrollProgressBar';
import { useReducedMotionPreference } from './hooks/useReducedMotion';
import type { ProjectItem } from './data/projects';
import {
  getFallbackPublicData,
  triggerResumeDownload,
} from './services/portfolioService';

const THEME_KEY = 'karthik_theme';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const { reducedMotion, toggleReducedMotion } = useReducedMotionPreference();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const { profile, education, projects, skills } = getFallbackPublicData();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleDownloadResume = () =>
    triggerResumeDownload(profile, education, projects, skills);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#0B1426] dark:bg-[#080F1E] dark:text-[#EAF0FB] transition-colors duration-200 overflow-x-hidden">
        <ScrollProgressBar reducedMotion={reducedMotion} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3478E5] focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>

        <Navbar
          brand={profile.brand}
          theme={theme}
          onToggleTheme={toggleTheme}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={toggleReducedMotion}
          onDownloadResume={handleDownloadResume}
        />

        <main id="main-content" className="flex-1">
          <HeroSection
            profile={profile}
            education={education}
            theme={theme}
            onToggleTheme={toggleTheme}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={toggleReducedMotion}
            onDownloadResume={handleDownloadResume}
          />
          <AboutSection
            profile={profile}
            education={education}
            projectCount={projects.length}
            reducedMotion={reducedMotion}
          />
          <SkillsSection
            skills={skills}
            currentlyLearning={profile.currentlyLearning}
            reducedMotion={reducedMotion}
          />
          <ProjectsSection
            projects={projects}
            reducedMotion={reducedMotion}
            onSelectProject={setSelectedProject}
          />
          <GitHubSection
            githubUsername={profile.githubUsername}
            githubUrl={profile.githubUrl}
          />
          <DeveloperDashboard
            profile={profile}
            education={education}
            projects={projects}
            skills={skills}
          />
          <DeveloperTerminal
            profile={profile}
            education={education}
            projects={projects}
            skills={skills}
          />
          <EducationSection
            education={education}
            reducedMotion={reducedMotion}
          />
          <ResumeSection
            profile={profile}
            education={education}
            projects={projects}
            skills={skills}
            onDownloadResume={handleDownloadResume}
          />
          <ContactSection
            profile={profile}
            onDownloadResume={handleDownloadResume}
          />
        </main>

        <Footer
          profile={profile}
          theme={theme}
          onToggleTheme={toggleTheme}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={toggleReducedMotion}
        />

        <BackToTop reducedMotion={reducedMotion} />

        <ProjectDetailModal
          project={selectedProject}
          projects={projects}
          githubUrl={profile.githubUrl}
          reducedMotion={reducedMotion}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
