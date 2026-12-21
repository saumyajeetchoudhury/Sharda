// Sharda v2 — Curated Real Photography & Slow-Travel Journal Data

const photoUrl = (filename) => `../photos/${encodeURIComponent(filename)}`;

export const SHARDA_LOCATION = {
  lat: 20.2844311,
  lng: 85.8344355,
  title: 'Sharda · Boutique Residence',
  neighbourhood: 'Unit 4, Madhusudan Nagar, Bhubaneswar',
  mapsUrl: 'https://maps.app.goo.gl/Zu7ijC2USb1SEVMz9'
};

export const BOOKING_CONFIG = {
  whatsappNumber: '919000000000', // TODO: Replace with host WhatsApp number (digits only)
  airbnbUrl: 'https://www.airbnb.com/', // TODO: Replace with live Airbnb listing URL
  addressLabel: 'Unit 4, Madhusudan Nagar, Bhubaneswar, Odisha 751022'
};

export const GALLERY_PHOTOS = [
  {
    id: 'bed-west',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Morning light through wrought-iron grilles',
    file: 'Bed_westwall.jpeg',
    src: photoUrl('Bed_westwall.jpeg'),
    orientation: 'landscape',
    featuredArch: true
  },
  {
    id: 'main-chamber',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'The full chamber—sofa, bed and study beyond',
    file: 'Mainchamber_North.jpeg',
    src: photoUrl('Mainchamber_North.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'sitting-east',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Terracotta arch niche & botanical green doors',
    file: 'Sittingarea_Eastwall.jpeg',
    src: photoUrl('Sittingarea_Eastwall.jpeg'),
    orientation: 'landscape',
    featuredArch: true
  },
  {
    id: 'sitting-south',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Corner shelves, tripod lamp & terrazzo floor',
    file: 'SittingArea_SouthWall.jpeg',
    src: photoUrl('SittingArea_SouthWall.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'sitting-west',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Lounging nook beside the green-framed windows',
    file: 'Sittingarea_westwall.jpeg',
    src: photoUrl('Sittingarea_westwall.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'south-wall',
    room: 'salon',
    roomLabel: 'Le Salon',
    title: 'Evening stillness across the sitting area',
    file: 'Southwall.jpeg',
    src: photoUrl('Southwall.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'bed-workstation',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Queen bed & quiet study corner',
    file: 'Bed_wrokingstattion_northwall.jpeg',
    src: photoUrl('Bed_wrokingstattion_northwall.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'north-wall-full',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Vertical sage stripes & wardrobe alcove',
    file: 'Northwall Full.jpeg',
    src: photoUrl('Northwall Full.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'workstation-pantry',
    room: 'chambre',
    roomLabel: 'La Chambre',
    title: 'Dedicated desk & morning tea pantry',
    file: 'Workstation_pantry_eastwal.jpeg',
    src: photoUrl('Workstation_pantry_eastwal.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'bath-wide',
    room: 'bain',
    roomLabel: 'La Salle de Bain',
    title: 'Deep emerald tiles, soaking tub & basin',
    file: 'toiletBathtub&washbasin, East.jpeg',
    src: photoUrl('toiletBathtub&washbasin, East.jpeg'),
    orientation: 'landscape'
  },
  {
    id: 'bath-vertical',
    room: 'bain',
    roomLabel: 'La Salle de Bain',
    title: 'Louvred light above the soaking tub',
    file: 'Bathtubvertical_east_wall.jpeg',
    src: photoUrl('Bathtubvertical_east_wall.jpeg'),
    orientation: 'portrait'
  },
  {
    id: 'shower-vertical',
    room: 'bain',
    roomLabel: 'La Salle de Bain',
    title: 'Rain shower & botanical tilework',
    file: 'shower&toilet_Northwall.jpeg',
    src: photoUrl('shower&toilet_Northwall.jpeg'),
    orientation: 'portrait'
  }
];

export const SUITE_ROOMS = {
  salon: {
    id: 'salon',
    frenchLabel: 'Le Salon',
    title: 'The Drawing & Sitting Room',
    description:
      'Step through tall botanical-green panelled doors onto cool terrazzo underfoot. Painted terracotta arches warm the walls while afternoon sun filters through wrought-iron grilles.',
    angles: [
      {
        id: 'sitting-east',
        label: 'Arch & Doors',
        src: photoUrl('Sittingarea_Eastwall.jpeg'),
        alt: 'Sitting area facing terracotta arch niche and green panelled doors',
        hotspots: [
          {
            x: 56,
            y: 35,
            tag: 'Architectural Echo',
            title: 'Painted Terracotta Arch',
            desc: 'Echoing temple niches and Parisian arcades, this warm ochre-terracotta arch anchors the evening lounge.'
          },
          {
            x: 29,
            y: 44,
            tag: 'Joinery',
            title: 'Sage Panelled Doors',
            desc: 'Classic arched-panel doors painted in Sharda’s signature botanical green, separating quiet zones.'
          },
          {
            x: 11,
            y: 46,
            tag: 'Beyond',
            title: 'Study & Pantry Alcove',
            desc: 'Tucked gently to the side so work and morning tea never intrude on your rest.'
          }
        ]
      },
      {
        id: 'sitting-south',
        label: 'Corner Lounge',
        src: photoUrl('SittingArea_SouthWall.jpeg'),
        alt: 'Sitting area looking toward corner shelves, floor lamp, and sofa',
        hotspots: [
          {
            x: 45,
            y: 50,
            tag: 'Evening Glow',
            title: 'Linen Tripod Lamp',
            desc: 'Warm ambient reading light for unhurried evenings with an Odia travelogue or cup of chai.'
          },
          {
            x: 74,
            y: 34,
            tag: 'Craft Detail',
            title: 'Curved Corner Niche',
            desc: 'Hand-finished corner shelving framed by green-grilled windows.'
          }
        ]
      },
      {
        id: 'sitting-west',
        label: 'Window Side',
        src: photoUrl('Sittingarea_westwall.jpeg'),
        alt: 'Sofa beside green-framed wrought-iron windows',
        hotspots: [
          {
            x: 52,
            y: 55,
            tag: 'Materials',
            title: 'Terrazzo & Soft Seating',
            desc: 'Traditional speckled terrazzo floors keep the room naturally cool through Bhubaneswar’s afternoons.'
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
      'Vertical sage stripes climb the wall beside a solid teak headboard. At the far end, a dedicated workstation and discreet pantry let slow travellers settle in for days or weeks.',
    angles: [
      {
        id: 'main-chamber',
        label: 'Full Sweep',
        src: photoUrl('Mainchamber_North.jpeg'),
        alt: 'Wide view of bedroom, sofa, queen bed, and study desk',
        hotspots: [
          {
            x: 41,
            y: 39,
            tag: 'Rest',
            title: 'Teak Queen Bed',
            desc: 'Positioned beside tall green-grilled windows for soft morning light and cross-breeze.'
          },
          {
            x: 69,
            y: 36,
            tag: 'Remote Work',
            title: 'Ergonomic Study Corner',
            desc: 'Curved desk, overhead shelving, and dedicated power outlets for focused mornings.'
          },
          {
            x: 19,
            y: 55,
            tag: 'Lounge',
            title: 'Morning Coffee Sofa',
            desc: 'Deep cushioned seating facing the terrazzo floor and breezy windows.'
          }
        ]
      },
      {
        id: 'bed-west',
        label: 'Bed & Stripes',
        src: photoUrl('Bed_westwall.jpeg'),
        alt: 'Queen bed centered under green-grilled window and vertical sage stripes',
        hotspots: [
          {
            x: 50,
            y: 26,
            tag: 'Parisian Nod',
            title: 'Vertical Sage Stripes & Grille',
            desc: 'Hand-painted botanical stripes frame the traditional wrought-iron window grille.'
          }
        ]
      },
      {
        id: 'workstation-pantry',
        label: 'Study & Pantry',
        src: photoUrl('Workstation_pantry_eastwal.jpeg'),
        alt: 'Built-in pantry cabinetry and workstation desk',
        hotspots: [
          {
            x: 28,
            y: 58,
            tag: 'Morning Ritual',
            title: 'Private Pantry Counter',
            desc: 'Neat storage and counter space for your kettle, morning tea, and local snacks.'
          },
          {
            x: 68,
            y: 56,
            tag: 'Workspace',
            title: 'Quiet Desk & Storage',
            desc: 'Set away from the bed so workdays stay tidy and evenings stay restful.'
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
      'Clad floor-to-ceiling in deep forest-green tiles with a louvred window letting in dappled daylight—designed for long, unhurried soaks after temple walks.',
    angles: [
      {
        id: 'bath-wide',
        label: 'Soaking Tub',
        src: photoUrl('toiletBathtub&washbasin, East.jpeg'),
        alt: 'Bathroom with green tiles, soaking bathtub, and vanity basin',
        hotspots: [
          {
            x: 52,
            y: 56,
            tag: 'Unwind',
            title: 'Full-Length Soaking Tub',
            desc: 'Marble-clad alcove tub beneath a green louvred window for quiet evening baths.'
          },
          {
            x: 81,
            y: 44,
            tag: 'Vanity',
            title: 'Washbasin & Storage',
            desc: 'Crisp ceramic basin paired with warm walnut-toned cabinetry.'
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
    summary: 'Soft light and a cross-breeze come through the green-grilled windows, and tea is a few steps away at the pantry counter.',
    points: [
      'A private pantry counter with storage for tea, coffee and snacks',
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
      'The painted terracotta arch niche in the sitting room'
    ]
  }
};

export const HOUSE_FAQ = [
  { q: 'What is in the pantry?', a: 'A private pantry counter with storage for tea, coffee and local snacks. Message us if you would like to know exactly what is set out for your stay.' },
  { q: 'Can I work from the suite?', a: 'Yes. A curved desk with overhead shelving and dedicated power outlets sits apart from the bed. For video calls or a specific connection need, message us before you book and we will confirm.' },
  { q: 'What time can I arrive and leave?', a: 'We agree arrival and departure times with each guest. Tell us your plans when you enquire and we will confirm.' },
  { q: 'How do I book?', a: 'Use Plan Your Stay below to compose a WhatsApp note, or book through Airbnb.' }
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
    { photoId: 'bed-west', caption: 'Morning light, west wall', fx: 0.05, fy: 0.2, r: -5 },
    { photoId: 'sitting-east', caption: 'The terracotta niche', fx: 0.72, fy: 0.14, r: 4 },
    { photoId: 'sitting-south', caption: 'Tripod lamp corner', fx: 0.38, fy: 0.55, r: -2 }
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
  houseIds: ['bed-west', 'sitting-east', 'sitting-south'],
  pages: []
};
