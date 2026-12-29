// Sharda v2 — Curated Real Photography & Slow-Travel Journal Data

const photoUrl = (filename) => new URL(`../../photos/${encodeURIComponent(filename)}`, import.meta.url).href;

export const SHARDA_LOCATION = {
  lat: 20.2844311,
  lng: 85.8344355,
  title: 'Sharda · Boutique Residence',
  neighbourhood: 'Unit 4, Madhusudan Nagar, Bhubaneswar',
  mapsUrl: 'https://maps.app.goo.gl/Zu7ijC2USb1SEVMz9'
};

export const BOOKING_CONFIG = {
  whatsappNumber: '919078988461',
  primaryPhone: '+91 90789 88461',
  primaryPhoneHref: 'tel:+919078988461',
  secondaryPhone: '+91 96922 51164',
  secondaryPhoneHref: 'tel:+919692251164',
  airbnbUrl: 'https://www.airbnb.co.in/rooms/1847913619338010608?adults=1&s=67&unique_share_id=859a544e-5d1e-4687-8dc0-ded8e936a218',
  bookingUrl: 'https://www.booking.com/Share-85nhDC',
  agodaUrl: 'https://www.agoda.com/sharda/hotel/bhubaneswar-in.html',
  addressLabel: 'Plot No. 1132, Old AG Colony, Unit 4, Madhusudan Nagar, Bhubaneswar, Odisha 751022'
};

export const GALLERY_PHOTOS = [
  {
    id: 'chambre-bed',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'King bed & bedside lighting',
    file: 'chambre-striped-bed.webp',
    src: photoUrl('chambre-striped-bed.webp'),
    orientation: 'portrait',
    featuredArch: true
  },
  {
    id: 'salon-vault',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Reading room & armchairs',
    file: 'salon-vaulted-ceiling.webp',
    src: photoUrl('salon-vaulted-ceiling.webp'),
    orientation: 'portrait',
    featuredArch: true
  },
  {
    id: 'chambre-full',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Bedroom, lounge & desk',
    file: 'chambre-full-view.webp',
    src: photoUrl('chambre-full-view.webp'),
    orientation: 'portrait'
  },
  {
    id: 'salon-armchairs',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Armchairs by the window',
    file: 'salon-armchairs-window.webp',
    src: photoUrl('salon-armchairs-window.webp'),
    orientation: 'portrait'
  },
  {
    id: 'chambre-niche',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Ochre corner shelf & sofa',
    file: 'chambre-corner-niche.webp',
    src: photoUrl('chambre-corner-niche.webp'),
    orientation: 'portrait'
  },
  {
    id: 'bain-overview',
    room: 'bain',
    roomLabel: 'La Salle de Bain',
    title: 'Shower panel & soaking tub',
    file: 'bain-full-overview.webp',
    src: photoUrl('bain-full-overview.webp'),
    orientation: 'portrait'
  },
  {
    id: 'salon-doorway',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Green panelled doorway',
    file: 'salon-scalloped-doorway.webp',
    src: photoUrl('salon-scalloped-doorway.webp'),
    orientation: 'portrait'
  },
  {
    id: 'chambre-view',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Bed looking to the lounge',
    file: 'chambre-bed-to-lounge.webp',
    src: photoUrl('chambre-bed-to-lounge.webp'),
    orientation: 'portrait'
  },
  {
    id: 'bain-vanity',
    room: 'bain',
    roomLabel: 'La Salle de Bain',
    title: 'Corner basin & mirror',
    file: 'bain-vanity-mirror.webp',
    src: photoUrl('bain-vanity-mirror.webp'),
    orientation: 'portrait'
  },
  {
    id: 'exterior-facade',
    room: 'exterior',
    roomLabel: 'Exterior',
    title: 'Sharda entrance at dusk',
    file: 'exterior-facade-evening.webp',
    src: photoUrl('exterior-facade-evening.webp'),
    orientation: 'landscape'
  }
];

