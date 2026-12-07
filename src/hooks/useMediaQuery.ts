import { useEffect, useState } from 'react';

export const WIDE_MOBILE_QUERY = '(min-width: 744px)';
export const DESKTOP_QUERY = '(min-width: 878px)';
export const MEDIUM_DESKTOP_QUERY = '(min-width: 1056px)';
export const FULL_SCREEN_QUERY = '(min-width: 1274px)';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(query).matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia(query);

    const handleChange = () => setMatches(media.matches);
    handleChange();

    media.addEventListener('change', handleChange);

    return () => media.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}
