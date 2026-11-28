import { useState, useEffect, useCallback } from 'react';
import {
  fetchGitHubProfileAndRepos,
  type GitHubRepo,
  type GitHubUser,
} from '../services/githubService';

export interface UseGitHubDataResult {
  profile: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  fromCache: boolean;
  refresh: () => void;
}

export function useGitHubData(username: string): UseGitHubDataResult {
  const [profile, setProfile] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);

  const load = useCallback(
    async (bypassCache = false) => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchGitHubProfileAndRepos(username, {
          bypassCache,
        });
        setProfile(result.profile);
        setRepos(result.repos);
        setFromCache(result.fromCache);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load public GitHub repositories right now.'
        );
      } finally {
        setLoading(false);
      }
    },
    [username]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  return {
    profile,
    repos,
    loading,
    error,
    fromCache,
    refresh: () => load(true),
  };
}
