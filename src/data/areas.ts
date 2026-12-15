/**
 * Service areas. Each one gets its own page so Google can match searches like
 * "palisade fencing Parow" or "gate motor Durbanville" to a real page.
 */

export type Area = {
  slug: string;
  name: string;
  lines: [string, string];
  suburbs: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  body: string[];
  hero: string;
  photos: string[];
};

export const areas: Area[] = [
  {
    slug: 'northern-suburbs',
    name: 'Northern Suburbs',
    lines: ['Northern', 'Suburbs'],
    suburbs: ['Bellville', 'Bellville South', 'Parow', 'Goodwood', 'Durbanville', 'Brackenfell', 'Kuils River', 'Kraaifontein', 'Belhar', 'Bothasig', 'Edgemead', 'Panorama', 'Plattekloof', 'Elsies River'],
    metaTitle: 'Fencing & Gates Bellville, Parow, Durbanville | Northern Suburbs | Elrhon Fencing',
    metaDescription:
      'Elrhon Fencing is based in Bellville South and installs clearview, palisade and slatted fencing, gates, gate motors and electric fencing across the Northern Suburbs. Free quotes: 084 762 8699.',
    keywords: ['fencing Bellville', 'fencing contractors Northern Suburbs', 'palisade fencing Parow', 'clearview fencing Durbanville', 'gate motor Brackenfell', 'sliding gates Kuils River', 'fencing Goodwood'],
    intro:
      'Our base is on Kasselsvlei Road in Bellville South, so the Northern Suburbs are home ground. Most of our work is within a short drive of the workshop, which means quick site visits and quotes.',
    body: [
      'From clearview fences on Bellville front gardens to sliding gates in Brackenfell and Kuils River, we have fenced homes, townhouses and businesses all over the area.',
      'Being close by also makes it easy to come back if you want to add a gate motor, an electric fence on your wall, or matching burglar bars later.',
    ],
    hero: 'clearview-fence-long-boundary',
    photos: ['clearview-fencing-front-garden', 'galvanised-palisade-fence-home', 'sliding-gate-paved-driveway', 'black-palisade-townhouse'],
  },
  {
    slug: 'cape-flats-southern-suburbs',
    name: 'Cape Flats & Southern Suburbs',
    lines: ['Cape Flats &', 'Southern Suburbs'],
    suburbs: ['Athlone', 'Mitchells Plain', 'Delft', 'Bishop Lavis', 'Manenberg', 'Lansdowne', 'Rondebosch East', 'Grassy Park', 'Wynberg', 'Plumstead', 'Claremont', 'Kenilworth', 'Rondebosch'],
    metaTitle: 'Fencing & Gates Athlone, Mitchells Plain, Wynberg | Elrhon Fencing',
    metaDescription:
      'Clearview fencing, palisade fencing, sliding gates, gate motors and electric fencing installed in Athlone, Mitchells Plain, Delft, Wynberg, Claremont and the Southern Suburbs. Free quotes: 084 762 8699.',
    keywords: ['fencing Mitchells Plain', 'fencing Athlone', 'palisade fencing Delft', 'clearview fencing Southern Suburbs', 'gate motors Wynberg', 'sliding gates Claremont'],
    intro:
      'We install fencing and gates across the Cape Flats and the Southern Suburbs, from Delft and Mitchells Plain to Wynberg and Claremont.',
    body: [
      'Palisade and clearview are the most requested fences here, often mounted on an existing wall to add height and security without starting from scratch. Many clients add a sliding gate and gate motor at the same time.',
      'Tell us your suburb when you request a quote and we will arrange a site visit.',
    ],
    hero: 'clearview-infill-wall-front-yard',
    photos: ['palisade-fence-on-wall', 'clearview-infill-boundary-wall', 'mesh-sliding-gate-driveway', 'pedestrian-gate-yellow-house'],
  },
  {
    slug: 'winelands',
    name: 'Winelands & Paarl',
    lines: ['Paarl &', 'Winelands'],
    suburbs: ['Paarl', 'Wellington', 'Stellenbosch', 'Somerset West', 'Strand', 'Klapmuts', 'Franschhoek'],
    metaTitle: 'Fencing & Gates Paarl, Stellenbosch, Somerset West | Elrhon Fencing',
    metaDescription:
      'High-security clearview fencing, palisade, gates and gate automation in Paarl, Stellenbosch, Wellington and Somerset West. Elrhon Fencing fenced SAPS Academy Paarl. Free quotes: 084 762 8699.',
    keywords: ['fencing Paarl', 'clearview fencing Stellenbosch', 'security fencing Winelands', 'palisade fencing Somerset West', 'gates Wellington', 'fencing contractors Paarl'],
    intro:
      'Our work in the Winelands includes the high-security clearview fence at SAPS Academy Paarl, and we take on homes, farms and businesses across Paarl, Stellenbosch, Wellington and Somerset West.',
    body: [
      'Larger plots and farm boundaries often suit long runs of clearview or galvanised palisade, with sliding gates and gate motors at the entrances.',
      'Contact us with the size of the job and your location and we will plan a site visit.',
    ],
    hero: 'high-security-fence-saps-academy-paarl',
    photos: ['high-security-fence-saps-academy-paarl', 'mesh-fence-mountain-backdrop', 'clearview-fence-mountain-view', 'pedestrian-gate-spikes'],
  },
  {
    slug: 'cape-town-atlantic-seaboard',
    name: 'Cape Town City & Atlantic',
    lines: ['City &', 'Atlantic'],
    suburbs: ['Cape Town CBD', 'Woodstock', 'Observatory', 'Pinelands', 'Milnerton', 'Montague Gardens', 'Table View', 'Bloubergstrand', 'Parklands', 'Sea Point'],
    metaTitle: 'Fencing & Gates Cape Town, Milnerton, Table View | Elrhon Fencing',
    metaDescription:
      'Fencing and gate installation in Cape Town CBD, Pinelands, Milnerton, Montague Gardens, Table View and Blouberg: clearview, palisade, slatted fencing, gates, motors and electric fencing. Free quotes: 084 762 8699.',
    keywords: ['fencing Cape Town', 'fencing contractors Cape Town', 'clearview fencing Milnerton', 'slatted fencing Table View', 'palisade fencing Montague Gardens', 'gate installers Cape Town'],
    intro:
      'We fence homes and businesses from the City Bowl edge out along the West Coast road to Milnerton, Table View and Blouberg.',
    body: [
      'Close to the sea, galvanised and powder-coated finishes matter even more, and we will recommend the right finish for your site. Slatted fencing is a popular choice for modern homes in this area.',
      'For business parks such as Montague Gardens we install clearview and palisade perimeters with automated sliding gates.',
    ],
    hero: 'slatted-fence-spikes',
    photos: ['slatted-fence-spikes', 'clearview-fence-tops-spar', 'galvanised-palisade-commercial', 'automated-mesh-gate'],
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);
