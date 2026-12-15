import {PhotoGrid} from '../components/Gallery';
import {GuideCards} from '../components/GuideCards';
import {guides} from '../data/guides';
import {IconArrow, IconCheck} from '../components/Icons';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand, FaqList, SectionHead, ServiceList} from '../components/Sections';
import {areas} from '../data/areas';
import {priceFactors, serviceBySlug, type Service as S} from '../data/services';
import {u} from '../lib/url';

export function Service({service: s}: {service: S}) {
  const related = s.related.map((r) => serviceBySlug(r)!).filter(Boolean);
  const helpful = guides.filter((g) => g.services.includes(s.slug));
  return (
    <>
      <PageHero
        photo={s.hero}
        eyebrow={`${s.name} · Cape Town & Western Cape`}
        lines={s.lines}
        intro={s.short}
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Services', path: '/services/'},
          {name: s.name, path: `/services/${s.slug}/`},
        ]}
      />

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-display text-[clamp(26px,2.4vw,38px)] leading-[1.15] font-medium" data-reveal>
              {s.intro}
            </p>
            {s.sections.map((sec) => (
              <div key={sec.h} className="mt-14" data-reveal>
                <h2 className="display text-[clamp(34px,3vw,48px)]">{sec.h}</h2>
                <div className="prose-copy mt-5 max-w-[640px] text-ink/80">
                  {sec.p.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="md:col-span-5">
            <div className="bg-ink p-8 text-white md:sticky md:top-28 md:p-10" data-reveal>
              <h2 className="caps text-sky">What you get</h2>
              <ul className="mt-6 space-y-3">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <IconCheck className="mt-1 size-5 shrink-0 text-sky" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <h2 className="caps mt-10 text-sky">Ideal for</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.suits.map((x) => (
                  <li key={x} className="border border-white/20 px-3 py-1.5 text-[15px]">
                    {x}
                  </li>
                ))}
              </ul>
              <a href={u('/contact/#quote')} className="caps mt-10 flex min-h-12 items-center justify-between gap-3 bg-blue px-6 text-white transition-colors hover:bg-white hover:text-ink">
                Free {s.name.toLowerCase()} quote <IconArrow className="size-4" />
              </a>
            </div>
          </aside>
        </Container>
      </section>

      {priceFactors[s.slug] && (
        <section className="bg-navy py-24 md:py-32" aria-labelledby="price-title">
          <Container className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div data-reveal>
                <p className="caps text-sky">{s.name} prices</p>
                <h2 id="price-title" className="display mt-3 text-[clamp(44px,5.6vw,96px)]">
                  <span className="block">What affects</span>{' '}
                  <span className="it block pl-[0.9em] text-sky">The price?</span>
                </h2>
              </div>
              <p className="mt-8 max-w-[440px] text-[18px] text-white/80" data-reveal>
                Every property is different, so we don't publish one price for {s.name.toLowerCase()}. After a free site visit you get a written quote with the full price up front,
                and these are the things it depends on.
              </p>
              <a href={u('/contact/#quote')} className="caps mt-8 inline-flex min-h-12 items-center gap-3 bg-white px-6 text-ink transition-colors hover:bg-sky" data-reveal>
                Get your free quote <IconArrow className="size-4" />
              </a>
            </div>
            <ol className="grid gap-[3px] sm:grid-cols-2 md:col-span-7">
              {priceFactors[s.slug].map((f, i) => (
                <li key={f.t} className="bg-ink p-6 md:p-7" data-reveal style={{'--d': `${(i % 2) * 0.06}s`} as React.CSSProperties}>
                  <span className="caps text-blue-light">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-display text-[23px] leading-tight font-semibold uppercase tracking-[0.02em]">{f.t}</h3>
                  <p className="mt-2 text-[16px] text-white/70">{f.d}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {s.photos.length > 0 && (
        <section className="bg-paper pb-24 text-ink md:pb-32">
          <Container>
            <SectionHead eyebrow="Our work" lines={[s.lines[0], 'Installed.']} as="h2" className="mb-12" />
            <PhotoGrid slugs={s.photos} />
          </Container>
        </section>
      )}

      <section className="bg-ink py-24 md:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead dark eyebrow={`${s.name} FAQ`} lines={['Questions &', 'Answers']} />
          </div>
          <div className="md:col-span-7">
            <FaqList dark faqs={s.faqs} />
          </div>
        </Container>
      </section>

      <section className="bg-navy py-20 md:py-24">
        <Container>
          <p className="caps text-sky" data-reveal>
            {s.name} across Cape Town
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" data-reveal>
            {areas.map((a) => (
              <li key={a.slug}>
                <a href={u(`/areas/${a.slug}/`)} className="caps inline-flex min-h-11 items-center border border-white/25 px-4 hover:bg-white hover:text-ink">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[760px] text-white/70" data-reveal>
            We install {s.name.toLowerCase()} in {areas.flatMap((a) => a.suburbs.slice(0, 3)).join(', ')} and surrounding suburbs.
          </p>
        </Container>
      </section>

      {helpful.length > 0 && (
        <section className="bg-paper py-24 text-ink md:py-32">
          <Container>
            <SectionHead eyebrow={`${s.name} advice`} lines={['Helpful', 'Guides']} className="mb-12" />
            <GuideCards items={helpful} />
          </Container>
        </section>
      )}

      <section className="bg-ink py-24 md:py-32">
        <Container>
          <SectionHead dark eyebrow="Goes well with" lines={['Related', 'Services']} />
          <div className="mt-12">
            <ServiceList dark items={related} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
