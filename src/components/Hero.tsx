import {useEffect, useState} from 'react';
import {useHeroScroll} from '../hooks/useHeroScroll';
import {business, tel} from '../site';
import {IconArrow, IconPhone} from './Icons';
import {Img} from './Img';
import {RatingBadge} from './Sections';
import {u} from '../lib/url';

/** Photos the homepage slideshow cycles through (slugs from photos.json). */
const slides = ['slatted-fence-horizontal-steel', 'mesh-fence-mountain-backdrop', 'slatted-fence-spikes', 'clearview-fence-corner-property', 'clearview-fence-mountain-view'];
const HOLD = 6500;

/** Headline lines; `i` lines are set in italic. */
const lines = [
  {t: 'Secure the'},
  {t: 'Line.', i: true},
  {t: 'Built to'},
  {t: 'Last.', i: true},
];

/**
 * Homepage hero: a slow, cross-fading slideshow of finished Elrhon fences
 * under a big condensed headline. Scrolling on blurs and pulls it back.
 */
export function Hero({reduced}: {reduced: boolean}) {
  const {root, stage, visible} = useHeroScroll();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => {
      if (visible.current && !document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, HOLD);
    return () => window.clearInterval(t);
  }, [reduced, visible]);

  // The hero is at least one screen tall but grows with its content, so on
  // short phones nothing is clipped; the bottom padding keeps the buttons
  // clear of the fixed WhatsApp / Free quote buttons.
  return (
    <section ref={root} className="relative overflow-hidden bg-ink">
      <div ref={stage} className="relative min-h-[max(100svh,640px)] origin-center will-change-transform">
        {slides.map((slug, i) => (
          <div
            key={slug}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== index}
          >
            <Img slug={slug} eager={i === 0} sizes="100vw" className={`h-full w-full object-cover ${i === index && !reduced ? 'kenburns' : ''}`} />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_18_38/0.82),rgb(10_18_38/0.35)_55%,rgb(10_18_38/0.1))]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgb(10_18_38/0.7),transparent)]" />

        <div className="relative mx-auto max-w-[1680px] px-5 pt-[clamp(110px,15vh,160px)] pb-32 md:px-14 md:pb-28">
          <RatingBadge className="mb-6" />
          <h1>
            <span className="caps block text-sky">Elrhon Fencing — fencing &amp; gate installers in Cape Town</span>{' '}
            <span className="display mt-5 block text-[clamp(64px,9.4vw,168px)] text-white drop-shadow-[0_4px_30px_rgb(0_0_0/0.35)]">
              {lines.map((l, i) => (
                <span key={l.t} className={`block ${l.i ? 'it text-sky' : ''} ${i % 2 ? 'pl-[0.9em]' : ''}`}>
                  {l.t}{' '}
                </span>
              ))}
            </span>
          </h1>
          <p className="mt-8 max-w-[440px] text-[17px] leading-relaxed text-white/85 md:ml-[clamp(0px,16vw,280px)]">
            Clearview, palisade and slatted fencing, sliding gates, gate motors and electric fencing — measured, made and installed for homes, businesses and industry across Cape
            Town and the Western Cape.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 md:ml-[clamp(0px,16vw,280px)]">
            <a href={u('/services/')} className="caps inline-flex min-h-12 items-center gap-3 bg-white px-6 text-ink transition-colors hover:bg-sky">
              Our services <IconArrow className="size-4" />
            </a>
            <a href={tel} className="caps inline-flex min-h-12 items-center gap-3 border border-white/40 px-6 text-white transition-colors hover:bg-white/10">
              <IconPhone className="size-4" /> {business.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Slide markers: one pale per photo, the current one fills up. */}
        <div className="absolute bottom-7 left-5 flex items-end gap-2 md:left-14" aria-hidden>
          {slides.map((s, i) => (
            <span key={s} className={`relative w-[5px] overflow-hidden bg-white/25 transition-[height] duration-700 ${i === index ? 'h-10' : 'h-6'}`}>
              <span
                className="absolute inset-x-0 bottom-0 bg-sky"
                style={{height: i === index ? '100%' : '0%', transition: i === index && !reduced ? `height ${HOLD}ms linear` : 'none'}}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
