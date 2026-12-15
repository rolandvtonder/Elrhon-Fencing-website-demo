/**
 * Business details used everywhere: header, footer, contact page, structured
 * data for Google. Change them here once.
 */
// The live address, without a trailing slash. The GitHub Pages demo overrides
// it with VITE_SITE_URL at build time.
export const SITE_URL: string = import.meta.env.VITE_SITE_URL || 'https://www.elrhonfencing.co.za';

/** True for the client demo: pages are kept out of Google until the real launch. */
export const NOINDEX = import.meta.env.VITE_NOINDEX === '1';

export const business = {
  name: 'Elrhon Fencing',
  legalName: 'Elrhon Fencing',
  owner: 'Alfonso',
  tagline: 'Fencing · Gates · Automation',
  phoneDisplay: '084 762 8699',
  phoneIntl: '+27847628699',
  whatsapp: '27847628699',
  email: 'elrhontrading@gmail.com',
  street: '73 Kasselsvlei Road',
  suburb: 'Bellville South',
  postcode: '7530',
  city: 'Cape Town',
  region: 'Western Cape',
  country: 'ZA',
  facebook: 'https://www.facebook.com/p/Elrhon-fencing-100076326942641/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=73+Kasselsvlei+Road+Bellville+South+Cape+Town',
};

export const tel = `tel:${business.phoneIntl}`;
export const mailto = (subject = 'Fencing quote request', body = '') =>
  `mailto:${business.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
export const whatsapp = (text = 'Hi Elrhon Fencing, I would like a free quote.') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

/** From the Google Business Profile (checked 15 December 2026). Update as reviews come in. */
export const rating = {
  value: 4.8,
  count: 19,
  url: 'https://www.google.com/search?q=Elrhon+fencing+Bellville+South+Cape+Town+reviews',
};

/** Opening hours, as listed on the Google Business Profile. */
export const hours: {days: string; short: string; open?: string; close?: string; schemaDays: string[]}[] = [
  {days: 'Monday – Friday', short: 'Mon–Fri', open: '08:00', close: '18:00', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']},
  {days: 'Saturday', short: 'Sat', open: '08:00', close: '13:00', schemaDays: ['Saturday']},
  {days: 'Sunday', short: 'Sun', schemaDays: []},
];

/** "08:00" -> "8am", "13:00" -> "1pm" */
const ampm = (t: string) => {
  const h = parseInt(t, 10);
  return `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
};
export const hoursText = (h: (typeof hours)[number]) => (h.open && h.close ? `${ampm(h.open)} – ${ampm(h.close)}` : 'Closed');

/** The four promises from the Elrhon flyer. */
export const promises = ['High-quality materials', 'Professional installation', 'Affordable prices', 'Reliable service'];

/** A Google review we have the full text of (3 November 2021). */
export const review = {
  author: 'Rageemah Williams',
  date: '2021-11-03',
  rating: 5,
  quote:
    "Alfonso has honed his craft and is very experienced. It's not often that expectation equals service delivery. If I must be brutally honest, I'm a difficult client, however, he understands detail and the difference between a good and a great job. Delivery was on time and within budget. As for interaction and communication, he's just a well rounded wonderful human being and is still one of those very rare guys who honors a simple handshake agreement. My advice: If you've got any other quotes, TOSS IT, use Elrhon Fencing.",
  short: 'He understands detail and the difference between a good and a great job. Delivery was on time and within budget.',
};
