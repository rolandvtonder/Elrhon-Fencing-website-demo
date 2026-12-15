import type {Faq} from './services';

/**
 * Guide pages: helpful articles that answer what people type into Google
 * ("clearview or palisade?", "do I need an electric fence certificate?").
 * They link to the service pages, which helps those rank too.
 *
 * Keep them factual. No prices and no claims about registrations unless
 * Alfonso confirms them.
 */

export type GuideSection = {
  h: string;
  p: string[];
  list?: string[];
  table?: {head: string[]; rows: string[][]};
};

export type Guide = {
  slug: string;
  title: string;
  lines: [string, string];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  hero: string;
  readMins: number;
  published: string;
  intro: string;
  /** The short answer, shown first for people in a hurry. */
  answer: string;
  sections: GuideSection[];
  faqs?: Faq[];
  services: string[];
};

export const guides: Guide[] = [
  {
    slug: 'clearview-vs-palisade-fencing',
    title: 'Clearview vs palisade fencing: which is right for your property?',
    lines: ['Clearview vs', 'Palisade'],
    metaTitle: 'Clearview vs Palisade Fencing: Which Is Better? | Cape Town Guide | Elrhon Fencing',
    metaDescription:
      'Clearview or palisade? Compare security, looks, cost and durability of the two most popular security fences in Cape Town, with a side-by-side table, from Elrhon Fencing.',
    keywords: ['clearview vs palisade', 'clearview or palisade fencing', 'best security fence South Africa', 'palisade vs clearview cost', 'which fence is best Cape Town'],
    hero: 'clearview-fence-anti-climb-spikes',
    readMins: 4,
    published: '2026-12-15',
    intro: 'They are the two fences we are asked about most. Both are strong steel security fences, but they suit different properties, budgets and looks.',
    answer:
      'Choose clearview if you want the hardest fence to climb and cut, with a modern, very see-through look. Choose palisade for a tough, classic fence that is often more affordable over long boundaries. Both can be galvanised or powder coated, and both work with matching gates and electric fencing.',
    sections: [
      {
        h: 'How each fence is made',
        p: [
          'Clearview is a welded steel mesh with very small, narrow openings, fixed to steel posts. The mesh is so tight that you cannot get fingers or toes into it.',
          'Palisade is made of upright steel pales with pointed tops, bolted to horizontal rails and fixed to posts set in concrete. It is the classic South African security fence.',
        ],
      },
      {
        h: 'Security',
        p: [
          'Clearview is the harder of the two to get over. With no finger or toe holds it is very difficult to climb, and the dense welded mesh takes a long time to cut. That is why it is used on high-security sites such as SAPS Academy Paarl.',
          'Palisade is also strong, and its pointed tops discourage climbing, but the rails and the gaps between pales can give a determined climber something to hold. Adding a spike or razor topping, or an electric fence, raises the security of either fence.',
        ],
      },
      {
        h: 'Looks and visibility',
        p: [
          'Both fences let you see through them, which is good for security: neighbours, patrols and cameras can see your property. Clearview looks cleaner and more modern from a distance and almost disappears against a garden.',
          'Palisade has a more traditional look. In galvanised silver it is practical and industrial; in black or bronze powder coat with spear tops it can look quite decorative in front of a home.',
        ],
      },
      {
        h: 'Cost',
        p: [
          'Prices depend on length, height, finish, gates and the ground, so the only way to compare properly is a quote for your property. As a general rule, palisade is often the more budget-friendly option over long runs, while clearview costs more for its extra security.',
          'We are happy to quote both options side by side so you can decide.',
        ],
      },
      {
        h: 'Side by side',
        p: [],
        table: {
          head: ['', 'Clearview', 'Palisade'],
          rows: [
            ['Climb resistance', 'Very high: no finger or toe holds', 'Good: pointed tops deter climbing'],
            ['Cut resistance', 'High: dense welded mesh', 'High: heavy steel pales'],
            ['Visibility', 'Very open', 'Open'],
            ['Look', 'Modern and clean', 'Classic, or decorative with spear tops'],
            ['Typical cost', 'Usually higher per metre', 'Often lower per metre'],
            ['Best for', 'Homes, schools, high-security sites', 'Long boundaries, industrial sites, budgets'],
          ],
        },
      },
      {
        h: 'Durability',
        p: [
          'Both are made of steel and both last for many years when the finish is right. Galvanising protects against rust, which matters near the coast; a powder coat adds colour and another layer of protection. Neither needs much maintenance beyond an occasional check of gates and fixings.',
        ],
      },
    ],
    faqs: [
      {q: 'Can I use both on one property?', a: 'Yes. A common choice is clearview along the street front, where looks and security matter most, and palisade along longer side or back boundaries.'},
      {q: 'Can I add an electric fence to clearview or palisade?', a: 'Yes. An electric fence can be added on top of either for extra security.'},
    ],
    services: ['clearview-fencing', 'palisade-fencing', 'electric-fencing'],
  },
  {
    slug: 'electric-fence-certificate-efc',
    title: 'Electric fence certificates (EFC): what Cape Town homeowners need to know',
    lines: ['Electric Fence', 'Certificates'],
    metaTitle: 'Electric Fence Certificate (EFC) South Africa: When You Need One | Elrhon Fencing',
    metaDescription:
      'What is an Electric Fence System Certificate of Compliance (EFC)? When you need one, who issues it, and how it differs from an electrical CoC. A plain-language guide for Cape Town homeowners.',
    keywords: ['electric fence certificate', 'EFC certificate', 'electric fence compliance certificate South Africa', 'electric fence certificate selling house', 'electric fence regulations Cape Town'],
    hero: 'electric-fence-on-wall',
    readMins: 4,
    published: '2026-12-15',
    intro:
      'If you have, or want, an electric fence, sooner or later someone will ask for the EFC, usually when you sell your home. Here is what it is and when you need one.',
    answer:
      'An EFC (Electric Fence System Certificate of Compliance) confirms that an electric fence meets South African safety requirements. Since 1 October 2012 one is needed for new electric fences and for changes to existing ones, and it is normally required when a property with an electric fence is sold. It must be issued by a registered electric fence installer.',
    sections: [
      {
        h: 'What is an EFC?',
        p: [
          'The Electric Fence System Certificate of Compliance, or EFC, is a certificate that an electric fence system has been installed safely and meets the national standard for electric fences (SANS 10222-3). The requirement comes from the Electrical Machinery Regulations of 2011, made under the Occupational Health and Safety Act, which took effect on 1 October 2012.',
        ],
      },
      {
        h: 'When do you need one?',
        p: ['In general, you will need an EFC:'],
        list: [
          'When a new electric fence is installed.',
          'When an existing electric fence is altered or extended.',
          'When a property with an electric fence is sold. Your conveyancer will normally ask for a valid EFC before transfer.',
        ],
      },
      {
        h: 'Who can issue it?',
        p: [
          'Only a registered electric fence installer may issue an EFC. Before work starts, ask whoever installs or certifies your fence to confirm their registration.',
        ],
      },
      {
        h: 'What gets checked',
        p: ['An inspection looks at whether the whole system is safe and installed correctly. That generally includes:'],
        list: [
          'The energiser and how it is installed.',
          'Earthing.',
          'Brackets, insulators and wire strands.',
          'Clearly visible warning signs, including at gates and access points.',
          'Where the fence is placed, so it is safe for people on both sides.',
        ],
      },
      {
        h: 'EFC vs electrical certificate of compliance',
        p: [
          'An EFC is not the same as the electrical certificate of compliance (CoC) for your home’s wiring. When you sell a property with an electric fence you will usually need both, and they are issued separately.',
        ],
      },
      {
        h: 'Tips if you are getting an electric fence',
        p: [],
        list: [
          'Ask about the EFC up front, before the fence goes in, not when you sell.',
          'Keep the certificate with your house documents.',
          'If you change or extend the fence later, check whether a new certificate is needed.',
          'Pair it with a strong physical fence such as clearview or palisade for layered security.',
        ],
      },
      {
        h: 'Please note',
        p: [
          'This guide is general information, not legal advice. Regulations can change, so check the current requirements with a registered electric fence installer or your conveyancer.',
        ],
      },
    ],
    faqs: [
      {q: 'Does an old electric fence need an EFC when I sell?', a: 'Usually, yes. When a property with an electric fence is transferred, a valid EFC is normally required. Your conveyancer can confirm what is needed for your sale.'},
      {q: 'Is the EFC the same as an electrical compliance certificate?', a: 'No. The EFC covers the electric fence system only. The electrical certificate of compliance covers the electrical installation of the building.'},
    ],
    services: ['electric-fencing', 'clearview-fencing', 'palisade-fencing'],
  },
  {
    slug: 'sliding-gate-vs-swing-gate',
    title: 'Sliding gate or swing gate: how to choose for your driveway',
    lines: ['Sliding or', 'Swing gate?'],
    metaTitle: 'Sliding Gate vs Swing Gate: Which Is Best for Your Driveway? | Elrhon Fencing',
    metaDescription:
      'Sliding or swing gate? Compare space, slopes, automation and wind to choose the right driveway gate. A practical guide from Cape Town gate installers Elrhon Fencing.',
    keywords: ['sliding gate vs swing gate', 'sliding or swing gate', 'driveway gate options', 'best driveway gate Cape Town', 'swing gate motor vs sliding gate motor'],
    hero: 'double-swing-gate-mesh',
    readMins: 3,
    published: '2026-12-15',
    intro: 'Your driveway gate is the part of your boundary you use every day. Picking the right type comes down to space, slope and how you want to automate it.',
    answer:
      'For most suburban driveways a sliding gate is the better choice, as long as there is room along the wall next to the opening for the gate to slide into. Choose a swing gate when there is no room for a sliding gate to run back, or for wide entrances where double leaves make sense, provided the area the gates swing over is clear and fairly level.',
    sections: [
      {
        h: 'Space is the deciding factor',
        p: [
          'A sliding gate opens by running along a track beside the opening, so you need a straight stretch of wall or fence next to the driveway that is about as long as the opening itself.',
          'A swing gate opens on hinges, so it needs clear space inside the property for each leaf to swing through. Parked cars, steps or a short driveway can get in the way.',
        ],
      },
      {
        h: 'Slopes',
        p: [
          'A sliding gate needs a level track. If the driveway rises steeply from the street, a gate swinging inwards can hit the ground before it is fully open. Either way, we check the levels on site and tell you what will work.',
        ],
      },
      {
        h: 'Automation',
        p: [
          'Both types can be automated. A sliding gate uses one motor beside the gate. A double swing gate usually needs a motor arm on each leaf. Sliding gate motors are very common in South Africa and are simple to protect with an anti-theft cage.',
        ],
      },
      {
        h: 'Wind',
        p: [
          'Large, solid swing gates can catch Cape Town’s wind like a sail, which strains the hinges and motors. Mesh and palisade gates let the wind through, and sliding gates are far less affected.',
        ],
      },
      {
        h: 'Side by side',
        p: [],
        table: {
          head: ['', 'Sliding gate', 'Swing gate'],
          rows: [
            ['Space needed', 'Room along the wall beside the opening', 'Clear area inside for the leaves to swing'],
            ['Slopes', 'Needs a level track', 'Can struggle if the driveway rises inwards'],
            ['Automation', 'One motor', 'Usually one motor per leaf'],
            ['Wind', 'Little effect', 'Large solid leaves can catch wind'],
            ['Best for', 'Most suburban driveways', 'Wide entrances, no room to slide'],
          ],
        },
      },
      {
        h: 'Don’t forget a pedestrian gate',
        p: [
          'A separate pedestrian gate means you don’t have to open the driveway every time someone walks in or out. It is more secure and saves wear on your gate motor. A lock box keeps the lock protected from tampering.',
        ],
      },
    ],
    faqs: [
      {q: 'Can my sliding gate be motorised later?', a: 'Yes. Every sliding gate we build is ready to take a gate motor, so you can automate it now or later.'},
      {q: 'Which gate is more secure?', a: 'Both can be very secure when built properly and fitted with good locks or a motor. The design of the gate (clearview mesh, palisade or slatted) matters as much as whether it slides or swings.'},
    ],
    services: ['sliding-swing-gates', 'gate-automation', 'clearview-fencing'],
  },
  {
    slug: 'fencing-cost-cape-town',
    title: 'How much does fencing cost in Cape Town? What goes into a quote',
    lines: ['What fencing', 'Costs'],
    metaTitle: 'How Much Does Fencing Cost in Cape Town? Price Factors Explained | Elrhon Fencing',
    metaDescription:
      'What affects the price of a fence, gate or gate motor in Cape Town, how to compare quotes fairly, and simple ways to save. A plain guide from Elrhon Fencing. Free quotes: 084 762 8699.',
    keywords: ['fencing cost Cape Town', 'fencing prices Cape Town', 'how much does a fence cost', 'clearview fencing price', 'palisade fencing price per metre', 'fencing quote Cape Town'],
    hero: 'palisade-fence-installation',
    readMins: 4,
    published: '2026-12-15',
    intro:
      '“How much per metre?” is the first question most people ask. The honest answer is that it depends, and here is exactly what it depends on, so you can compare quotes with confidence.',
    answer:
      'The price of a fence depends mainly on the type of fence, the total length, the height, the finish, how it is mounted, the number of gates, and the condition of the ground. The only accurate price is a written quote after someone has measured your property, which we do for free.',
    sections: [
      {
        h: 'The main things that set the price',
        p: [],
        list: [
          'Type of fence: clearview, palisade, slatted or electric each use different materials and labour.',
          'Length: most fencing is priced by the metre or by the panel, so the total run matters most.',
          'Height: taller fences need taller, stronger posts and more steel.',
          'Finish: galvanised, powder coated, or both, and the colour you choose.',
          'Mounting: in concrete footings, on top of an existing wall, or between pillars.',
          'Gates and motors: each gate is made to measure; motors, remotes and anti-theft cages are extra.',
          'The site: slopes, rock, tree roots, or an old fence and rubble to remove.',
        ],
      },
      {
        h: 'How to compare quotes fairly',
        p: ['Two quotes can look very different simply because they are for different things. Check that each one covers:'],
        list: [
          'The same type and height of fence.',
          'The same finish (galvanised, powder coated or both).',
          'How posts are fixed, and whether concrete footings are included.',
          'Every gate, motor and extra you asked for.',
          'Removal of the old fence and rubble, if needed.',
          'A clear written total, so there are no surprises later.',
        ],
      },
      {
        h: 'Ways to save without cutting corners',
        p: [],
        list: [
          'Do several jobs in one visit: fence, gate and burglar bars quoted together.',
          'Mount on an existing wall if it is sound, instead of building full height from the ground.',
          'Choose a standard colour such as black or charcoal.',
          'Phase the work: install the fence and gate now, add the motor or electric fence later.',
        ],
      },
      {
        h: 'Getting your free quote',
        p: [
          'Call or WhatsApp 084 762 8699 with your suburb and what you need. Photos and rough measurements help. We arrange a site visit, measure up, and give you a free written quotation with no obligation.',
        ],
      },
    ],
    faqs: [
      {q: 'Why don’t you list prices per metre?', a: 'Because two fences of the same length can cost very different amounts once height, finish, mounting, gates and ground conditions are taken into account. A free site visit gives you a price you can rely on.'},
      {q: 'Is the quote really free?', a: 'Yes. The site visit and written quote are free, with no obligation to go ahead.'},
    ],
    services: ['clearview-fencing', 'palisade-fencing', 'sliding-swing-gates'],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
