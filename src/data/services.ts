/**
 * Every service page is built from this list: copy, photos, FAQs and the
 * keywords Google sees. Photos are referred to by their slug in photos.json.
 */

export type Faq = {q: string; a: string};

export type Service = {
  slug: string;
  name: string;
  /** Big display heading: second line is set in italic. */
  lines: [string, string];
  /** One line for cards and the menu. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  sections: {h: string; p: string[]}[];
  features: string[];
  suits: string[];
  faqs: Faq[];
  hero: string;
  photos: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: 'clearview-fencing',
    name: 'Clearview Fencing',
    lines: ['Clearview', 'Fencing'],
    short: 'Strong, modern see-through mesh fencing that keeps your view and keeps intruders out.',
    metaTitle: 'Clearview Fencing Cape Town | Supply & Installation | Elrhon Fencing',
    metaDescription:
      'Clearview and welded mesh fencing installed across Cape Town and the Western Cape. High-security, anti-climb mesh for homes, businesses and schools. Free quotes: 084 762 8699.',
    keywords: ['clearview fencing Cape Town', 'clearview fence installers', 'mesh fencing Cape Town', '358 security fencing', 'anti-climb fencing', 'welded mesh fence Bellville'],
    intro:
      'Clearview fencing is a welded steel mesh with openings so small that fingers and toes cannot get a grip, which makes it very hard to climb or cut, while you can still see straight through it. It is the fence we install most, from front gardens in Bellville to the high-security perimeter at SAPS Academy Paarl.',
    sections: [
      {
        h: 'Why clearview?',
        p: [
          'A solid wall hides an intruder as well as it hides you. Clearview keeps sight lines open, so neighbours, patrols and cameras can see your property, and it lets light and breeze through your garden.',
          'The tight mesh gives no foothold for climbing and resists bolt cutters far better than ordinary diamond mesh. Add a spike or razor topping for extra security.',
        ],
      },
      {
        h: 'Built around your boundary',
        p: [
          'We fit clearview as a full free-standing fence, as infill panels between plastered pillars, or on top of an existing low wall. Matching mesh gates, sliding or swing, keep the whole boundary looking like one job.',
          'Panels and posts are available galvanised or powder coated (black and charcoal are the most popular, but white, brown and green are possible) to suit your home.',
        ],
      },
    ],
    features: ['Anti-climb, anti-cut welded mesh', 'See-through: keeps light and visibility', 'Free-standing, on a wall or between pillars', 'Galvanised or powder-coated finish', 'Optional spike or razor topping', 'Matching sliding and swing gates'],
    suits: ['Homes and townhouses', 'Schools and crèches', 'Shops and shopping centres', 'Factories and yards', 'Government and police sites'],
    faqs: [
      {q: 'Is clearview fencing better than palisade?', a: 'Both are strong. Clearview is harder to climb and cut because of the tight mesh and it looks more modern; palisade is very robust and usually more budget-friendly over long runs. We are happy to quote both so you can compare.'},
      {q: 'Can you put clearview panels on top of my existing wall?', a: 'Yes. Mounting clearview on a low wall or between existing pillars is one of the most common jobs we do, as long as the wall is sound enough to take the posts.'},
      {q: 'Do you install clearview for businesses?', a: 'Yes. Our clearview work includes retail stores and the SAPS Academy in Paarl, as well as many homes across Cape Town.'},
      {q: 'How much does clearview fencing cost?', a: 'It depends on the length, height, finish, gates and ground conditions. We measure on site and give you a free, written quote.'},
    ],
    hero: 'clearview-fence-razor-top',
    photos: ['clearview-fence-anti-climb-spikes', 'clearview-fence-corner-property', 'mesh-fence-mountain-backdrop', 'clearview-infill-boundary-wall', 'high-security-fence-saps-academy-paarl', 'clearview-fence-anti-climb-garden'],
    related: ['sliding-swing-gates', 'palisade-fencing', 'electric-fencing'],
  },
  {
    slug: 'palisade-fencing',
    name: 'Palisade Fencing',
    lines: ['Palisade', 'Fencing'],
    short: 'Durable, reliable galvanised or powder-coated palisade for homes, businesses and industrial sites.',
    metaTitle: 'Palisade Fencing Cape Town | Galvanised & Powder Coated | Elrhon Fencing',
    metaDescription:
      'Galvanised and powder-coated palisade fencing and spear-top fencing installed in Cape Town, Bellville and the Western Cape. Residential, commercial and industrial. Free quotes: 084 762 8699.',
    keywords: ['palisade fencing Cape Town', 'galvanised palisade fence', 'palisade fencing Bellville', 'spear top fencing', 'steel palisade installers', 'industrial palisade fencing'],
    intro:
      'Palisade is a classic South African security fence: strong steel pales with pointed tops, fixed to rails and set in concrete. It stands up to years of Cape weather and gives a clear message to anyone thinking of climbing over.',
    sections: [
      {
        h: 'Galvanised or powder coated',
        p: [
          'Hot-dip galvanised palisade keeps its silver finish and resists rust, which makes it a practical choice near the coast and on long commercial boundaries.',
          'For homes, many clients choose a black or bronze powder coat with spear tops for a neater, more decorative look. We have installed both across the Northern Suburbs and beyond.',
        ],
      },
      {
        h: 'On the ground or on a wall',
        p: [
          'We install palisade as a full-height fence set in concrete footings, or on top of an existing low wall. Matching palisade sliding gates and pedestrian gates finish the boundary.',
        ],
      },
    ],
    features: ['Strong steel pales with pointed tops', 'Galvanised or powder-coated finish', 'Spear-top and triple-spike options', 'Set in concrete or mounted on a wall', 'Matching sliding and pedestrian gates', 'Low maintenance'],
    suits: ['Homes and front gardens', 'Shops and offices', 'Industrial yards and warehouses', 'Schools and sports fields', 'Vacant plots'],
    faqs: [
      {q: 'Will galvanised palisade rust?', a: 'Hot-dip galvanising protects the steel against rust for many years, which is why it is popular for coastal and commercial sites. A powder coat over galvanising adds colour and another layer of protection.'},
      {q: 'Can palisade be put on top of my wall?', a: 'Yes. Palisade can be bolted onto a sound boundary wall, or installed full height from the ground.'},
      {q: 'Do you make palisade gates as well?', a: 'Yes. We supply and install matching palisade sliding gates and pedestrian gates, and can motorise the sliding gate.'},
    ],
    hero: 'palisade-fence-triple-spike',
    photos: ['galvanised-palisade-fence-home', 'black-spear-top-palisade', 'bronze-palisade-gravel-garden', 'black-palisade-townhouse', 'galvanised-palisade-commercial', 'palisade-fence-installation'],
    related: ['clearview-fencing', 'sliding-swing-gates', 'gate-automation'],
  },
  {
    slug: 'slatted-fencing',
    name: 'Slatted & Privacy Fencing',
    lines: ['Slatted', 'Fencing'],
    short: 'Modern horizontal slatted steel fencing and gates for privacy without a solid wall.',
    metaTitle: 'Slatted Fencing Cape Town | Horizontal Privacy Fences & Gates | Elrhon Fencing',
    metaDescription:
      'Modern horizontal slatted steel fencing and slatted gates for privacy and security in Cape Town and the Western Cape. Custom heights and finishes. Free quotes: 084 762 8699.',
    keywords: ['slatted fencing Cape Town', 'horizontal slat fence', 'privacy fencing Cape Town', 'slatted gates', 'modern steel fence', 'slatted fence Bellville'],
    intro:
      'Horizontal slatted fencing gives a home a clean, modern front with far more privacy than mesh or palisade. Steel slats are spaced to block direct views while still letting air through, and we can add a spike topping for security.',
    sections: [
      {
        h: 'Privacy that still looks open',
        p: [
          'The gaps between the slats soften the boundary and cast great shadow lines, yet from the street the eye cannot see much of what is behind. It is ideal for front gardens, pool areas and side passages.',
          'We build matching slatted pedestrian gates and driveway gates so the whole frontage reads as one design.',
        ],
      },
    ],
    features: ['Horizontal steel slats', 'Privacy with airflow', 'Powder-coated charcoal or black', 'Optional spike topping', 'Matching slatted gates', 'Made to your height and length'],
    suits: ['Modern homes', 'Pool and patio areas', 'Side passages', 'Townhouse complexes', 'Offices and showrooms'],
    faqs: [
      {q: 'How much privacy does slatted fencing give?', a: 'The slat spacing is chosen to block most direct views from the street while letting air through. Tell us how private you want it and we will space the slats to suit.'},
      {q: 'Can you make a matching gate?', a: 'Yes, we make slatted pedestrian and driveway gates to match the fence.'},
    ],
    hero: 'slatted-fence-horizontal-steel',
    photos: ['slatted-fence-spikes', 'slatted-pedestrian-gate', 'slatted-fence-horizontal-steel'],
    related: ['sliding-swing-gates', 'clearview-fencing', 'gate-automation'],
  },
  {
    slug: 'sliding-swing-gates',
    name: 'Sliding & Swing Gates',
    lines: ['Sliding &', 'Swing Gates'],
    short: 'Driveway sliding gates, double swing gates and pedestrian gates made to match your fence.',
    metaTitle: 'Sliding Gates & Swing Gates Cape Town | Driveway Gates | Elrhon Fencing',
    metaDescription:
      'Sliding gates, swing gates and pedestrian gates made and installed in Cape Town and the Western Cape. Mesh, palisade and slatted designs, ready for a gate motor. Free quotes: 084 762 8699.',
    keywords: ['sliding gates Cape Town', 'driveway gates Cape Town', 'swing gates', 'pedestrian gates', 'gate installers Bellville', 'mesh sliding gate'],
    intro:
      'A gate is the part of your boundary you use every day, so it has to run smoothly and lock properly for years. We make sliding gates, double swing gates and pedestrian gates to match clearview, palisade or slatted fencing.',
    sections: [
      {
        h: 'Sliding gates',
        p: [
          'Sliding gates run along a track at the bottom and are the first choice for most driveways, because they do not need space to swing into. We set the track and guide rollers so the gate runs straight, and every sliding gate we build is ready to take a gate motor now or later.',
        ],
      },
      {
        h: 'Swing and pedestrian gates',
        p: [
          'Double swing gates suit wide entrances and properties without room for a sliding track. Pedestrian gates give people a separate way in, with a lock box so the lock is protected from tampering.',
        ],
      },
    ],
    features: ['Sliding, double swing and pedestrian gates', 'Mesh, palisade and slatted designs', 'Made to match your fence', 'Ready for a gate motor', 'Lock boxes on pedestrian gates', 'Galvanised or powder coated'],
    suits: ['Home driveways', 'Townhouse complex entrances', 'Business parking', 'Yards and warehouses'],
    faqs: [
      {q: 'Should I choose a sliding or a swing gate?', a: 'If you have space along the wall next to the opening, a sliding gate is usually best. If the driveway slopes or there is no room for a track, a swing gate may be better. We advise on site.'},
      {q: 'Can you add a motor later?', a: 'Yes. Our sliding gates are built so a gate motor can be fitted at any time.'},
      {q: 'Can you replace just my gate and keep the wall?', a: 'Yes, we regularly replace old gates and fit new ones into existing pillars and walls.'},
    ],
    hero: 'sliding-gate-paved-driveway',
    photos: ['sliding-gate-western-cape', 'double-swing-gate-mesh', 'pedestrian-gate-yellow-house', 'galvanised-sliding-gate', 'sliding-gate-carport', 'pedestrian-gate-lock-box'],
    related: ['gate-automation', 'clearview-fencing', 'slatted-fencing'],
  },
  {
    slug: 'gate-automation',
    name: 'Gate Motors & Automation',
    lines: ['Gate', 'Automation'],
    short: 'Gate motors, remotes and anti-theft brackets for convenience, safety and peace of mind.',
    metaTitle: 'Gate Motors & Gate Automation Cape Town | Installation | Elrhon Fencing',
    metaDescription:
      'Gate motor installation and gate automation in Cape Town and the Western Cape: sliding gate motors, remotes and anti-theft cages. Automate a new or existing gate. Free quotes: 084 762 8699.',
    keywords: ['gate motor installation Cape Town', 'gate automation Cape Town', 'sliding gate motor', 'gate motor Bellville', 'gate remotes', 'gate motor anti-theft bracket'],
    intro:
      'With an automated gate you can open up from the car with one press of a remote, which means less time sitting in the driveway and more safety at night. We fit gate motors to the gates we build and to existing gates that are in good working order.',
    sections: [
      {
        h: 'Safety and convenience',
        p: [
          'An automated gate closes behind you, so it is never left open by accident. Remotes can be added for every member of the household.',
          'We can fit a steel anti-theft cage over the motor, because gate motors are a common target for theft.',
        ],
      },
      {
        h: 'Automating an existing gate',
        p: [
          'Before we motorise an existing gate we check that it runs freely on its track and that the rollers and guides are sound. A gate that runs smoothly by hand makes the motor last longer.',
        ],
      },
    ],
    features: ['Sliding gate motors', 'Remote controls', 'Anti-theft motor cages', 'New and existing gates', 'Gate checked and set up for smooth running', 'Advice on the right motor for your gate'],
    suits: ['Home driveways', 'Townhouse complexes', 'Business and staff parking', 'Yards and depots'],
    faqs: [
      {q: 'Can you motorise my existing gate?', a: 'In most cases, yes. We first check that the gate runs smoothly and that the track, rollers and guides are in good condition, and tell you if anything needs fixing first.'},
      {q: 'Why fit an anti-theft cage?', a: 'Gate motors are a common target for theft. A steel cage bolted over the motor makes it much harder to remove.'},
      {q: 'Can I get extra remotes?', a: 'Yes, ask us for extra remotes for your household when we install or at any time afterwards.'},
    ],
    hero: 'gate-motor-anti-theft-cage',
    photos: ['sliding-gate-motor', 'gate-remote-control', 'automated-mesh-gate', 'sliding-gate-carport'],
    related: ['sliding-swing-gates', 'electric-fencing', 'clearview-fencing'],
  },
  {
    slug: 'electric-fencing',
    name: 'Electric Fencing',
    lines: ['Electric', 'Fencing'],
    short: 'Quality electric fencing systems that deter intruders and protect your property 24/7.',
    metaTitle: 'Electric Fencing Cape Town | Wall-Top Electric Fences | Elrhon Fencing',
    metaDescription:
      'Electric fencing for walls and fences in Cape Town and the Western Cape. Wall-top electric fences that deter intruders 24/7, added to new or existing boundaries. Free quotes: 084 762 8699.',
    keywords: ['electric fencing Cape Town', 'electric fence installation', 'wall top electric fence', 'electric fencing Bellville', 'electric fence on wall', 'security fencing Cape Town'],
    intro:
      'An electric fence on top of your wall or fence turns the boundary into an active deterrent. Strands on insulated brackets run along the top of the wall, so anyone trying to climb over meets the electric fence first.',
    sections: [
      {
        h: 'On walls and fences',
        p: [
          'We add electric fencing on top of precast walls, plastered walls and existing fences, angled to suit your boundary. It works well alongside clearview or palisade for layered security.',
        ],
      },
      {
        h: 'Compliance',
        p: [
          'In South Africa an electric fence needs an Electric Fence System Certificate of Compliance (EFC). Ask us about this when you request your quote, especially if you are selling or insuring your property.',
        ],
      },
    ],
    features: ['Wall-top and fence-top systems', 'Insulated brackets and strands', 'Works with clearview and palisade', 'New installs and add-ons', '24/7 deterrent', 'Neat, straight runs'],
    suits: ['Homes with boundary walls', 'Townhouse complexes', 'Businesses and yards'],
    faqs: [
      {q: 'Can you add an electric fence to my existing wall?', a: 'Yes. Wall-top electric fencing is the most common way we install it, on precast and plastered walls.'},
      {q: 'Do I need a certificate for an electric fence?', a: 'Yes. South African regulations require an Electric Fence System Certificate of Compliance (EFC), which you will usually need when you sell the property. Ask us about it when you request a quote.'},
    ],
    hero: 'electric-fence-on-wall',
    photos: ['electric-fence-on-wall'],
    related: ['clearview-fencing', 'palisade-fencing', 'gate-automation'],
  },
  {
    slug: 'burglar-bars',
    name: 'Burglar Bars',
    lines: ['Burglar', 'Bars'],
    short: 'Steel burglar bars made to measure for windows and openings.',
    metaTitle: 'Burglar Bars Cape Town | Made to Measure Window Bars | Elrhon Fencing',
    metaDescription:
      'Made-to-measure steel burglar bars for windows and openings in Cape Town, Bellville and the Western Cape, from the team behind Elrhon Fencing. Free quotes: 084 762 8699.',
    keywords: ['burglar bars Cape Town', 'burglar bars Bellville', 'window burglar bars', 'steel burglar bars', 'security bars Cape Town'],
    intro:
      'A good fence keeps people off your property; burglar bars keep them out of your home. We measure every window and opening and fit steel burglar bars that are secure and neat.',
    sections: [
      {
        h: 'Made to measure',
        p: [
          'Every window is different, so we measure on site and make bars to fit. Choose a finish that matches your windows and the rest of your fencing and gates.',
          'Ask about burglar bars when we quote for your fence or gate, and we will include everything in one visit.',
        ],
      },
    ],
    features: ['Measured on site', 'Steel bars made to fit', 'Finish to match your home', 'Quoted with your fence or gate'],
    suits: ['Houses and flats', 'Offices and shops', 'Outbuildings and garages'],
    faqs: [
      {q: 'Can I get burglar bars quoted with my fence?', a: 'Yes, we can measure for burglar bars on the same visit as your fence or gate and give you one quote.'},
    ],
    hero: 'mesh-panels-workshop',
    photos: [],
    related: ['clearview-fencing', 'sliding-swing-gates', 'electric-fencing'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/**
 * "What affects the price" on each service page. No rand amounts: every job
 * is measured and quoted on site, but people search for prices, so we explain
 * what goes into one.
 */
export type PriceFactor = {t: string; d: string};

export const priceFactors: Record<string, PriceFactor[]> = {
  'clearview-fencing': [
    {t: 'Length of the boundary', d: 'Clearview is priced per panel, so the total run in metres is the biggest factor.'},
    {t: 'Height', d: 'Taller panels need taller, stronger posts and more mesh.'},
    {t: 'How it is mounted', d: 'Free-standing in concrete footings, bolted on top of a wall, or fitted between pillars all take different work.'},
    {t: 'Finish and colour', d: 'Galvanised, powder coated, or both. Standard black and charcoal are usually the easiest to supply.'},
    {t: 'Spike or razor topping', d: 'Optional anti-climb toppings add security and some cost.'},
    {t: 'Gates', d: 'Each sliding, swing or pedestrian gate is made to measure and quoted on its own.'},
    {t: 'The ground', d: 'Slopes, rock, tree roots or an old fence to remove all add time on site.'},
  ],
  'palisade-fencing': [
    {t: 'Length and height', d: 'More metres and taller pales mean more steel and more posts.'},
    {t: 'Pale profile and tops', d: 'Spear tops, triple spikes and heavier pales each change the price.'},
    {t: 'Galvanised or powder coated', d: 'Hot-dip galvanising, a colour powder coat, or both.'},
    {t: 'On a wall or in the ground', d: 'Bolting onto a sound wall uses shorter pales; full height needs concrete footings.'},
    {t: 'Gates', d: 'Matching palisade sliding and pedestrian gates are quoted per gate.'},
    {t: 'Site preparation', d: 'Removing an old fence, levelling or working around obstacles.'},
  ],
  'slatted-fencing': [
    {t: 'Length and height', d: 'The size of the frontage sets how many slats and posts are needed.'},
    {t: 'Slat spacing', d: 'Closer slats give more privacy but use more steel.'},
    {t: 'Finish', d: 'Powder-coat colour and whether the steel is galvanised underneath.'},
    {t: 'Spike topping', d: 'An optional security topping along the top rail.'},
    {t: 'Matching gates', d: 'Slatted pedestrian and driveway gates are made to match.'},
    {t: 'Mounting', d: 'Free-standing or fixed onto an existing wall.'},
  ],
  'sliding-swing-gates': [
    {t: 'Opening width', d: 'Wider driveways need bigger, heavier gates.'},
    {t: 'Sliding, swing or pedestrian', d: 'Sliding gates need a track and guides; swing gates need strong hinge posts.'},
    {t: 'Design and material', d: 'Mesh, palisade or slatted, galvanised or powder coated.'},
    {t: 'Track and foundations', d: 'A sliding gate needs a level, solid track; some driveways need concrete work first.'},
    {t: 'Locks and hardware', d: 'Lock boxes, catches and stoppers.'},
    {t: 'Motor-ready or motorised', d: 'Every sliding gate we build can take a motor; fitting one now is quoted separately.'},
  ],
  'gate-automation': [
    {t: 'Gate size and weight', d: 'Heavier and longer gates need a stronger motor.'},
    {t: 'Condition of the gate', d: 'An existing gate may need track, roller or guide repairs before it is motorised.'},
    {t: 'Power at the gate', d: 'Whether there is already a power point close to where the motor will go.'},
    {t: 'Remotes', d: 'How many remotes the household needs.'},
    {t: 'Anti-theft cage', d: 'A steel cage over the motor is optional but recommended.'},
  ],
  'electric-fencing': [
    {t: 'Length of the boundary', d: 'The total run of wall or fence to be covered.'},
    {t: 'Number of strands', d: 'More strands mean a taller, harder-to-cross fence.'},
    {t: 'Brackets and mounting', d: 'Wall-top brackets, angled brackets or fence-top fittings.'},
    {t: 'Energiser and features', d: 'The energiser and any alarm or monitoring options.'},
    {t: 'Corners and gates', d: 'Each corner, gate and change in wall height needs extra work.'},
    {t: 'Certificate of compliance', d: 'Ask about the Electric Fence System Certificate of Compliance (EFC) when you quote.'},
  ],
  'burglar-bars': [
    {t: 'Number of windows', d: 'Every window is measured and made separately.'},
    {t: 'Window sizes', d: 'Bigger openings need more steel.'},
    {t: 'Design', d: 'Plain bars or a more decorative pattern.'},
    {t: 'Finish', d: 'Paint or powder-coat colour to match your frames.'},
  ],
};
