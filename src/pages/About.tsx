import {Img} from '../components/Img';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand, Promises, RatingBadge, ReviewBlock, SectionHead} from '../components/Sections';
import {business, rating} from '../site';

export function About() {
  return (
    <>
      <PageHero
        photo="clearview-fence-long-boundary"
        eyebrow="About Elrhon Fencing · Bellville South"
        lines={['About', 'Elrhon']}
        intro="A Cape Town fencing and gate company built on careful work, honest quotes and a handshake you can trust."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'About', path: '/about/'},
        ]}
      />

      <section className="bg-paper py-24 text-ink md:py-32">
        <Container className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHead eyebrow="Our story" lines={['Run by', 'Alfonso.']} />
            <div className="prose-copy mt-10 max-w-[640px] text-[18px] text-ink/80" data-reveal>
              <p>
                Elrhon Fencing is run by Alfonso from {business.street} in {business.suburb}. The company supplies and installs fencing and gates for homes, businesses and
                industry across Cape Town and the Western Cape.
              </p>
              <p>
                The work covers clearview and mesh fencing, galvanised and powder-coated palisade, modern slatted fencing, sliding and swing gates, gate motors, electric fencing
                and burglar bars. Jobs range from a single front garden to high-security perimeters like the one at SAPS Academy Paarl.
              </p>
              <p>
                You deal with Alfonso directly, from the first call and the site visit to the finished job. That is how he keeps the detail right and the promises kept: on time,
                within budget, and done properly.
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:pt-20">
            <div className="overflow-hidden" data-reveal>
              <Img slug="elrhon-fencing-sign" sizes="(max-width: 767px) 100vw, 40vw" className="w-full" />
            </div>
            <div className="mt-[3px] aspect-[4/5] overflow-hidden" data-reveal>
              <Img slug="palisade-fence-installation" sizes="(max-width: 767px) 100vw, 40vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24 md:py-32">
        <Container className="grid gap-12 md:grid-cols-2">
          <SectionHead dark eyebrow="What we stand for" lines={['Total peace', 'Of mind.']} />
          <Promises dark />
        </Container>
      </section>

      <section className="bg-navy py-24 md:py-36">
        <Container>
          <div className="mx-auto mb-10 flex max-w-[1100px] flex-wrap items-end justify-between gap-6" data-reveal>
            <p className="caps text-sky">In a client's words</p>
            <RatingBadge />
          </div>
          <ReviewBlock full />
          <p className="mx-auto mt-10 max-w-[1100px] text-white/70" data-reveal>
            Elrhon Fencing is rated {rating.value.toFixed(1)} out of 5 from {rating.count} reviews on Google.{' '}
            <a href={rating.url} target="_blank" rel="noopener" className="text-sky underline underline-offset-4 hover:text-white">
              Read them all on Google
            </a>
            .
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