export const SUITE_ROOMS = {
  salon: {
    id: 'salon',
    frenchLabel: 'Le Salon',
    title: 'The Green Room',
    description:
      'A quiet sitting and reading room with slipcovered armchairs, a round drum table, an open bookshelf, and a green-framed barred window over cool terrazzo floors, entered through a green panelled door.',
    angles: [
      {
        id: 'salon-vault',
        label: 'Seating & Window',
        src: photoUrl('salon-vaulted-ceiling.webp'),
        alt: 'Sitting room with ceiling fan, bookshelf, brown drum table, slipcovered armchairs, and green barred window',
        hotspots: [
          {
            x: 46,
            y: 18,
            h: 'mid',
            v: 'below',
            tight: true,
            tag: 'Ceiling',
            title: 'Ceiling Fan & Light',
            desc: 'A white ceiling fan and recessed light overhead above the sitting area.'
          },
          {
            x: 64,
            y: 49,
            tag: 'Window',
            title: 'Green-Framed Window',
            desc: 'Traditional iron-barred casement window in green, softened with patterned cream curtains.'
          },
          {
            x: 15,
            y: 58,
            tag: 'Reading Corner',
            title: 'Open Bookshelf',
            desc: 'A tall white five-shelf bookcase stocked with paperbacks and travel reading beside the drawn curtain.'
          },
          {
            x: 34,
            y: 74,
            tag: 'Centrepiece',
            title: 'Round Drum Table',
            desc: 'A low upholstered brown drum table with a wooden top resting on speckled terrazzo flooring.'
          }
        ]
      },
      {
        id: 'salon-armchairs',
        label: 'Armchairs & Window',
        src: photoUrl('salon-armchairs-window.webp'),
        alt: 'Pair of dark slipcovered armchairs with cream pillows beside a green window, open doorway, and round coffee table',
        hotspots: [
          {
            x: 27,
            y: 22,
            tag: 'Window',
            title: 'Green Barred Window',
            desc: 'Deep-set green wooden window frames with horizontal iron grilles and cream curtains drawn inside.'
          },
          {
            x: 74,
            y: 47,
            tag: 'Seating',
            title: 'Slipcovered Armchairs',
            desc: 'Two wide dark brown slipcovered armchairs finished with textured cream cushions and dark seat pads.'
          },
          {
            x: 79,
            y: 69,
            tag: 'Table',
            title: 'World Atlas & Table',
            desc: 'A timber-topped round drum table holding a large illustrated atlas and smaller paperback.'
          }
        ]
      },
      {
        id: 'salon-doorway',
        label: 'Doorway',
        src: photoUrl('salon-scalloped-doorway.webp'),
        alt: 'Open green panelled door with painted scalloped frame looking through to the main chamber',
        hotspots: [
          {
            x: 35,
            y: 55,
            tag: 'Seating',
            title: 'Reading Armchair',
            desc: 'One of the slipcovered armchairs with a cream cushion waiting just inside the sitting room.'
          },
          {
            x: 62,
            y: 42,
            tag: 'Joinery',
            title: 'Green Panelled Door',
            desc: 'A tall solid door with vertical grooving and matte black handle opening straight into the sitting room.'
          },
          {
            x: 47,
            y: 50,
            tag: 'Layout',
            title: 'Through-View Corridor',
            desc: 'Looking past the doorway and terrazzo floor into the main chamber beyond.'
          }
        ]
      }
    ]
  },
  chambre: {
    id: 'chambre',
    frenchLabel: 'La Chambre',
    title: 'The Main Chamber & Study',
    description:
      'A bright room pairing a king bed with a dark slatted headboard and bedside sconces, a sofa and coffee table corner, a wall-mounted TV above a floating console, and a curved study desk by the green door.',
    angles: [
      {
        id: 'chambre-bed',
        label: 'King Bed',
        src: photoUrl('chambre-striped-bed.webp'),
        alt: 'King bed with dark slatted headboard and beige quilt beneath drawn cream curtains and bedside lamps',
        hotspots: [
          {
            x: 52,
            y: 36,
            tag: 'Window',
            title: 'Drawn Cream Curtains',
            desc: 'Patterned cream curtains hanging behind the headboard to soften daylight and add privacy.'
          },
          {
            x: 52,
            y: 55,
            tag: 'Rest',
            title: 'Slatted Wood Headboard',
            desc: 'Dark vertical-slat wooden headboard dressed with two pillows and a quilted beige bedspread.'
          },
          {
            x: 89,
            y: 46,
            tag: 'Lighting',
            title: 'Bedside Wall Sconces',
            desc: 'Matching glass globe wall lamps mounted on warm wood brackets beside bedside switchboards.'
          }
        ]
      },
      {
        id: 'chambre-wide',
        label: 'Wide View',
        src: photoUrl('chambre-sofa-bed-wide.webp'),
        alt: 'Wide view of the main chamber showing tripod lamp, dark sofa, glass coffee table, green window, arched mirror, king bed, and wardrobe',
        hotspots: [
          {
            x: 19,
            y: 29,
            tag: 'Window',
            title: 'Green Grilled Window',
            desc: 'Three-panel green window fitted with fine mesh and framed by cream curtains above the sofa.'
          },
          {
            x: 23,
            y: 54,
            tag: 'Lounge',
            title: 'Sofa & Coffee Table',
            desc: 'A dark three-seat sofa with cream cushions paired with a carved cream-base glass coffee table.'
          },
          {
            x: 47,
            y: 41,
            tag: 'Accent',
            title: 'Arched Floor Mirror',
            desc: 'A tall slim-framed arched mirror leaning between the seating area and the bedside.'
          },
          {
            x: 83,
            y: 37,
            tag: 'Storage',
            title: 'Built-In Wardrobe',
            desc: 'Tall white double-door wardrobe with slim side shelves tucked beside the king bed.'
          }
        ]
      },
      {
        id: 'chambre-tv',
        label: 'TV & Seating',
        src: photoUrl('chambre-tv-arch.webp'),
        alt: 'Wall-mounted TV and white floating console with glass coffee table, sofa, green doorway, and tripod lamp',
        hotspots: [
          {
            x: 20,
            y: 40,
            tag: 'Media Wall',
            title: 'TV & Floating Console',
            desc: 'A flat-screen TV mounted above a slim white floating console facing the seating area.'
          },
          {
            x: 61,
            y: 45,
            tag: 'Lighting',
            title: 'Wooden Tripod Lamp',
            desc: 'A slender wooden tripod floor lamp with a cream shade standing beside the doorway.'
          },
          {
            x: 52,
            y: 39,
            tag: 'Connection',
            title: 'Hall to Le Salon',
            desc: 'Curtained doorway revealing the green panelled doors leading through to the green sitting room.'
          }
        ]
      },
      {
        id: 'chambre-desk',
        label: 'Study Desk',
        src: photoUrl('chambre-study-desk.webp'),
        alt: 'Curved white wall-mounted desk with black and cream rolling chair, round gear wall clock, overhead shelf, and green panelled door',
        hotspots: [
          {
            x: 38,
            y: 28,
            tag: 'Detail',
            title: 'Open-Gear Wall Clock',
            desc: 'A round brown wall clock with exposed decorative brass-toned gears and raised numerals.'
          },
          {
            x: 32,
            y: 61,
            tag: 'Workspace',
            title: 'Curved Wall Desk',
            desc: 'A built-in curved white desktop with wall sockets, overhead shelf, and padded rolling chair.'
          },
          {
            x: 84,
            y: 45,
            tag: 'Joinery',
            title: 'Green Panelled Door',
            desc: 'Forest green panelled door with matte black hardware, right beside the desk.'
          }
        ]
      }
    ]
  },
  bain: {
    id: 'bain',
    frenchLabel: 'La Salle de Bain',
    title: 'The Botanical Bath',
    description:
      'Dark green rectangular tiles line the lower walls around a brushed-steel shower panel, built-in soaking tub with a grey-veined apron, green slatted window, and compact mirror vanity.',
    angles: [
      {
        id: 'bain-overview',
        label: 'Full Overview',
        src: photoUrl('bain-full-overview.webp'),
        alt: 'Bathroom overview with wall geyser, stainless shower tower, dark green tiles, toilet, tub, green slatted window, and corner basin',
        hotspots: [
          {
            x: 15,
            y: 50,
            h: 'mid',
            v: 'above',
            tight: true,
            tag: 'Shower',
            title: 'Brushed-Steel Shower Panel',
            desc: 'Tall stainless multi-jet shower column mounted against deep green rectangular wall tiles.'
          },
          {
            x: 66,
            y: 69,
            tag: 'Bathtub',
            title: 'Built-In Soaking Tub',
            desc: 'Full-length white soaking tub with grey-veined apron cladding and a cushioned headrest.'
          },
          {
            x: 79,
            y: 49,
            tag: 'Daylight',
            title: 'Green Slatted Window',
            desc: 'Horizontal slatted green privacy window bringing ventilation and natural light above the tub.'
          }
        ]
      },
      {
        id: 'bain-tub',
        label: 'Soaking Tub',
        src: photoUrl('bain-soaking-tub.webp'),
        alt: 'Close view of the built-in soaking tub with grey-veined apron, green tilework, wall tap, exhaust ventilator, and green slatted window',
        hotspots: [
          {
            x: 60,
            y: 62,
            tag: 'Tub',
            title: 'Soaking Tub & Faucet',
            desc: 'Deep white tub set flush beneath dark green tiles with a black contoured headrest and chrome wall tap.'
          },
          {
            x: 82,
            y: 29,
            tag: 'Ventilation',
            title: 'Slatted Privacy Window',
            desc: 'Tall recessed window fitted with closely spaced green horizontal slats.'
          },
          {
            x: 22,
            y: 18,
            tag: 'Airflow',
            title: 'Ventilator & Louvres',
            desc: 'Upper-wall exhaust fan paired with frosted glass louvres to keep steam moving out.'
          }
        ]
      },
      {
        id: 'bain-vanity',
        label: 'Vanity & Mirror',
        src: photoUrl('bain-vanity-mirror.webp'),
        alt: 'Corner bathroom vanity with white square basin, dark cabinet, glass shelf, rectangular mirror, overhead light, soap dispenser, and towel ring',
        hotspots: [
          {
            x: 34,
            y: 28,
            tag: 'Vanity',
            title: 'Framed Mirror & Light',
            desc: 'Wall-mounted rectangular mirror lit from above by a slim LED bar, with a glass toiletry shelf below.'
          },
          {
            x: 42,
            y: 63,
            tag: 'Storage',
            title: 'Square Basin & Cabinet',
            desc: 'Compact white ceramic sink with chrome mixer tap atop a two-door dark-toned cabinet.'
          },
          {
            x: 56,
            y: 42,
            tag: 'Fixtures',
            title: 'Wall Soap Dispenser',
            desc: 'Neat wall-mounted dispenser and chrome towel ring fitted straight onto the dark green tilework.'
          }
        ]
      }
    ]
  }
};

