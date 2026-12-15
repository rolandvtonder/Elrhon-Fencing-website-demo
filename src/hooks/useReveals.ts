import {useEffect} from 'react';

/**
 * Adds `.is-in` to every `[data-reveal]` element the first time it scrolls
 * into view. Without JavaScript the CSS never hides them (see `.js` in
 * index.css), so content is always readable — by people and by Google.
 */
export function useReveals(key: string) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      {rootMargin: '0px 0px -8% 0px'},
    );
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
