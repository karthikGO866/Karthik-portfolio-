import { Github, Linkedin, Mail, Moon, Phone, Sparkles, Sun } from 'lucide-react';
import type { PublicProfile } from '../types/portfolio';

interface FooterProps {
  profile: PublicProfile;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({
  profile,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleReducedMotion,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-[#1E3150] bg-white/60 dark:bg-[#080F1E] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-heading text-base font-bold text-[#0B1426] dark:text-[#EAF0FB]">
              {profile.brand}
            </p>
            <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
              {profile.name} · {profile.location}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#475A77] dark:text-[#96A6BD]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#3478E5] dark:hover:text-[#22D3EE] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E3150] flex items-center justify-center text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] hover:border-[#3478E5] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E3150] flex items-center justify-center text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] hover:border-[#3478E5] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            {profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                aria-label="Call phone"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E3150] flex items-center justify-center text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] hover:border-[#3478E5] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1E3150] flex items-center justify-center text-[#475A77] dark:text-[#96A6BD] hover:text-[#3478E5] dark:hover:text-[#22D3EE] hover:border-[#3478E5] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-[#1E3150] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#475A77] dark:text-[#96A6BD]">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-[#0B1426] dark:hover:text-[#EAF0FB] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Switch to Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Switch to Dark</span>
                </>
              )}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onToggleReducedMotion}
              className="inline-flex items-center gap-1.5 hover:text-[#0B1426] dark:hover:text-[#EAF0FB] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{reducedMotion ? 'Enable Motion' : 'Reduce Motion'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