export const BHUBANESWAR_SPOTS = [
  {
    id: 'ekamra',
    name: 'Ekamra Haat & Crafts',
    category: 'Handloom & Tarakasi',
    driveTime: '1.2 km · about 2 min',
    lat: 20.2788,
    lng: 85.8407,
    note: 'Just minutes from Sharda—an open-air craft courtyard where Sambalpuri ikat weavers, pattachitra painters, and Cuttack silver-filigree artisans gather under palms.',
    tip: 'Look for handwoven Bomkai cottons and palm-leaf engravings.'
  },
  {
    id: 'lingaraj',
    name: 'Lingaraj & Old Town',
    category: 'Dawn Temples',
    driveTime: '7 km · about 8 min',
    lat: 20.2383,
    lng: 85.8338,
    note: 'Arrive just after sunrise when stone courtyards smell of marigold and camphor, and Bindu Sagar lake mirrors the eleventh-century spire.',
    tip: 'Walk the quiet lane from Mukteswara toward Bindu Sagar before 8:00 AM.'
  },
  {
    id: 'mukteswara',
    name: 'Mukteswara Torana',
    category: 'Carved Sandstone',
    driveTime: '6.1 km · about 8 min',
    lat: 20.2427,
    lng: 85.8404,
    note: 'A jewel-box Kalinga temple celebrated for its arched stone gateway (torana)—the quiet architectural ancestor of our own arch motifs.',
    tip: 'Late afternoon light turns the sandstone honey-gold.'
  },
  {
    id: 'khandagiri',
    name: 'Khandagiri & Udayagiri',
    category: 'Ancient Caves',
    driveTime: '9.8 km · about 10 min',
    lat: 20.2569,
    lng: 85.7792,
    note: 'Twin sandstone hills honeycombed with 2nd-century BCE Jain rock-cut shelters, breezy ridge paths, and views over the city canopy.',
    tip: 'Carry water and climb Udayagiri first while the stone is cool.'
  },
  {
    id: 'dhauli',
    name: 'Dhauli Shanti Stupa',
    category: 'River & Sunset',
    driveTime: '13 km · about 16 min',
    lat: 20.1924,
    lng: 85.8396,
    note: 'High above the gentle Daya river, the white peace pagoda catches the evening breeze where Ashoka’s rock edicts still stand.',
    tip: 'Stay for dusk as the hills turn violet.'
  },
  {
    id: 'konark',
    name: 'Konark & Puri Coast',
    category: 'Coastal Day Trip',
    driveTime: '64 km · about 1 hr 2 min',
    lat: 19.8876,
    lng: 86.0945,
    note: 'Follow the casuarina-lined Marine Drive to the Sun Temple’s stone wheels at Konark and the Bay of Bengal, with Puri’s beach a short drive on, for an unhurried coastal day.',
    tip: 'Stop for fresh coconut water along the Pipili–Konark road.'
  },
  {
    id: 'ekamrakanan',
    name: 'Ekamra Kanan Gardens',
    category: 'Botanical Garden',
    driveTime: '5.3 km · about 10 min',
    lat: 20.304,
    lng: 85.8036,
    note: 'A 500-acre botanical garden in Nayapalli, run by the Regional Plant Resource Centre and open since 1985—a green, unhurried stretch away from the city streets.',
    tip: 'Go early and carry water; the grounds are large and best covered on foot.'
  },
  {
    id: 'kalabhoomi',
    name: 'Kala Bhoomi Crafts Museum',
    category: 'Crafts Museum',
    driveTime: '12 km · about 13 min',
    lat: 20.2516,
    lng: 85.8068,
    note: 'Odisha’s crafts museum at Pokhariput, opened in 2018 and set across about twelve acres, with galleries and workshop spaces for the state’s handloom and handicraft traditions.',
    tip: 'Check opening days before you set out, and give the galleries an unhurried hour or two.'
  },
  {
    id: 'yogini',
    name: 'Chausathi Yogini Temple',
    category: 'Ancient Shrine',
    driveTime: '11 km · about 14 min',
    lat: 20.2265,
    lng: 85.8756,
    note: 'A circular, roofless ninth-century shrine at Hirapur, built around a ring of carved yogini figures open to the sky—one of only a handful of its kind in India.',
    tip: 'Entry is free, and the shrine is open from sunrise to sunset.'
  },
  {
    id: 'nandankanan',
    name: 'Nandankanan Zoo',
    category: 'Zoo & Forest',
    driveTime: '16 km · about 18 min',
    lat: 20.3999,
    lng: 85.8147,
    note: 'A 437-hectare zoo and botanical garden beside Kanjia Lake, open since 1960 on the forested northern edge of the city.',
    tip: 'Closed every Monday—plan it as a half-day and set out early.'
  }
];

