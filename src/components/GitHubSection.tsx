import {
  AlertCircle,
  ArrowUpRight,
  GitBranch,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { useGitHubData } from '../hooks/useGitHubData';

interface GitHubSectionProps {
  githubUsername: string;
  githubUrl: string;
}

export default function GitHubSection({
  githubUsername,
  githubUrl,
}: GitHubSectionProps) {
  const { profile, repos, loading, error, fromCache, refresh } =
    useGitHubData(githubUsername);

  return (
    <section
      id="github"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-[#1E3150]/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#3478E5] dark:text-[#22D3EE]">
              GitHub Integration
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1426] dark:text-[#EAF0FB]">
              Public repositories &amp; GitHub profile
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] text-xs font-medium hover:border-[#3478E5] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
              />
              <span>{fromCache ? 'Refresh Live' : 'Refresh'}</span>
            </button>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3478E5] hover:bg-[#2766CC] text-white text-xs font-medium transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div
            aria-live="polite"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-40 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white/60 dark:bg-[#101B2D]/60 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Graceful Fallback on API Error or Rate Limit */}
        {!loading && error && (
          <div className="p-6 rounded-2xl border border-amber-500/40 bg-amber-500/5 dark:bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#0B1426] dark:text-[#EAF0FB]">
                  GitHub API currently unavailable
                </p>
                <p className="text-sm text-[#475A77] dark:text-[#96A6BD]">
                  {error}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={refresh}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#1E3150] text-xs font-medium hover:border-[#3478E5] transition-colors cursor-pointer"
              >
                Retry
              </button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3478E5] text-white text-xs font-medium hover:bg-[#2766CC] transition-colors"
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Profile Summary Card + Public Repositories */}
        {!loading && !error && profile && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full border border-[#3478E5]/40 object-cover shrink-0"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                    {profile.name || profile.login}
                  </h3>
                  <p className="text-xs font-mono text-[#3478E5] dark:text-[#22D3EE]">
                    @{profile.login}
                  </p>
                  {profile.bio && (
                    <p className="mt-1 text-sm text-[#475A77] dark:text-[#96A6BD]">
                      {profile.bio}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm tabular-nums">
                <div>
                  <div className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                    {profile.public_repos}
                  </div>
                  <div className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                    Public Repos
                  </div>
                </div>
                <div>
                  <div className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                    {profile.followers}
                  </div>
                  <div className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                    Followers
                  </div>
                </div>
                <div>
                  <div className="font-heading text-xl font-bold text-[#0B1426] dark:text-[#EAF0FB]">
                    {profile.following}
                  </div>
                  <div className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                    Following
                  </div>
                </div>
              </div>
            </div>

            {repos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo) => (
                  <article
                    key={repo.id}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] hover:border-[#3478E5]/70 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <h4 className="font-heading text-base font-semibold text-[#0B1426] dark:text-[#EAF0FB] break-all">
                        {repo.name}
                      </h4>
                      <p className="text-sm text-[#475A77] dark:text-[#96A6BD] line-clamp-2">
                        {repo.description || 'Public GitHub repository.'}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-[#1E3150]">
                      <div className="flex items-center justify-between text-xs text-[#475A77] dark:text-[#96A6BD] tabular-nums">
                        <span>{repo.language || 'Code'}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitBranch className="w-3.5 h-3.5" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#475A77] dark:text-[#96A6BD] tabular-nums">
                          Updated {new Date(repo.updated_at).toLocaleDateString()}
                        </span>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#3478E5] dark:text-[#22D3EE] hover:underline whitespace-nowrap shrink-0"
                        >
                          <span>View Repository</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-[#1E3150] bg-white dark:bg-[#101B2D] text-center space-y-2">
                <p className="text-sm font-medium text-[#0B1426] dark:text-[#EAF0FB]">
                  No public repositories are currently visible on this profile.
                </p>
                <p className="text-xs text-[#475A77] dark:text-[#96A6BD]">
                  Visit{' '}
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3478E5] dark:text-[#22D3EE] underline"
                  >
                    {githubUrl}
                  </a>{' '}
                  for future public repositories.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
