import type {ReactNode} from 'react';
import type {Crumb} from './components/Breadcrumbs';
import {areas} from './data/areas';
import {guides} from './data/guides';
import {photo, photoUrl} from './data/photos';
import {services, type Faq} from './data/services';
import {About} from './pages/About';
import {Area} from './pages/Area';
import {Areas} from './pages/Areas';
import {Contact, contactFaqs} from './pages/Contact';
import {Guide} from './pages/Guide';
import {Guides} from './pages/Guides';
import {Home, homeFaqs} from './pages/Home';
import {NotFound} from './pages/NotFound';
import {Projects} from './pages/Projects';
import {Service} from './pages/Service';
import {Services} from './pages/Services';
import {business, hours, NOINDEX, SITE_URL} from './site';

export type Route = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  /** Photo slug used for the social preview; defaults to og-image.jpg. */
  image?: string;
  crumbs?: Crumb[];
  faqs?: Faq[];
  extraSchema?: object[];
  render: (ctx: {reduced: boolean}) => ReactNode;
};

const allSuburbs = areas.flatMap((a) => a.suburbs);

export const routes: Route[] = [
  {
    path: '/',
    title: 'Elrhon Fencing | Fencing & Gates Cape Town | Clearview, Palisade & Gate Motors',
    description:
      'Fencing and gate installers in Cape Town, based in Bellville South. Clearview, palisade and slatted fencing, sliding gates, gate motors, electric fencing and burglar bars. Free quotes: 084 762 8699.',
    keywords: ['fencing Cape Town', 'fencing contractors Cape Town', 'fencing companies Bellville', 'clearview fencing', 'palisade fencing', 'sliding gates', 'gate motors', 'electric fencing', 'burglar bars', 'Elrhon Fencing'],
    faqs: homeFaqs,
    render: ({reduced}) => <Home reduced={reduced} />,
  },
  {
    path: '/services/',
    title: 'Fencing & Gate Services Cape Town | Elrhon Fencing',
    description:
      'Clearview fencing, palisade fencing, slatted fencing, sliding and swing gates, gate automation, electric fencing and burglar bars, supplied and installed in Cape Town. Free quotes.',
    keywords: ['fencing services Cape Town', 'fence installation Cape Town', 'gate installation', 'security fencing', 'fencing and gates'],
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Services', path: '/services/'},
    ],
    render: () => <Services />,
  },
  ...services.map<Route>((s) => ({
    path: `/services/${s.slug}/`,
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    image: s.hero,
    faqs: s.faqs,
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Services', path: '/services/'},
      {name: s.name, path: `/services/${s.slug}/`},
    ],
    extraSchema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.name,
        serviceType: s.name,
        description: s.intro,
        url: `${SITE_URL}/services/${s.slug}/`,
        image: `${SITE_URL}${photoUrl(photo(s.hero), true)}`,
        provider: {'@id': `${SITE_URL}/#business`},
        areaServed: allSuburbs.map((name) => ({'@type': 'Place', name: `${name}, Western Cape`})),
      },
    ],
    render: () => <Service service={s} />,
  })),
  {
    path: '/projects/',
    title: 'Fencing & Gate Projects Cape Town | Photo Gallery | Elrhon Fencing',
    description:
      'Photos of clearview, palisade and slatted fences, sliding gates and gate motors installed by Elrhon Fencing for homes and businesses across Cape Town and the Western Cape.',
    keywords: ['fencing projects Cape Town', 'fence photos', 'clearview fence examples', 'palisade fence examples', 'sliding gate examples'],
    image: 'slatted-fence-spikes',
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Projects', path: '/projects/'},
    ],
    render: () => <Projects />,
  },
  {
    path: '/guides/',
    title: 'Fencing & Gate Guides | Advice for Cape Town Homeowners | Elrhon Fencing',
    description:
      'Helpful fencing and gate guides: clearview vs palisade, sliding vs swing gates, what fencing costs in Cape Town, and electric fence certificates (EFC) explained.',
    keywords: ['fencing guide', 'fencing advice Cape Town', 'clearview vs palisade', 'sliding vs swing gate', 'electric fence certificate'],
    image: 'clearview-fence-pavement',
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Guides', path: '/guides/'},
    ],
    render: () => <Guides />,
  },
  ...guides.map<Route>((g) => ({
    path: `/guides/${g.slug}/`,
    title: g.metaTitle,
    description: g.metaDescription,
    keywords: g.keywords,
    image: g.hero,
    faqs: g.faqs,
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Guides', path: '/guides/'},
      {name: g.lines.join(' ').replace(/\?$/, ''), path: `/guides/${g.slug}/`},
    ],
    extraSchema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: g.title,
        description: g.metaDescription,
        image: `${SITE_URL}${photoUrl(photo(g.hero), true)}`,
        datePublished: g.published,
        dateModified: g.published,
        author: {'@type': 'Organization', name: business.name, url: `${SITE_URL}/`},
        publisher: {'@id': `${SITE_URL}/#business`},
        mainEntityOfPage: `${SITE_URL}/guides/${g.slug}/`,
      },
    ],
    render: () => <Guide guide={g} />,
  })),
  {
    path: '/about/',
    title: 'About Elrhon Fencing | Fencing Company in Bellville South, Cape Town',
    description:
      'Elrhon Fencing is a Cape Town fencing and gate company run by Alfonso from Bellville South. Quality materials, professional installation, affordable prices and reliable service.',
    keywords: ['Elrhon Fencing', 'fencing company Bellville South', 'fencing contractor Cape Town', 'Alfonso Elrhon Fencing'],
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'About', path: '/about/'},
    ],
    render: () => <About />,
  },
  {
    path: '/areas/',
    title: 'Areas We Serve | Fencing & Gates Across Cape Town | Elrhon Fencing',
    description:
      'Elrhon Fencing installs fencing, gates and gate motors across Cape Town: Northern Suburbs, Cape Flats and Southern Suburbs, City and Atlantic, and the Winelands including Paarl.',
    keywords: ['fencing near me Cape Town', 'fencing Northern Suburbs', 'fencing Southern Suburbs', 'fencing Paarl', 'fencing Milnerton'],
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Areas', path: '/areas/'},
    ],
    render: () => <Areas />,
  },
  ...areas.map<Route>((a) => ({
    path: `/areas/${a.slug}/`,
    title: a.metaTitle,
    description: a.metaDescription,
    keywords: a.keywords,
    image: a.hero,
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Areas', path: '/areas/'},
      {name: a.name, path: `/areas/${a.slug}/`},
    ],
    render: () => <Area area={a} />,
  })),
  {
    path: '/contact/',
    title: 'Contact Elrhon Fencing | Free Fencing Quotes Cape Town | 084 762 8699',
    description:
      'Get a free fencing or gate quote in Cape Town. Call or WhatsApp Elrhon Fencing on 084 762 8699, email elrhontrading@gmail.com or visit 73 Kasselsvlei Road, Bellville South.',
    keywords: ['fencing quote Cape Town', 'free fencing quote', 'Elrhon Fencing contact', 'fencing Bellville South'],
    image: 'sliding-gate-western-cape',
    faqs: contactFaqs,
    crumbs: [
      {name: 'Home', path: '/'},
      {name: 'Contact', path: '/contact/'},
    ],
    render: () => <Contact />,
  },
];

