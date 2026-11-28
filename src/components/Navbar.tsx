import { useState, useEffect } from 'react';
import { Download, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface NavbarProps {
  brand?: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onDownloadResume?: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar({
  brand = PROFILE.brand,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleReducedMotion,
  onDownloadResume = downloadResumePdf,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F4F7FC]/92 dark:bg-[#080F1E]/92 backdrop-blur-md border-b border-slate-200/80 dark:border-[#1E3150]'
          : 'bg-[#F4F7FC]/75 dark:bg-[#080F1E]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-heading text-lg font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E5] rounded-sm"
        >
          {brand}
        </a>

        {/* Desktop Navigation Links with Active Indication */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E5] rounded-sm ${
                  isActive
                    ? 'text-[#3478E5] dark:text-[#22D3EE]'
                    : 'text-[#475A77] dark:text-[#96A6BD] hover:text-[#0B1426] dark:hover:text-[#EAF0FB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-[#3478E5] dark:bg-[#22D3EE] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action: Download Resume + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#3478E5] hover:bg-[#2766CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76AAFF]"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-[#1E3150] bg-white/80 dark:bg-[#101B2D] text-[#0B1426] dark:text-[#EAF0FB] hover:border-[#3478E5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-white dark:bg-[#0D1628] border-b border-slate-200 dark:border-[#1E3150] px-4 py-5 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3478E5]/12 text-[#3478E5] dark:text-[#22D3EE]'
                        : 'text-[#1E2E4A] dark:text-[#EAF0FB] hover:bg-slate-100 dark:hover:bg-[#101B2D]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-[#1E3150] space-y-3">
              <button
                type="button"
                onClick={() => {
                  onDownloadResume();
                  setMobileOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-white bg-[#3478E5] hover:bg-[#2766CC] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-[#1E3150] text-xs font-medium text-[#1E2E4A] dark:text-[#EAF0FB]"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-[#22D3EE]" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#3478E5]" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onToggleReducedMotion}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-[#1E3150] text-xs font-medium text-[#1E2E4A] dark:text-[#EAF0FB]"
                >
                  <Sparkles className="w-4 h-4 text-[#3478E5] dark:text-[#22D3EE]" />
                  <span>{reducedMotion ? 'Motion: Off' : 'Motion: On'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
