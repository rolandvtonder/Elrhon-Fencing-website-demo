import {FilterGallery} from '../components/Gallery';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand} from '../components/Sections';

export function Projects() {
  return (
    <>
      <PageHero
        photo="slatted-fence-spikes"
        eyebrow="Projects · Fencing & gates installed by Elrhon"
        lines={['Our', 'Projects']}
        intro="A selection of fences, gates and gate automation we have installed for homes and businesses across Cape Town and the Western Cape. Tap any photo to see it larger."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Projects', path: '/projects/'},
        ]}
      />
      <section className="bg-paper py-20 text-ink md:py-28">
        <Container>
          <FilterGallery />
        </Container>
      </section>
      <CtaBand title={['Like what', 'You see?']} />
    </>
  );
}
