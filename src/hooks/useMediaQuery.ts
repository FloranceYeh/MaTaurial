import { useEffect, useState } from 'react';

/**
 * 订阅一条媒体查询，并在视口变化时触发重渲染。
 *
 * 应用外壳用它决定渲染导航栏（窄屏）还是导航轨道（宽屏），
 * 而不是同时渲染两套导航再用 CSS 隐藏——那样会让隐藏项仍然可聚焦。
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
