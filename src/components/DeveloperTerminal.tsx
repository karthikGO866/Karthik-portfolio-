import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
  type FormEvent,
} from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import type { SkillCategory, SkillItem } from '../data/skills';
import type { PublicEducation, PublicProfile } from '../types/portfolio';

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'error';
  text: string;
}

const VALID_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
  'clear',
] as const;

type ValidCommand = (typeof VALID_COMMANDS)[number];

const SKILL_GROUPS: readonly SkillCategory[] = [
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Specialized',
] as const;

interface DeveloperTerminalProps {
  profile: PublicProfile;
  education: PublicEducation | null;
  projects: ProjectItem[];
  skills: SkillItem[];
}

export default function DeveloperTerminal({
  profile,
  education,
  projects,
  skills,
}: DeveloperTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      text: `Welcome to ${profile.name} interactive portfolio terminal. Type "help" or tap a command below.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runSafeCommand = (cmd: string): string | null => {
    const normalized = cmd.trim().toLowerCase();
    if (!normalized) return '';

    switch (normalized as ValidCommand) {
      case 'help':
        return 'Available commands: about, skills, projects, education, contact, clear.';
      case 'about':
        return [
          `${profile.name} — ${profile.title}`,
          `Location: ${profile.location}`,
          profile.heroSubheading,
        ].join('\n');
      case 'skills': {
        if (skills.length === 0) return 'No published skills listed.';
        const grouped = SKILL_GROUPS.map((cat) => {
          const items = skills
            .filter((s) => s.category === cat)
            .map((s) => (s.status ? `${s.name} (${s.status})` : s.name))
            .join(', ');
          return `${cat}: ${items || 'None'}`;
        });
        return grouped.join('\n');
      }
      case 'projects':
        if (projects.length === 0) return 'No published projects listed.';
        return projects
          .map(
            (p, i) =>
              `${i + 1}. ${p.title} (${p.status}) [${p.technologies.join(', ')}]\n   ${p.description}`
          )
          .join('\n\n');
      case 'education':
        if (!education) return 'Education record is currently unpublished.';
        return [
          `Degree: ${education.degree}`,
          `Status: ${education.status} | CGPA: ${education.cgpa}`,
          `Certification: ${education.certTitle} — ${education.certIssuer}`,
        ].join('\n');
      case 'contact':
        return [
          `Email: ${profile.email}`,
          `Phone: ${profile.phone}`,
          `GitHub: ${profile.githubUrl}`,
          ...(profile.linkedinUrl ? [`LinkedIn: ${profile.linkedinUrl}`] : []),
          `Location: ${profile.location}`,
        ].join('\n');
      case 'clear':
        return null;
      default:
        return `Command not recognized: "${normalized}". Type "help" to see available commands.`;
    }
  };

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (lower === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const result = runSafeCommand(trimmed);
    const isUnknown =
      !VALID_COMMANDS.includes(lower as ValidCommand) && trimmed.length > 0;

    setLines((prev) => [
      ...prev,
      {
        id: nextId.current++,
        type: 'input',
        text: `visitor@karthik.dev:~$ ${trimmed}`,
      },
      ...(result
        ? [
            {
              id: nextId.current++,
              type: isUnknown ? ('error' as const) : ('output' as const),
              text: result,
            },
          ]
        : []),
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = VALID_COMMANDS.find((cmd) => cmd.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <section
      id="terminal"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
            Interactive Terminal
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB] [text-wrap:balance]">
            Explore portfolio details from the command line
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-[#0B1424] text-[#EAF0FB] overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-[#1E3150] bg-[#080F1E] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#96A6BD]">
              <TerminalIcon className="w-4 h-4 text-[#22D3EE]" />
              <span>karthik-portfolio-cli</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {VALID_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="px-2.5 py-1 rounded-md border border-[#1E3150] bg-[#101B2D] hover:border-[#3478E5] text-[11px] font-mono text-[#EAF0FB] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 h-72 overflow-y-auto font-mono text-xs sm:text-sm space-y-3 cursor-text"
          >
            {lines.length === 0 && (
              <p className="text-[#96A6BD]">
                Terminal cleared. Type &ldquo;help&rdquo; to list commands.
              </p>
            )}
            {lines.map((line) => (
              <div
                key={line.id}
                className={
                  line.type === 'input'
                    ? 'text-[#22D3EE] font-medium'
                    : line.type === 'error'
                      ? 'text-amber-300 whitespace-pre-wrap leading-relaxed'
                      : 'text-[#EAF0FB]/90 whitespace-pre-wrap leading-relaxed'
                }
              >
                {line.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="px-4 sm:px-6 py-3.5 border-t border-[#1E3150] bg-[#080F1E]/90 flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <label
              htmlFor="cli-command-input"
              className="text-[#22D3EE] shrink-0"
            >
              visitor@karthik.dev:~$
            </label>
            <input
              ref={inputRef}
              id="cli-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help)"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-w-0 bg-transparent text-[#EAF0FB] placeholder:text-[#96A6BD]/60 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-md bg-[#3478E5] hover:bg-[#2766CC] text-white text-xs font-sans font-medium transition-colors shrink-0 cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