export const notFound: Route = {
  path: '/404/',
  title: 'Page not found | Elrhon Fencing',
  description: 'This page could not be found. Elrhon Fencing: fencing, gates and gate automation in Cape Town.',
  keywords: [],
  render: () => <NotFound />,
};

export const normalize = (path: string) => (path.endsWith('/') ? path : `${path}/`);
export const findRoute = (path: string) => routes.find((r) => r.path === normalize(path)) ?? notFound;

/* ---------------- SEO: everything that goes in <head> ---------------- */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  description: 'Fencing and gate installers in Cape Town: clearview, palisade and slatted fencing, sliding and swing gates, gate motors, electric fencing and burglar bars.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: business.phoneIntl,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    addressLocality: business.suburb,
    postalCode: business.postcode,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  areaServed: [{'@type': 'City', name: 'Cape Town'}, ...allSuburbs.map((name) => ({'@type': 'Place', name: `${name}, Western Cape`}))],
  sameAs: [business.facebook],
  openingHoursSpecification: hours
    .filter((h) => h.open)
    .map((h) => ({'@type': 'OpeningHoursSpecification', dayOfWeek: h.schemaDays, opens: h.open, closes: h.close})),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Fencing and gate services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {'@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}/`},
    })),
  },
};

export function headFor(r: Route): string {
  const url = `${SITE_URL}${r.path === '/404/' ? '/' : r.path}`;
  const img = r.image ? `${SITE_URL}${photoUrl(photo(r.image), true)}` : `${SITE_URL}/og-image.jpg`;
  const schema: object[] = [businessSchema];
  if (r.path === '/') {
    schema.push({'@context': 'https://schema.org', '@type': 'WebSite', name: business.name, url: `${SITE_URL}/`});
  }
  if (r.crumbs) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: r.crumbs.map((c, i) => ({'@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE_URL}${c.path}`})),
    });
  }
  if (r.faqs?.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: r.faqs.map((f) => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
    });
  }
  if (r.extraSchema) schema.push(...r.extraSchema);

  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    r.keywords.length ? `<meta name="keywords" content="${esc(r.keywords.join(', '))}" />` : '',
    NOINDEX || r.path === '/404/' ? `<meta name="robots" content="noindex" />` : '',
    r.path === '/404/' ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta name="geo.region" content="ZA-WC" />`,
    `<meta name="geo.placename" content="Bellville South, Cape Town" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${business.name}" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    ...schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}