export const HOUSE_RHYTHM = {
  morning: {
    title: 'Slow Mornings in the Suite',
    summary: 'Soft light and a cross-breeze come through the green-grilled windows, and the private kitchenette is a few steps away.',
    points: [
      'A private kitchenette equipped with an electric kettle, an induction cooktop and a mini fridge',
      'A deep, cushioned sofa facing the windows',
      'Cool terrazzo underfoot and sage-panelled doors'
    ]
  },
  work: {
    title: 'A Desk Apart, a City Nearby',
    summary: 'Take the quiet hours at the curved desk, then step out to the craft lanes and temples.',
    points: [
      'A curved desk with overhead shelving and its own power outlets, set apart from the bed',
      'Ekamra Haat crafts about 1.2 km away, and Ekamra Kanan gardens about 10 minutes by road',
      'Lingaraj and Mukteswara, about 8 minutes by road without traffic'
    ]
  },
  evening: {
    title: 'Lamp Light & the Bath',
    summary: 'A linen tripod lamp warms the sitting room, and the day ends in the marble tub beneath the green louvred window.',
    points: [
      'A tripod lamp for evening reading in the sitting room',
      'A marble soaking tub and a rain shower with botanical tilework',
      'A flat-screen TV and floating console facing the sofa'
    ]
  }
};

