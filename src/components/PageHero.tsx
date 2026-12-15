import type {ReactNode} from 'react';
import {useHeroScroll} from '../hooks/useHeroScroll';
import {Breadcrumbs, type Crumb} from './Breadcrumbs';
import {Img} from './Img';

/**
 * The header for every inner page: a full-bleed photo, breadcrumbs, a big
 * two-line display title (second line italic) and an intro paragraph.
 */
export function PageHero({
  photo,
  lines,
  eyebrow,
  intro,
  crumbs,
  children,
}: {
  photo: string;
  lines: [string, string];
  eyebrow: string;
  intro?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const {root, stage} = useHeroScroll();
  return (
    <section ref={root} className="relative flex min-h-[78svh] overflow-hidden bg-ink md:min-h-[86svh]">
      <div ref={stage} className="absolute inset-0 origin-center will-change-transform">
        <Img slug={photo} eager sizes="100vw" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_18_38/0.88),rgb(10_18_38/0.45)_60%,rgb(10_18_38/0.2))]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(10_18_38/0.8),transparent)]" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1680px] flex-col justify-end px-5 pt-32 pb-28 md:px-14 md:pb-24">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6">
          <span className="caps block text-sky">{eyebrow}</span>{' '}
          <span className="display mt-4 block text-[clamp(58px,8.4vw,150px)] text-white">
            <span className="block">{lines[0]}</span>{' '}
            <span className="it block pl-[0.9em] text-sky">{lines[1]}</span>
          </span>
        </h1>
        {intro && <p className="mt-8 max-w-[560px] text-[18px] leading-relaxed text-white/85 md:ml-[clamp(0px,14vw,240px)]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
