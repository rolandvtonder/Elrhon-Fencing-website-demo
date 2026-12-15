import {Hero} from '../components/Hero';
import {IconArrow} from '../components/Icons';
import {Img} from '../components/Img';
import {RangePanels} from '../components/RangePanels';
import {AreaCards, Container, CtaBand, FaqList, Promises, RatingBadge, ReviewBlock, SectionHead, ServiceList} from '../components/Sections';
import {rating} from '../site';
import {PhotoGrid} from '../components/Gallery';
import type {Faq} from '../data/services';
import {u} from '../lib/url';

export const homeFaqs: Faq[] = [
  {q: 'Do you give free quotes?', a: 'Yes. We come out, measure your boundary and give you a free written quotation with no obligation. Call or WhatsApp 084 762 8699 to book.'},
  {q: 'Which areas do you cover?', a: 'We are based in Bellville South and work across Cape Town and the Western Cape: the Northern Suburbs, the Cape Flats and Southern Suburbs, the City and Atlantic side, and the Winelands including Paarl and Stellenbosch.'},
  {q: 'What types of fencing do you install?', a: 'Clearview (welded mesh) fencing, galvanised and powder-coated palisade, horizontal slatted fencing and electric fencing, plus sliding, swing and pedestrian gates, gate motors and burglar bars.'},
  {q: 'Do you work for businesses as well as homes?', a: 'Yes. Alongside many homes, our work includes retail stores and a high-security clearview fence at SAPS Academy Paarl.'},
];

const steps = [
  {t: 'Call or WhatsApp', d: 'Tell us what you need fenced, gated or automated, and where you are.'},
  {t: 'Site visit', d: 'Alfonso comes out to measure up, check the ground and walls, and talk through options.'},
  {t: 'Free written quote', d: 'You get a clear quotation, with no obligation and no surprises later.'},
  {t: 'Installation', d: 'We install on the agreed date and leave you with a boundary that is built to last.'},
];

