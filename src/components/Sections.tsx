import type {ReactNode} from 'react';
import {areas} from '../data/areas';
import type {Faq} from '../data/services';
import {services, type Service} from '../data/services';
import {business, hours, hoursText, promises, rating, review, tel, whatsapp} from '../site';
import {IconArrow, IconCheck, IconPhone, IconWhatsApp} from './Icons';
import {Img} from './Img';
import {u} from '../lib/url';

/** Section heading: a small eyebrow and a two-line display title. */
export function SectionHead({eyebrow, lines, dark = false, as: Tag = 'h2', className = ''}: {eyebrow: string; lines: [string, string]; dark?: boolean; as?: 'h2' | 'h3'; className?: string}) {
  return (
    <div className={className} data-reveal>
      <p className={`caps ${dark ? 'text-sky' : 'text-blue'}`}>{eyebrow}</p>
      <Tag className={`display mt-3 text-[clamp(44px,5.6vw,96px)] ${dark ? 'text-white' : 'text-ink'}`}>
        <span className="block">{lines[0]}</span>{' '}
        <span className={`it block pl-[0.9em] ${dark ? 'text-sky' : 'text-blue'}`}>{lines[1]}</span>
      </Tag>
    </div>
  );
}

export function Container({children, className = ''}: {children: ReactNode; className?: string}) {
  return <div className={`mx-auto w-full max-w-[1500px] px-5 md:px-10 ${className}`}>{children}</div>;
}

