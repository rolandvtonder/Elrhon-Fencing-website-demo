import {PhotoGrid} from '../components/Gallery';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand, SectionHead, ServiceList} from '../components/Sections';
import type {Area as A} from '../data/areas';

export function Area({area: a}: {area: A}) {
  return (
    <>
      <PageHero
        photo={a.hero}
        eyebrow={`Fencing & gates · ${a.suburbs.slice(0, 3).join(', ')}`}
        lines={a.lines}
        intro={a.intro}
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Areas', path: '/areas/'},
          {name: a.name, path: `/areas/${a.slug}/`},
        ]}
      />

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHead eyebrow={`Fencing contractors · ${a.name}`} lines={['Local fencing,', 'Done right.']} />
            <div className="prose-copy mt-10 max-w-[640px] text-[18px] text-ink/80" data-reveal>
              {a.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="bg-ink p-8 text-white md:p-10" data-reveal>
              <h2 className="caps text-sky">Suburbs we cover in {a.name}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {a.suburbs.map((s) => (
                  <li key={s} className="border border-white/20 px-3 py-1.5 text-[15px]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24 md:py-32">
        <Container>
          <SectionHead dark eyebrow={`Services in ${a.name}`} lines={['What we install', 'Near you']} />
          <div className="mt-12">
            <ServiceList dark />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container>
          <SectionHead eyebrow="Recent work" lines={['Fences &', 'Gates']} className="mb-12" />
          <PhotoGrid slugs={a.photos} columns="md:grid-cols-4" />
        </Container>
      </section>

      <CtaBand text={`Need a fence or gate in ${a.suburbs[0]}, ${a.suburbs[1]} or nearby? Tell us your suburb and we will arrange a site visit and a free written quote.`} />
    </>
  );
}
