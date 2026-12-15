import {useCallback, useEffect, useRef, useState} from 'react';
import {categories, photo, photoUrl, photos as all, type Photo} from '../data/photos';
import {IconChevron, IconClose} from './Icons';
import {Img} from './Img';
import {u} from '../lib/url';

/**
 * A grid of photos that opens a full-screen viewer (native <dialog>, so focus
 * and Escape are handled by the browser). Arrow keys step through photos.
 */
export function PhotoGrid({slugs, columns = 'md:grid-cols-3'}: {slugs: string[]; columns?: string}) {
  const items = slugs.map(photo);
  const viewer = useViewer(items);
  return (
    <>
      <ul className={`grid grid-cols-2 gap-[3px] ${columns}`}>
        {items.map((p, i) => (
          <li key={p.slug} data-reveal style={{'--d': `${(i % 3) * 0.06}s`} as React.CSSProperties}>
            <button type="button" onClick={() => viewer.open(i)} className="group block aspect-[3/4] w-full overflow-hidden bg-navy" aria-label={`View larger: ${p.alt}`}>
              <Img slug={p.slug} sizes="(max-width: 767px) 50vw, 33vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.05]" />
            </button>
          </li>
        ))}
      </ul>
      {viewer.node}
    </>
  );
}

/** The full projects page gallery, with category filters. */
export function FilterGallery() {
  const [cat, setCat] = useState('all');
  const shown = all.filter((p) => p.cat !== 'brand' && p.cat !== 'workshop' && (cat === 'all' || p.cat === cat));
  const viewer = useViewer(shown);
  const count = (id: string) => all.filter((p) => p.cat === id).length;

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {[{id: 'all', label: 'All work'}, ...categories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`caps min-h-11 border px-4 transition-colors ${cat === c.id ? 'border-ink bg-ink text-white' : 'border-ink/20 text-ink hover:border-ink'}`}
          >
            {c.label}
            {c.id !== 'all' && <span className="ml-2 text-current/50">{count(c.id)}</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} photos
      </p>
      <ul className="mt-8 columns-2 gap-[3px] md:columns-3 xl:columns-4">
        {shown.map((p, i) => (
          <li key={p.slug} className="mb-[3px] break-inside-avoid">
            <button type="button" onClick={() => viewer.open(i)} className="group block w-full overflow-hidden bg-navy" aria-label={`View larger: ${p.alt}`}>
              <Img slug={p.slug} sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw" className="h-auto w-full transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]" />
            </button>
          </li>
        ))}
      </ul>
      {viewer.node}
    </>
  );
}

function useViewer(items: Photo[]) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);

  const open = useCallback((n: number) => {
    setI(n);
    ref.current?.showModal();
  }, []);
  const step = useCallback((d: number) => setI((n) => (n + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const p = items[Math.min(i, items.length - 1)];
  const node = (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      data-lenis-prevent
      className="m-auto h-[100svh] max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-ink/90"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      {p && (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-4 md:p-10" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
          <img src={u(photoUrl(p, true))} alt={p.alt} className="max-h-[80svh] max-w-full object-contain" />
          <p className="max-w-xl text-center text-[15px] text-white/80">
            {p.alt} <span className="caps ml-2 text-white/45">{i + 1} / {items.length}</span>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => step(-1)} className="flex size-12 items-center justify-center border border-white/30 hover:bg-white/10" aria-label="Previous photo">
              <IconChevron left />
            </button>
            <button type="button" onClick={() => step(1)} className="flex size-12 items-center justify-center border border-white/30 hover:bg-white/10" aria-label="Next photo">
              <IconChevron />
            </button>
            <button type="button" onClick={() => ref.current?.close()} className="flex size-12 items-center justify-center bg-white text-ink hover:bg-sky" aria-label="Close viewer">
              <IconClose />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
  return {open, node};
}
