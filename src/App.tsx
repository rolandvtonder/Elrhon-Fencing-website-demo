import {useCallback, useEffect, useState} from 'react';
import {Chrome} from './components/Chrome';
import {Footer} from './components/Footer';
import {Menu} from './components/Menu';
import {useReducedMotion} from './hooks/useReducedMotion';
import {useReveals} from './hooks/useReveals';
import {lockScroll, startScroll} from './lib/scroll';
import {findRoute} from './routes';

/**
 * One app, many pages. Every page is prerendered to its own HTML file at
 * build time (scripts/prerender.mjs), so each URL is real for Google and
 * links between pages are plain <a href>.
 */
export default function App({path}: {path: string}) {
  const route = findRoute(path);
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  useEffect(() => startScroll(reduced), [reduced]);
  useEffect(() => lockScroll(open), [open]);
  useReveals(route.path);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <a href="#main" className="caps fixed top-3 left-3 z-[70] -translate-y-24 bg-white px-4 py-3 text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Chrome menuOpen={open} onMenu={() => setOpen((o) => !o)} path={route.path} />
      <main id="main" inert={open}>
        {route.render({reduced})}
      </main>
      <div inert={open}>
        <Footer />
      </div>
      <Menu open={open} onClose={close} path={route.path} />
      <div className="grain" aria-hidden />
    </>
  );
}