/** The four promises from the flyer, with ticks. */
export function Promises({dark = false}: {dark?: boolean}) {
  return (
    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {promises.map((p, i) => (
        <li key={p} data-reveal style={{'--d': `${i * 0.06}s`} as React.CSSProperties} className={`flex items-center gap-3 border-t pt-4 ${dark ? 'border-white/15' : 'border-ink/15'}`}>
          <span className={`flex size-8 shrink-0 items-center justify-center ${dark ? 'bg-sky text-ink' : 'bg-blue text-white'}`}>
            <IconCheck className="size-4" />
          </span>
          <span className="font-display text-[21px] font-semibold uppercase tracking-[0.03em]">{p}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered list of every service — the backbone of the site's internal links. */
export function ServiceList({items = services, dark = false}: {items?: Service[]; dark?: boolean}) {
  return (
    <ul className={`border-t ${dark ? 'border-white/15' : 'border-ink/15'}`}>
      {items.map((s) => {
        const n = services.indexOf(s) + 1;
        return (
          <li key={s.slug} className={`border-b ${dark ? 'border-white/15' : 'border-ink/15'}`} data-reveal>
            <a href={u(`/services/${s.slug}/`)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-6 md:grid-cols-[70px_minmax(0,1.1fr)_minmax(0,1fr)_140px_auto] md:gap-x-8">
              <span className={`caps ${dark ? 'text-white/45' : 'text-ink/45'}`}>{String(n).padStart(2, '0')}</span>
              <span className={`display text-[clamp(32px,3.4vw,56px)] transition-colors ${dark ? 'text-white group-hover:text-sky' : 'text-ink group-hover:text-blue'}`}>{s.name}</span>
              <span className={`col-span-3 col-start-1 row-start-2 text-[16px] md:col-span-1 md:col-start-auto md:row-start-auto ${dark ? 'text-white/70' : 'text-ink/70'}`}>{s.short}</span>
              <span className="hidden h-[84px] overflow-hidden md:block">
                {s.photos[0] || s.hero ? <Img slug={s.photos[0] ?? s.hero} sizes="140px" className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0" alt="" /> : null}
              </span>
              <span className={`flex size-11 items-center justify-center border transition-colors ${dark ? 'border-white/25 group-hover:border-sky group-hover:bg-sky group-hover:text-ink' : 'border-ink/20 group-hover:border-blue group-hover:bg-blue group-hover:text-white'}`}>
                <IconArrow className="size-4" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Stars({className = 'size-5'}: {className?: string}) {
  return (
    <span className="flex gap-0.5 text-signal" aria-hidden>
      {Array.from({length: 5}, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="m12 2 3 6.6 7 .7-5.3 4.8 1.5 7L12 17.5 5.8 21l1.5-7L2 9.3l7-.7L12 2Z" />
        </svg>
      ))}
    </span>
  );
}

/** "4.8 ★★★★★ from 19 Google reviews", linking to the reviews on Google. */
export function RatingBadge({dark = true, className = ''}: {dark?: boolean; className?: string}) {
  return (
    <a
      href={rating.url}
      target="_blank"
      rel="noopener"
      className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 ${dark ? 'text-white hover:text-sky' : 'text-ink hover:text-blue'} ${className}`}
    >
      <span className="font-display text-[26px] leading-none font-semibold">{rating.value.toFixed(1)}</span>
      <Stars className="size-4" />
      <span className="caps">
        {rating.count} Google reviews<span className="sr-only"> (opens Google)</span>
      </span>
    </a>
  );
}

/** Opening hours as a small table. */
export function HoursList({dark = true}: {dark?: boolean}) {
  return (
    <dl className="space-y-1.5">
      {hours.map((h) => (
        <div key={h.days} className={`flex justify-between gap-6 border-b pb-1.5 ${dark ? 'border-white/10' : 'border-ink/10'}`}>
          <dt className={dark ? 'text-white/70' : 'text-ink/70'}>{h.days}</dt>
          <dd className={h.open ? '' : dark ? 'text-white/50' : 'text-ink/50'}>{hoursText(h)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A review, set large. */
export function ReviewBlock({full = false}: {full?: boolean}) {
  return (
    <figure className="mx-auto max-w-[1100px]" data-reveal>
      <div role="img" aria-label="Rated 5 out of 5">
        <Stars />
      </div>
      <blockquote className={`mt-6 font-display font-medium text-white ${full ? 'text-[clamp(22px,2.2vw,32px)] leading-snug' : 'text-[clamp(30px,3.6vw,58px)] leading-[1.05] uppercase'}`}>
        “{full ? review.quote : review.short}”
      </blockquote>
      <figcaption className="caps mt-8 text-white/60">
        {review.author} · Google review · {new Date(review.date).toLocaleDateString('en-ZA', {month: 'long', year: 'numeric'})}
      </figcaption>
    </figure>
  );
}

export function FaqList({faqs, dark = false}: {faqs: Faq[]; dark?: boolean}) {
  return (
    <div className={`border-t ${dark ? 'border-white/15' : 'border-ink/15'}`}>
      {faqs.map((f) => (
        <details key={f.q} className={`group border-b ${dark ? 'border-white/15' : 'border-ink/15'}`} data-reveal>
          <summary className="flex items-center justify-between gap-6 py-6">
            <h3 className="font-display text-[clamp(21px,1.8vw,27px)] font-semibold uppercase leading-tight tracking-[0.02em]">{f.q}</h3>
            <span aria-hidden className={`faq-plus flex size-10 shrink-0 items-center justify-center border text-[22px] transition-transform duration-500 ease-silk ${dark ? 'border-white/25' : 'border-ink/20'}`}>
              +
            </span>
          </summary>
          <p className={`max-w-[760px] pb-7 ${dark ? 'text-white/75' : 'text-ink/75'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function AreaCards({dark = true}: {dark?: boolean}) {
  return (
    <ul className="grid gap-[3px] md:grid-cols-2 xl:grid-cols-4">
      {areas.map((a, i) => (
        <li key={a.slug} data-reveal style={{'--d': `${i * 0.08}s`} as React.CSSProperties}>
          <a href={u(`/areas/${a.slug}/`)} className={`group flex h-full flex-col p-7 transition-colors md:p-9 ${dark ? 'bg-navy hover:bg-blue' : 'bg-white hover:bg-sky'}`}>
            <span className={`caps ${dark ? 'text-sky group-hover:text-white' : 'text-blue'}`}>0{i + 1}</span>
            <h3 className={`display mt-3 text-[clamp(34px,2.8vw,46px)] ${dark ? 'text-white' : 'text-ink'}`}>{a.name}</h3>
            <p className={`mt-4 text-[15px] ${dark ? 'text-white/70 group-hover:text-white/90' : 'text-ink/70'}`}>{a.suburbs.slice(0, 7).join(' · ')}</p>
            <span className={`caps mt-auto inline-flex items-center gap-2 pt-8 ${dark ? 'text-white' : 'text-ink'}`}>
              View area <IconArrow className="size-4" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Closing call to action used at the foot of most pages. */
export function CtaBand({title = ['Ready for a', 'Free quote?'] as [string, string], text}: {title?: [string, string]; text?: string}) {
  return (
    <section className="relative overflow-hidden bg-blue py-24 text-white md:py-32">
      {/* A run of pales along the bottom edge */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 opacity-15 [background:repeating-linear-gradient(90deg,transparent_0_26px,#fff_26px_34px)] [mask-image:linear-gradient(0deg,#000,transparent)]" />
      <Container className="relative grid items-end gap-10 md:grid-cols-[1.3fr_1fr]">
        <div data-reveal>
          <p className="caps text-sky">Elrhon Fencing</p>
          <h2 className="display mt-3 text-[clamp(52px,7vw,120px)]">
            <span className="block">{title[0]}</span>{' '}
            <span className="it block pl-[0.9em] text-ink">{title[1]}</span>
          </h2>
        </div>
        <div data-reveal style={{'--d': '0.1s'} as React.CSSProperties}>
          <p className="text-[18px] text-white/90">
            {text ?? 'Tell us what you need and where you are. Alfonso will arrange a site visit, measure up and give you a free, no-obligation written quote.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={u('/contact/#quote')} className="caps inline-flex min-h-12 items-center gap-3 bg-white px-6 text-ink transition-colors hover:bg-ink hover:text-white">
              Request a quote <IconArrow className="size-4" />
            </a>
            <a href={whatsapp()} target="_blank" rel="noopener" className="caps inline-flex min-h-12 items-center gap-3 border border-white/50 px-6 transition-colors hover:bg-white/10">
              <IconWhatsApp className="size-4" /> WhatsApp
            </a>
            <a href={tel} className="caps inline-flex min-h-12 items-center gap-3 border border-white/50 px-6 transition-colors hover:bg-white/10">
              <IconPhone className="size-4" /> {business.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
