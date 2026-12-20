import { useEffect } from 'react';

/**
 * One-time reveal for elements marked [data-reveal].
 * Content is visible by default; hiding only starts once JS is running, and
 * only for elements still below the fold. Never re-hides, so nothing flickers.
 */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = [...document.querySelectorAll('[data-reveal]')];
    if (reduce || !('IntersectionObserver' in window)) return;

    const vh = window.innerHeight;
    const pending = els.filter((el) => el.getBoundingClientRect().top > vh * 0.9);
    pending.forEach((el) => el.classList.add('reveal-pending'));

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('reveal-in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
