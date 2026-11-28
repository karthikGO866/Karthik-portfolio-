export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
  location: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export interface GitHubBundle {
  profile: GitHubUser;
  repos: GitHubRepo[];
  fetchedAt: number;
  fromCache: boolean;
}

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const memoryCache = new Map<string, GitHubBundle>();

function getStorageKey(username: string) {
  return `karthik_github_cache_v1_${username.toLowerCase()}`;
}

function readCache(username: string): GitHubBundle | null {
  const now = Date.now();
  const inMemory = memoryCache.get(username);
  if (inMemory && now - inMemory.fetchedAt < CACHE_TTL_MS) {
    return { ...inMemory, fromCache: true };
  }

  try {
    const raw = sessionStorage.getItem(getStorageKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubBundle;
    if (now - parsed.fetchedAt < CACHE_TTL_MS) {
      memoryCache.set(username, parsed);
      return { ...parsed, fromCache: true };
    }
  } catch {
    // Ignore storage access errors
  }

  return null;
}

function writeCache(username: string, bundle: GitHubBundle): void {
  memoryCache.set(username, bundle);
  try {
    sessionStorage.setItem(getStorageKey(username), JSON.stringify(bundle));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGitHubProfileAndRepos(
  username: string,
  options: { bypassCache?: boolean } = {}
): Promise<GitHubBundle> {
  if (!options.bypassCache) {
    const cached = readCache(username);
    if (cached) return cached;
  }

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: { Accept: 'application/vnd.github+json' },
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
      {
        headers: { Accept: 'application/vnd.github+json' },
      }
    ),
  ]);

  if (userRes.status === 403 || userRes.status === 429) {
    const resetHeader = userRes.headers.get('X-RateLimit-Reset');
    const resetTime = resetHeader
      ? new Date(Number(resetHeader) * 1000).toLocaleTimeString()
      : 'a few minutes';
    throw new Error(
      `GitHub public API rate limit reached. Try again after ${resetTime} or open the GitHub profile directly.`
    );
  }

  if (!userRes.ok) {
    throw new Error(`Unable to fetch GitHub profile (HTTP ${userRes.status}).`);
  }

  const profile = (await userRes.json()) as GitHubUser;
  let repos: GitHubRepo[] = [];

  if (reposRes.ok) {
    const repoJson = (await reposRes.json()) as GitHubRepo[];
    if (Array.isArray(repoJson)) {
      repos = repoJson;
    }
  }

  const bundle: GitHubBundle = {
    profile,
    repos,
    fetchedAt: Date.now(),
    fromCache: false,
  };
  writeCache(username, bundle);
  return bundle;
}
