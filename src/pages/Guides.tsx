import {GuideCards} from '../components/GuideCards';
import {PageHero} from '../components/PageHero';
import {Container, CtaBand} from '../components/Sections';
import {guides} from '../data/guides';

export function Guides() {
  return (
    <>
      <PageHero
        photo="clearview-fence-pavement"
        eyebrow="Fencing & gate guides · Cape Town"
        lines={['Helpful', 'Guides']}
        intro="Plain answers to the questions we hear most: which fence to choose, which gate suits your driveway, what goes into a price, and the rules for electric fences."
        crumbs={[
          {name: 'Home', path: '/'},
          {name: 'Guides', path: '/guides/'},
        ]}
      />
      <section className="bg-paper py-24 text-ink md:py-32">
        <Container>
          <GuideCards items={guides} />
        </Container>
      </section>
      <CtaBand title={['Still not', 'Sure?']} text="Every property is different. Tell us what you need and we'll recommend the right fence or gate on a free site visit." />
    </>
  );
}