export function Home({reduced}: {reduced: boolean}) {
  return (
    <>
      <Hero reduced={reduced} />

      {/* Who we are */}
      <section className="bg-paper py-24 text-ink md:py-36">
        <Container className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHead eyebrow="Fencing contractors · Bellville South" lines={['Secure, protect', '& enhance.']} />
            <div className="prose-copy mt-10 max-w-[620px] text-[18px] text-ink/80 md:ml-[clamp(0px,7vw,120px)]" data-reveal>
              <p>
                Elrhon Fencing is a Cape Town fencing and gate company run by Alfonso from Bellville South. We supply and install professional fencing solutions for homes,
                businesses and industries, from a single pedestrian gate to hundreds of metres of high-security clearview.
              </p>
              <p>
                Every job starts with a site visit and a free quotation, and ends with a fence or gate that is straight, strong and finished properly. That is how we have won work
                from home owners across the Northern Suburbs to retail stores and SAPS Academy Paarl.
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:pt-24">
            <div className="aspect-[4/5] overflow-hidden" data-reveal>
              <Img slug="clearview-fence-anti-climb-spikes" sizes="(max-width: 767px) 100vw, 40vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-12">
            <Promises />
          </div>
        </Container>
      </section>

      {/* The range: three panels slide in */}
      <section className="relative bg-ink" aria-labelledby="range-title">
        <Container className="flex flex-wrap items-end justify-between gap-6 py-20 md:py-28">
          <div data-reveal>
            <p className="caps text-sky">The range</p>
            <h2 id="range-title" className="display mt-3 text-[clamp(44px,5.6vw,96px)]">
              <span className="block">What we</span>
              <span className="it block pl-[0.9em] text-sky">Build.</span>
            </h2>
          </div>
          <a href={u('/services/')} className="caps inline-flex min-h-12 items-center gap-3 border border-white/30 px-6 transition-colors hover:bg-white hover:text-ink" data-reveal>
            All services <IconArrow className="size-4" />
          </a>
        </Container>
        <RangePanels />
      </section>

      {/* Every service */}
      <section className="bg-ink py-24 md:py-32">
        <Container>
          <SectionHead dark eyebrow="Services" lines={['Fencing, gates', '& automation']} />
          <div className="mt-14">
            <ServiceList dark />
          </div>
        </Container>
      </section>

      {/* Featured project */}
      <section className="bg-paper text-ink">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[60svh] overflow-hidden">
            <Img slug="high-security-fence-saps-academy-paarl" sizes="(max-width: 767px) 100vw, 50vw" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-5 py-20 md:px-16 md:py-28">
            <SectionHead eyebrow="Featured project · Paarl" lines={['SAPS Academy', 'Paarl']} />
            <p className="mt-8 max-w-[520px] text-[18px] text-ink/80" data-reveal>
              High-security clearview fencing for the South African Police Service academy in Paarl: tight anti-climb, anti-cut mesh on a long perimeter, with the Elrhon sign on
              the fence. The same fence is available for homes, schools and businesses.
            </p>
            <a href={u('/services/clearview-fencing/')} className="caps mt-8 inline-flex min-h-12 w-fit items-center gap-3 bg-ink px-6 text-white transition-colors hover:bg-blue" data-reveal>
              About clearview fencing <IconArrow className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className="bg-paper pb-24 text-ink md:pb-32">
        <Container className="flex flex-wrap items-end justify-between gap-6 pt-24 pb-12 md:pt-32">
          <SectionHead eyebrow="Recent work" lines={['Fences that', 'Stand.']} />
          <a href={u('/projects/')} className="caps inline-flex min-h-12 items-center gap-3 border border-ink/25 px-6 transition-colors hover:bg-ink hover:text-white" data-reveal>
            See all projects <IconArrow className="size-4" />
          </a>
        </Container>
        <Container>
          <PhotoGrid
            columns="md:grid-cols-4"
            slugs={['slatted-fence-spikes', 'black-spear-top-palisade', 'double-swing-gate-mesh', 'clearview-fence-tops-spar', 'galvanised-palisade-fence-home', 'gate-motor-anti-theft-cage', 'brown-mesh-fence-spikes', 'sliding-gate-western-cape']}
          />
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-navy py-24 md:py-32">
        <Container>
          <SectionHead dark eyebrow="How it works" lines={['From quote to', 'Gate closed.']} />
          <ol className="mt-14 grid gap-[3px] md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="bg-ink p-7 md:p-9" data-reveal style={{'--d': `${i * 0.08}s`} as React.CSSProperties}>
                <span className="display text-[64px] text-blue-light">0{i + 1}</span>
                <h3 className="display mt-4 text-[30px]">{s.t}</h3>
                <p className="mt-3 text-white/70">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Review */}
      <section className="bg-ink py-24 md:py-36">
        <Container>
          <div className="mx-auto mb-10 flex max-w-[1100px] flex-wrap items-end justify-between gap-6" data-reveal>
            <p className="caps text-sky">What clients say</p>
            <RatingBadge />
          </div>
          <ReviewBlock />
          <div className="mx-auto mt-10 max-w-[1100px]">
            <a href={u('/about/')} className="caps inline-flex items-center gap-3 border-b border-white/40 pb-1 hover:border-sky hover:text-sky">
              Read the full review <IconArrow className="size-4" />
            </a>
            <a href={rating.url} target="_blank" rel="noopener" className="caps ml-8 inline-flex items-center gap-3 border-b border-white/40 pb-1 hover:border-sky hover:text-sky">
              All {rating.count} reviews on Google <IconArrow className="size-4" />
            </a>
          </div>
        </Container>
      </section>

      {/* Areas */}
      <section className="bg-ink pb-24 md:pb-32">
        <Container>
          <SectionHead dark eyebrow="Areas we serve" lines={['Cape Town &', 'The Western Cape']} />
          <div className="mt-14">
            <AreaCards />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-24 text-ink md:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead eyebrow="Questions" lines={['Good to', 'Know.']} />
            <a href={u('/guides/')} className="caps mt-8 inline-flex min-h-12 items-center gap-3 border border-ink/25 px-6 transition-colors hover:bg-ink hover:text-white" data-reveal>
              Read our guides <IconArrow className="size-4" />
            </a>
          </div>
          <div className="md:col-span-7">
            <FaqList faqs={homeFaqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
