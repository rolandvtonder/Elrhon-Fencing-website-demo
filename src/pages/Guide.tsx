import {GuideCards} from '../components/GuideCards';
import {IconArrow, IconCheck} from '../components/Icons';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand, FaqList, SectionHead, ServiceList} from '../components/Sections';
import {guides, type Guide as G} from '../data/guides';
import {serviceBySlug} from '../data/services';
import {business, tel} from '../site';
import {u} from '../lib/url';

export function Guide({guide: g}: {guide: G}) {
  const related = g.services.map((s) => serviceBySlug(s)!).filter(Boolean);
  const more = guides.filter((x) => x.slug !== g.slug);
  return (
    <>
      <PageHero
        photo={g.hero}
        eyebrow={`Guide · ${g.readMins} min read`}
        lines={g.lines}
        intro={g.intro}
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Guides', path: '/guides/'},
          {name: g.lines.join(' ').replace(/\?$/, ''), path: `/guides/${g.slug}/`},
        ]}
      />

      <section className="bg-paper py-20 text-ink md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <h2 className="font-display text-[clamp(28px,2.6vw,40px)] leading-[1.1] font-semibold uppercase" data-reveal>
              {g.title}
            </h2>
            <p className="caps mt-4 text-ink/50" data-reveal>
              By {business.name} · <time dateTime={g.published}>{new Date(g.published).toLocaleDateString('en-ZA', {day: 'numeric', month: 'long', year: 'numeric'})}</time>
            </p>

            <div className="mt-10 border-l-4 border-blue bg-white p-6 md:p-8" data-reveal>
              <p className="caps text-blue">The short answer</p>
              <p className="mt-3 text-[19px] leading-relaxed text-ink/90">{g.answer}</p>
            </div>

            {g.sections.map((sec) => (
              <section key={sec.h} className="mt-14" data-reveal>
                <h2 className="display text-[clamp(32px,2.8vw,46px)]">{sec.h}</h2>
                <div className="prose-copy mt-5 max-w-[680px] text-ink/80">
                  {sec.p.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
                {sec.list && (
                  <ul className="mt-5 max-w-[680px] space-y-3">
                    {sec.list.map((li) => (
                      <li key={li} className="flex gap-3 text-ink/85">
                        <IconCheck className="mt-1 size-5 shrink-0 text-blue" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  /* Phones: one card per row, so nothing scrolls sideways. */
                  <dl className="mt-6 space-y-[3px] sm:hidden">
                    {sec.table.rows.map((r) => (
                      <div key={r[0]} className="bg-white p-5">
                        <dt className="caps text-ink/60">{r[0]}</dt>
                        {r.slice(1).map((c, i) => (
                          <dd key={i} className="mt-2 text-ink/85">
                            <span className="font-display font-semibold tracking-[0.04em] text-ink uppercase">{sec.table!.head[i + 1]}:</span> {c}
                          </dd>
                        ))}
                      </div>
                    ))}
                  </dl>
                )}
                {sec.table && (
                  <div className="mt-6 overflow-x-auto max-sm:hidden" data-lenis-prevent>
                    <table className="w-full border-collapse text-left text-[16px]">
                      <thead>
                        <tr className="bg-ink text-white">
                          {sec.table.head.map((h, i) => (
                            <th key={i} scope="col" className="caps px-4 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r) => (
                          <tr key={r[0]} className="border-b border-ink/15 odd:bg-white">
                            <th scope="row" className="caps px-4 py-3 align-top font-semibold text-ink/70">
                              {r[0]}
                            </th>
                            {r.slice(1).map((c, i) => (
                              <td key={i} className="px-4 py-3 align-top text-ink/85">
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </article>

          <aside className="lg:col-span-4">
            <div className="bg-ink p-8 text-white lg:sticky lg:top-28" data-reveal>
              <p className="caps text-sky">Need it done?</p>
              <p className="mt-3 font-display text-[30px] leading-[1.05] font-semibold uppercase">Free site visit and written quote</p>
              <p className="mt-3 text-white/70">Alfonso will measure up and recommend what suits your property.</p>
              <a href={u('/contact/#quote')} className="caps mt-6 flex min-h-12 items-center justify-between gap-3 bg-blue px-6 text-white transition-colors hover:bg-white hover:text-ink">
                Request a quote <IconArrow className="size-4" />
              </a>
              <a href={tel} className="caps mt-2 flex min-h-12 items-center justify-between gap-3 border border-white/25 px-6 hover:bg-white/10">
                {business.phoneDisplay} <IconArrow className="size-4" />
              </a>
              <p className="caps mt-8 text-white/50">Related services</p>
              <ul className="mt-3 space-y-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <a href={u(`/services/${s.slug}/`)} className="hover:text-sky">
                      {s.name} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      {g.faqs && (
        <section className="bg-ink py-24 md:py-32">
          <Container className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionHead dark eyebrow="Also asked" lines={['Questions &', 'Answers']} />
            </div>
            <div className="md:col-span-7">
              <FaqList dark faqs={g.faqs} />
            </div>
          </Container>
        </section>
      )}

      <section className="bg-navy py-24 md:py-32">
        <Container>
          <SectionHead dark eyebrow="Services in this guide" lines={['Related', 'Services']} />
          <div className="mt-12">
            <ServiceList dark items={related} />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container>
          <SectionHead eyebrow="Keep reading" lines={['More', 'Guides']} className="mb-12" />
          <GuideCards items={more} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
