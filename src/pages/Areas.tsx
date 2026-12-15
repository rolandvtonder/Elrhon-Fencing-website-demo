import {PageHero} from '../components/PageHero';
import {AreaCards, Container, CtaBand, SectionHead} from '../components/Sections';
import {areas} from '../data/areas';
import {u} from '../lib/url';

export function Areas() {
  return (
    <>
      <PageHero
        photo="mesh-fence-mountain-backdrop"
        eyebrow="Areas we serve · Cape Town & Western Cape"
        lines={['Areas we', 'Serve']}
        intro="Based in Bellville South, we install fencing, gates and gate motors across Cape Town and into the Winelands."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Areas', path: '/areas/'},
        ]}
      />
      <section className="bg-ink py-24 md:py-32">
        <Container>
          <AreaCards />
        </Container>
      </section>
      <section className="bg-paper py-24 text-ink md:py-32">
        <Container>
          <SectionHead eyebrow="Suburbs" lines={['Where we', 'Work.']} />
          <div className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {areas.map((a) => (
              <div key={a.slug} data-reveal>
                <h2 className="display text-[30px]">
                  <a href={u(`/areas/${a.slug}/`)} className="hover:text-blue">
                    {a.name}
                  </a>
                </h2>
                <ul className="mt-4 space-y-1 text-ink/75">
                  {a.suburbs.map((s) => (
                    <li key={s}>Fencing {s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-[720px] text-ink/70" data-reveal>
            Don't see your suburb? We regularly travel further across the Western Cape. Send us your location and we will let you know.
          </p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
