import type {Guide} from '../data/guides';
import {IconArrow} from './Icons';
import {Img} from './Img';
import {u} from '../lib/url';

/** Cards linking to guide pages. */
export function GuideCards({items, dark = false}: {items: Guide[]; dark?: boolean}) {
  return (
    <ul className="grid gap-[3px] md:grid-cols-2 xl:grid-cols-4">
      {items.map((g, i) => (
        <li key={g.slug} data-reveal style={{'--d': `${(i % 4) * 0.06}s`} as React.CSSProperties}>
          <a href={u(`/guides/${g.slug}/`)} className={`group flex h-full flex-col ${dark ? 'bg-navy hover:bg-blue' : 'bg-white hover:bg-sky'} transition-colors`}>
            <span className="block aspect-[16/10] overflow-hidden">
              <Img slug={g.hero} sizes="(max-width: 767px) 100vw, 25vw" alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.05]" />
            </span>
            <span className="flex flex-1 flex-col p-6 md:p-7">
              <span className={`caps ${dark ? 'text-sky group-hover:text-white' : 'text-blue'}`}>Guide · {g.readMins} min read</span>
              <span className={`mt-3 font-display text-[25px] leading-[1.05] font-semibold uppercase ${dark ? 'text-white' : 'text-ink'}`}>{g.title}</span>
              <span className={`caps mt-auto inline-flex items-center gap-2 pt-6 ${dark ? 'text-white' : 'text-ink'}`}>
                Read guide <IconArrow className="size-4" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
