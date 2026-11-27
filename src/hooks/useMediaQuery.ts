import { useEffect, useState } from 'react';

/**
 * 订阅一条媒体查询，视口变化时更新；无 window 时返回 fallback。
 */
export const useMediaQuery = (query: string, fallback = false): boolean => {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window === 'undefined' ? fallback : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent): void => setMatches(event.matches);

    setMatches(media.matches);
    media.addEventListener('change', handleChange);
    return (): void => media.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
};
