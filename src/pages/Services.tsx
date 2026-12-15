import {PageHero} from '../components/PageHero';
import {Container, CtaBand, Promises, SectionHead, ServiceList} from '../components/Sections';

export function Services() {
  return (
    <>
      <PageHero
        photo="clearview-fence-corner-property"
        eyebrow="Fencing & gate services · Cape Town"
        lines={['Our', 'Services']}
        intro="Everything you need for a secure boundary, supplied and installed by one team: fencing, gates, gate motors, electric fencing and burglar bars."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Services', path: '/services/'},
        ]}
      />
      <section className="bg-paper py-24 text-ink md:py-32">
        <Container>
          <ServiceList />
        </Container>
      </section>
      <section className="bg-ink py-24 md:py-32">
        <Container className="grid gap-12 md:grid-cols-2">
          <SectionHead dark eyebrow="Why Elrhon" lines={['Stronger security.', 'Smarter solutions.']} />
          <div>
            <p className="mb-10 text-[18px] text-white/80" data-reveal>
              One company measures, quotes and installs, so the fence, the gate and the motor are planned together and finished to the same standard. Total peace of mind.
            </p>
            <Promises dark />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
