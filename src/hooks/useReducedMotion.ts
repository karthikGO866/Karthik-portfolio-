import { useEffect, useState } from 'react';

const MOTION_STORAGE_KEY = 'karthik_reduced_motion';

export function useReducedMotionPreference() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(MOTION_STORAGE_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
      return (
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, String(reducedMotion));
    } catch {
      // Ignore storage errors
    }
  }, [reducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mediaQuery) return;
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(MOTION_STORAGE_KEY) === null) {
          setReducedMotion(e.matches);
        }
      } catch {
        setReducedMotion(e.matches);
      }
    };
    mediaQuery.addEventListener?.('change', onChange);
    return () => mediaQuery.removeEventListener?.('change', onChange);
  }, []);

  return {
    reducedMotion,
    toggleReducedMotion: () => setReducedMotion((prev) => !prev),
  };
}
