import {useEffect, useRef} from 'react';
import {clamp} from '../lib/math';
import {onFrame} from '../lib/scroll';

/**
 * The page transition from the reference: as you scroll past a hero, its
 * stage drifts down, blurs, dims and shrinks back — a camera pulling away.
 * Written straight to the style each frame; React never re-renders for it.
 * `visible` reports whether the hero is still on screen (for the slideshow).
 */
export function useHeroScroll() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  useEffect(
    () =>
      onFrame(() => {
        const el = root.current;
        const s = stage.current;
        if (!el || !s) return;
        const r = el.getBoundingClientRect();
        const h = r.height || window.innerHeight;
        const p = clamp(-r.top / h);
        visible.current = p < 0.98;
        s.style.transform = `translate3d(0, ${(p * h * 0.45).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
        s.style.filter = p > 0.01 ? `blur(${(p * 16).toFixed(1)}px) brightness(${(1 - p * 0.55).toFixed(3)})` : 'none';
      }),
    [],
  );

  return {root, stage, visible};
}