export const HOUSE_FAQ = [
  { q: 'What is in the kitchenette?', a: 'A private kitchenette equipped with an electric kettle, an induction cooktop and a mini fridge. Message us if you would like to know exactly what is set out for your stay.' },
  { q: 'Can I work from the suite?', a: 'Yes. A curved desk with overhead shelving and dedicated power outlets sits apart from the bed. For video calls or a specific connection need, message us before you book and we will confirm.' },
  { q: 'What time can I arrive and leave?', a: 'We agree arrival and departure times with each guest. Tell us your plans when you enquire and we will confirm.' },
  { q: 'How do I book?', a: 'Use Plan Your Stay below to compose a WhatsApp note, call us directly, or book through Airbnb, Booking.com, or Agoda.' }
];

export const GUEST_WORDS = [
  {
    quote: '“Opening this season in Bhubaneswar—our first guest reflections and stories will live here soon.”', // TODO: Replace with real Airbnb review
    source: 'Inaugural Season · Sharda'
  },
  {
    quote: '“Designed for unhurried mornings, quiet remote workdays, and temple walks at dawn.”', // TODO: Replace with second real review
    source: 'Bhubaneswar · Boutique Residence'
  }
];

/* Guest desk: polaroids pinned by guests.
   cloudName + uploadPreset connect the form to Cloudinary (see setup notes). While they are empty,
   a guest's polaroid stays on their own screen only and the form says so.
   `approved` is where the host pastes guest photos after reading them. */
export const GUEST_DESK = {
  cloudName: 'gt8efoul', // Cloudinary cloud name
  uploadPreset: 'sharda-guest', // unsigned upload preset
  maxPerDay: 3,
  host: [
    { photoId: 'chambre-bed', caption: 'The king bed', fx: 0.05, fy: 0.2, r: -5 },
    { photoId: 'salon-vault', caption: 'The Green Room', fx: 0.72, fy: 0.14, r: 4 },
    { photoId: 'exterior-facade', caption: 'Entrance at dusk', fx: 0.38, fy: 0.55, r: -2 }
  ],
  approved: [] // { src: 'https://…', caption: '…', who: 'Meera, Kolkata' }
};


/* The Sharda Chronicles: the guest book.
   cloudName + uploadPreset send each guest's photographs to Cloudinary.
   formEndpoint (a Formspree / Web3Forms style URL) receives the words and the photo links.
   While either is empty, a guest's page stays on their own screen and the book says so.
   `pages` is where the host pastes guest pages after reading them. Each page:
   { name, city, month, photos: ['https://…'], quote, qa: [['Sharda in one word','Home']], hour, ratings: [5,5,4] } */
export const CHRONICLES = {
  cloudName: 'gt8efoul',
  uploadPreset: 'sharda-guest',
  formEndpoint: 'https://formspree.io/f/mjyrarnz',
  maxPhotos: 6,
  maxPerDay: 2,
  houseIds: ['chambre-bed', 'salon-vault', 'bain-overview'],
  pages: [
    {
      name: 'Amar',
      city: 'Kerala',
      month: 'December 2026',
      hour: 'Slow noon',
      photos: [
        'https://res.cloudinary.com/gt8efoul/image/upload/v1798519157/fehwny3vzlkz3tac1btm.jpg',
        'https://res.cloudinary.com/gt8efoul/image/upload/v1798519160/urpshyllieieno7x9mkf.jpg',
        'https://res.cloudinary.com/gt8efoul/image/upload/v1798519161/hiblccprfpzp32ft7m8e.jpg',
        'https://res.cloudinary.com/gt8efoul/image/upload/v1798519162/dsq5r8yi3mxpdy5pmjj4.jpg'
      ],
      stay: 'An outstanding stay with spotless rooms, warm hospitality and every facility thoughtfully in place, truly comfortable from check-in to checkout.\n\nEvery amenity I needed was right there, making the stay relaxing, hassle-free and absolutely worth recommending.',
      ratings: [5, 5, 5],
      qa: [
        ['Arrived carrying', '26.12.2026'],
        ['Left carrying', '29.12.2026'],
        ['Sharda in one word', 'Outstanding'],
        ['A corner we fell for', 'Living space']
      ]
    }
  ]
};
