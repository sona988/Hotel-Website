import type { SiteImageKey } from './images';

/**
 * ==============================================================================
 * CENTRALIZED WHATSAPP BOOKING URL — SINGLE SOURCE OF TRUTH
 * ==============================================================================
 * Replace the placeholder string below with your official WhatsApp link, e.g.:
 *   "https://wa.me/91XXXXXXXXXX"
 *   or "https://api.whatsapp.com/send?phone=91XXXXXXXXXX"
 *
 * Resolved directly from your provided link (https://walink.me/6zwnne) to the
 * official WhatsApp deep link so guests go straight to WhatsApp with no
 * third-party redirect page.
 */
export const WHATSAPP_BOOKING_URL = 'https://wa.me/919602204050';

/**
 * ==============================================================================
 * HOTEL PROFILE & CONTACT DETAILS (Edit here to update the entire site)
 * ==============================================================================
 */
export const HOTEL_INFO = {
  name: 'Hotel Radoli House',
  city: 'Jaipur',
  state: 'Rajasthan',
  country: 'India',
  locationShort: 'Jaipur, Rajasthan, India',
  tagline: 'A Heritage Stay Filled with Comfort, Warmth and Traditional Hospitality.',
  heroHeading: 'Experience the Royal Heritage of Jaipur.',
  heritageAgeLabel: '52 Years Old',
  historicalIdentity:
    'Royal Residence of Late Dr. Sardar Singh Ji of Thikana Radoli',
  totalRooms: 17,
  checkInTime: '12:00 PM',
  checkOutTime: '11:00 AM',
  restaurantName: 'Flame Onn Restaurant',
  restaurantHighlight: '100% PURE VEGETARIAN',

  // Editable Contact Information — replace bracketed placeholders with confirmed details
  contact: {
    address: 'D-77, Ghiya Marg, Sindhi Colony, Bani Park, Jaipur, Rajasthan 302016',
    phone: '[ADD / CONFIRM HOTEL PHONE NUMBER]',
    email: '[ADD / CONFIRM HOTEL EMAIL]',
    googleMapsUrl: 'https://maps.app.goo.gl/W7YtS4cUD15ncbZK6',
    /**
     * Official Google Maps place listing resolved from your provided link so
     * every "Get Directions" button starts directly from Hotel Radoli House.
     */
    googleMapsOrigin:
      'Radoli House - A Heritage Hotel, D-77, Ghiya Marg, Sindhi Colony, Bani Park, Jaipur, Rajasthan 302016',
  },

  bookingDisclaimer:
    'Your booking enquiry will be sent to Hotel Radoli House through WhatsApp. Your reservation will be confirmed by the hotel after checking room availability.',
} as const;

/**
 * ==============================================================================
 * NAVIGATION LINKS — All 9 Pages
 * ==============================================================================
 */
export interface NavItem {
  label: string;
  to: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Restaurant', to: '/restaurant' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'About Us', to: '/about' },
  { label: 'Explore Jaipur', to: '/explore-jaipur' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export const BOOK_PAGE_PATH = '/book';

/**
 * ==============================================================================
 * ROOMS (Total: 17 — No category counts, prices, discounts, or limits invented)
 * ==============================================================================
 */
export interface RoomAmenity {
  id: string;
  label: string;
  description: string;
}

export const COMMON_ROOM_AMENITIES: RoomAmenity[] = [
  {
    id: 'ac',
    label: 'Air Conditioning',
    description: 'Climate-controlled comfort for warm Jaipur afternoons.',
  },
  {
    id: 'tv',
    label: 'Television',
    description: 'In-room television for relaxed downtime after sightseeing.',
  },
  {
    id: 'wifi',
    label: 'Free Wi-Fi',
    description: 'Complimentary wireless internet access inside your room.',
  },
  {
    id: 'bathroom',
    label: 'Attached Bathroom',
    description: 'Private en-suite bathroom designed for everyday convenience.',
  },
  {
    id: 'water',
    label: 'Hot and Cold Water',
    description: 'Continuous hot and cold water supply in every room.',
  },
  {
    id: 'wardrobe',
    label: 'Wardrobe',
    description: 'Dedicated wardrobe space for luggage and garments.',
  },
  {
    id: 'room-service',
    label: 'Room Service',
    description: 'Attentive in-room service from the hotel staff.',
  },
];

export interface RoomCategory {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  imageKey: SiteImageKey;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'standard-room',
    name: 'Standard Room',
    shortDescription:
      'A calm, well-kept heritage room designed for restful stays in Jaipur.',
    fullDescription:
      '[Editable room description] Introduce the layout, bedding, windows, and heritage charm of the Standard Room at Hotel Radoli House.',
    imageKey: 'standardRoom',
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    shortDescription:
      'Warm traditional decor paired with essential modern comforts for an unhurried stay.',
    fullDescription:
      '[Editable room description] Describe the ambience, furnishings, and comfort highlights of the Deluxe Room at Hotel Radoli House.',
    imageKey: 'deluxeRoom',
  },
  {
    id: 'super-deluxe-room',
    name: 'Super Deluxe Room',
    shortDescription:
      'An elevated heritage stay offering generous calm and refined Rajasthani warmth.',
    fullDescription:
      '[Editable room description] Share the distinguishing features and interior character of the Super Deluxe Room at Hotel Radoli House.',
    imageKey: 'superDeluxeRoom',
  },
  {
    id: 'family-room',
    name: 'Family Room',
    shortDescription:
      'Thoughtfully arranged accommodation suited for families travelling together to Jaipur.',
    fullDescription:
      '[Editable room description] Add confirmed bedding layout and family-friendly highlights of the Family Room at Hotel Radoli House.',
    imageKey: 'familyRoom',
  },
  {
    id: 'suite-room',
    name: 'Suite Room',
    shortDescription:
      'Our signature residence-style room celebrating timeless Radoli heritage and poise.',
    fullDescription:
      '[Editable room description] Highlight the architectural details, seating area, and character of the Suite Room at Hotel Radoli House.',
    imageKey: 'suiteRoom',
  },
];

/**
 * ==============================================================================
 * FLAME ONN RESTAURANT (100% Pure Vegetarian — No menu items or prices)
 * ==============================================================================
 */
export const RESTAURANT_CONTENT = {
  name: 'Flame Onn Restaurant',
  highlight: '100% PURE VEGETARIAN',
  subtitle: 'A Pure Vegetarian Dining Experience',
  intro:
    'Flame Onn is the in-house pure vegetarian restaurant at Hotel Radoli House, welcoming resident guests and diners with freshly prepared dishes in a calm heritage setting. Choose between our comfortable indoor dining hall and our open-air rooftop seating adjacent to the restaurant.',
  cuisineVarieties: [
    {
      title: 'North Indian Cuisine',
      note: 'Classic vegetarian curries, tandoori preparations, breads, and seasonal Indian staples.',
    },
    {
      title: 'Chinese Cuisine',
      note: 'Freshly tossed Indo-Chinese favourites prepared vegetarian.',
    },
    {
      title: 'Indian Breakfast',
      note: 'Wholesome morning Indian breakfast choices to begin your day in Jaipur.',
    },
    {
      title: 'Snacks and Fast Food',
      note: 'Light afternoon bites and quick vegetarian savouries.',
    },
    {
      title: 'Sandwiches',
      note: 'Freshly made toasted and classic vegetarian sandwiches.',
    },
    {
      title: 'Beverages and Shakes',
      note: 'Refreshing hot and cold beverages alongside thick shakes.',
    },
    {
      title: 'Soups and Desserts',
      note: 'Comforting warm soups and sweet accompaniments to conclude your meal.',
    },
  ],
  rooftopHeading: 'Rooftop Dining Adjacent to Flame Onn',
  rooftopDescription:
    'Step directly outside Flame Onn Restaurant onto the rooftop dining terrace. With open-air seating, comfortable tables, and city views across Jaipur, it offers a relaxed setting from crisp mornings through twilight evenings.',
  rooftopHighlights: [
    {
      title: 'Rooftop Dining',
      description: 'Located immediately outside and adjacent to Flame Onn Restaurant.',
    },
    {
      title: 'Open-Air Seating',
      description: 'Breezy terrace seating designed for relaxed daytime and evening dining.',
    },
    {
      title: 'City View',
      description: 'Take in open views of Jaipur while dining under the Rajasthan sky.',
    },
    {
      title: 'Comfortable Dining Atmosphere',
      description: 'Calm, welcoming service in keeping with traditional Radoli hospitality.',
    },
  ],
} as const;

/**
 * ==============================================================================
 * FACILITIES (Confirmed items only)
 * ==============================================================================
 */
export const HOME_FACILITIES_PREVIEW = [
  {
    id: 'pool',
    title: 'Common Swimming Pool',
    description:
      'A shared swimming pool available for all hotel guests to unwind in comfort.',
  },
  {
    id: 'rooftop',
    title: 'Rooftop Dining',
    description:
      'Open-air terrace dining adjacent to our pure vegetarian Flame Onn Restaurant.',
  },
  {
    id: 'open-air',
    title: 'Open-Air Seating',
    description:
      'Relaxed outdoor seating ideal for quiet mornings and golden Jaipur evenings.',
  },
  {
    id: 'city-view',
    title: 'City View',
    description:
      'Pleasant views across Jaipur from the rooftop terrace dining space.',
  },
  {
    id: 'wifi',
    title: 'Free Wi-Fi',
    description:
      'Complimentary wireless internet connectivity in guest rooms.',
  },
  {
    id: 'room-service',
    title: 'Room Service',
    description:
      'Responsive in-room service supporting a comfortable heritage stay.',
  },
] as const;

/**
 * ==============================================================================
 * ABOUT US — EDITABLE HERITAGE CONTENT (No invented facts or years)
 * ==============================================================================
 */
export const ABOUT_CONTENT = {
  leadHeading: 'A 52-Year Heritage Residence in Jaipur',
  identityLine:
    'Royal Residence of Late Dr. Sardar Singh Ji of Thikana Radoli',
  introPlaceholder:
    'Hotel Radoli House is a 52 years old heritage property in Jaipur, carrying the distinguished identity of the Royal Residence of Late Dr. Sardar Singh Ji of Thikana Radoli. Today, the residence welcomes travellers seeking gracious hospitality, quiet comfort, pure vegetarian dining, and effortless access to the Pink City.',
  heritageHeading: 'Heritage & History',
  heritageParagraphs: [
    'Radoli House is a 52 year old royal residence of late Dr. Sardar Singh Ji of Thikana Radoli. Radoli House belongs to the royal Rajput family of Doctors — Thikana Radoli, the direct descendants of Maharaja Zorawar Singh Ji in whose name stands the famous Jorawar Singh Gate of Pink City, Jaipur. Radoli House is now converted into a hotel run by Dr. Umrao Singh Ji.',
    'The owner Dr. Umrao Singh and his wife Dr. Mitsu Singh, medical doctors by profession, have taken this house as their hobby for meeting new people and exchange of culture.',
    'The house has 17 air-conditioned rooms with all the modern facilities. Every room has an attached bathroom with running hot and cold water.',
  ],
  hospitalityHeading: 'Hospitality & Guest Experience',
  hospitalityParagraphs: [
    'At Hotel Radoli House, we believe that true hospitality is all about making every guest feel welcome, comfortable, and at home. We strive to provide a warm and pleasant stay with thoughtful service, comfortable accommodation, and a welcoming atmosphere.',
    "Our aim is to make every guest's experience memorable through friendly hospitality, personal attention, and a relaxing environment. Whether you are visiting Jaipur for leisure, family holidays, or business, we look forward to making your stay comfortable and enjoyable.",
    'At Hotel Radoli House, every guest is welcomed with warmth and care, reflecting the traditional spirit of Rajasthani hospitality.',
  ],
} as const;

/**
 * ==============================================================================
 * EXPLORE JAIPUR — 8 Historical Attractions & 6 Shopping Markets
 * Approximate driving distances computed along the best road route from
 * Hotel Radoli House (D-77, Ghiya Marg, Sindhi Colony, Bani Park, Jaipur).
 * ==============================================================================
 */
export type AttractionCategory = 'historical' | 'shopping';

export interface JaipurAttraction {
  id: string;
  name: string;
  category: AttractionCategory;
  shortIntro: string;
  imageKey: SiteImageKey;
  /** Approximate road distance from Hotel Radoli House */
  approxDistance: string;
  /** Destination query sent to Google Maps Directions */
  mapsQuery: string;
}

export const JAIPUR_ATTRACTIONS: JaipurAttraction[] = [
  // Historical and Tourist Attractions (8)
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal',
    category: 'historical',
    shortIntro:
      'Jaipur’s iconic Palace of Winds, celebrated for its intricate honeycomb sandstone facade overlooking the old city bazaar.',
    imageKey: 'jaipurHawaMahal',
    approxDistance: 'Approx. 4.5 km from Hotel Radoli House',
    mapsQuery: 'Hawa Mahal, Jaipur, Rajasthan, India',
  },
  {
    id: 'amber-fort',
    name: 'Amber Fort',
    category: 'historical',
    shortIntro:
      'A grand hilltop fort and palace complex featuring reflective courtyards, carved arches, and sweeping Aravalli views.',
    imageKey: 'jaipurAmberFort',
    approxDistance: 'Approx. 13.5 km from Hotel Radoli House',
    mapsQuery: 'Amber Fort, Jaipur, Rajasthan, India',
  },
  {
    id: 'jantar-mantar',
    name: 'Jantar Mantar',
    category: 'historical',
    shortIntro:
      'A UNESCO World Heritage astronomical observatory renowned for its monumental stone instruments.',
    imageKey: 'jaipurJantarMantar',
    approxDistance: 'Approx. 4 km from Hotel Radoli House',
    mapsQuery: 'Jantar Mantar, Jaipur, Rajasthan, India',
  },
  {
    id: 'city-palace',
    name: 'City Palace',
    category: 'historical',
    shortIntro:
      'An expansive royal palace complex showcasing Rajput and Mughal architectural traditions, courtyards, and museums.',
    imageKey: 'jaipurCityPalace',
    approxDistance: 'Approx. 4 km from Hotel Radoli House',
    mapsQuery: 'City Palace, Jaipur, Rajasthan, India',
  },
  {
    id: 'jal-mahal',
    name: 'Jal Mahal',
    category: 'historical',
    shortIntro:
      'The tranquil Water Palace rising from the center of Man Sagar Lake with the Nahargarh hills as its backdrop.',
    imageKey: 'jaipurJalMahal',
    approxDistance: 'Approx. 9 km from Hotel Radoli House',
    mapsQuery: 'Jal Mahal, Jaipur, Rajasthan, India',
  },
  {
    id: 'nahargarh-fort',
    name: 'Nahargarh Fort',
    category: 'historical',
    shortIntro:
      'A scenic ridge-top fort best visited for panoramic golden-hour and evening views across the Pink City.',
    imageKey: 'jaipurNahargarhFort',
    approxDistance: 'Approx. 18 km from Hotel Radoli House',
    mapsQuery: 'Nahargarh Fort, Jaipur, Rajasthan, India',
  },
  {
    id: 'albert-hall-museum',
    name: 'Albert Hall Museum',
    category: 'historical',
    shortIntro:
      'Rajasthan’s historic state museum housed in a graceful Indo-Saracenic landmark surrounded by Ram Niwas Garden.',
    imageKey: 'jaipurAlbertHall',
    approxDistance: 'Approx. 5 km from Hotel Radoli House',
    mapsQuery: 'Albert Hall Museum, Jaipur, Rajasthan, India',
  },
  {
    id: 'jaigarh-fort',
    name: 'Jaigarh Fort',
    category: 'historical',
    shortIntro:
      'A historic hilltop citadel perched above Amber Fort, known for its stout ramparts, reservoirs, and museum.',
    imageKey: 'jaipurJaigarhFort',
    approxDistance: 'Approx. 15 km from Hotel Radoli House',
    mapsQuery: 'Jaigarh Fort, Jaipur, Rajasthan, India',
  },

  // Shopping Markets (6)
  {
    id: 'johari-bazaar',
    name: 'Johari Bazaar',
    category: 'shopping',
    shortIntro:
      'One of Jaipur’s oldest markets, famous for traditional jewellery, gemstones, and festive Rajasthani textiles.',
    imageKey: 'jaipurJohariBazaar',
    approxDistance: 'Approx. 5 km from Hotel Radoli House',
    mapsQuery: 'Johari Bazaar, Jaipur, Rajasthan, India',
  },
  {
    id: 'bapu-bazaar',
    name: 'Bapu Bazaar',
    category: 'shopping',
    shortIntro:
      'A lively Pink City shopping promenade celebrated for mojari footwear, block-printed fabrics, and handicrafts.',
    imageKey: 'jaipurBapuBazaar',
    approxDistance: 'Approx. 5 km from Hotel Radoli House',
    mapsQuery: 'Bapu Bazaar, Jaipur, Rajasthan, India',
  },
  {
    id: 'tripolia-bazaar',
    name: 'Tripolia Bazaar',
    category: 'shopping',
    shortIntro:
      'Traditional walled-city market known for lac bangles, brassware, carpets, and bandhani tie-dye textiles.',
    imageKey: 'jaipurTripoliaBazaar',
    approxDistance: 'Approx. 4 km from Hotel Radoli House',
    mapsQuery: 'Tripolia Bazaar, Jaipur, Rajasthan, India',
  },
  {
    id: 'chandpole-market',
    name: 'Chandpole Market',
    category: 'shopping',
    shortIntro:
      'A vibrant heritage bazaar featuring marble artisans, wooden crafts, traditional attire, and local spices.',
    imageKey: 'jaipurChandpoleMarket',
    approxDistance: 'Approx. 3.5 km from Hotel Radoli House',
    mapsQuery: 'Chandpole Bazar, Jaipur, Rajasthan, India',
  },
  {
    id: 'mi-road',
    name: 'MI Road',
    category: 'shopping',
    shortIntro:
      'Mirza Ismail Road connects central Jaipur with curated craft emporiums, pottery boutiques, and dining spots.',
    imageKey: 'jaipurMIRoad',
    approxDistance: 'Approx. 3 km from Hotel Radoli House',
    mapsQuery: 'Mirza Ismail Road, Jaipur, Rajasthan, India',
  },
  {
    id: 'pink-city-market',
    name: 'Pink City Market Area',
    category: 'shopping',
    shortIntro:
      'The historic terracotta-walled core of Jaipur blending heritage gateways, traditional lanes, and bustling shops.',
    imageKey: 'jaipurPinkCityMarket',
    approxDistance: 'Approx. 4.5 km from Hotel Radoli House',
    mapsQuery: 'Pink City, Jaipur, Rajasthan, India',
  },
];

/**
 * Helper to build a safe Google Maps Directions link without fabricating coordinates.
 */
export function buildGoogleMapsDirectionsUrl(destinationQuery: string): string {
  const params = new URLSearchParams({
    api: '1',
    destination: destinationQuery,
  });
  const origin = HOTEL_INFO.contact.googleMapsOrigin.trim();
  if (origin) {
    params.set('origin', origin);
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * ==============================================================================
 * GALLERY ITEMS — 7 Required Categories
 * ==============================================================================
 */
export const GALLERY_CATEGORIES = [
  'All',
  'Hotel Exterior',
  'Rooms',
  'Restaurant',
  'Rooftop',
  'Swimming Pool',
  'Hotel Interiors',
  'Other Hotel Areas',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageKey: SiteImageKey;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ext-1',
    title: 'Hotel Radoli House Exterior',
    category: 'Hotel Exterior',
    imageKey: 'hotelExterior',
  },
  {
    id: 'ext-2',
    title: 'Hotel Radoli House at Night',
    category: 'Hotel Exterior',
    imageKey: 'hotelExteriorNight',
  },
  {
    id: 'room-suite',
    title: 'Suite Room',
    category: 'Rooms',
    imageKey: 'suiteRoom',
  },
  {
    id: 'room-standard',
    title: 'Standard Room',
    category: 'Rooms',
    imageKey: 'standardRoom',
  },
  {
    id: 'room-deluxe',
    title: 'Deluxe Room',
    category: 'Rooms',
    imageKey: 'deluxeRoom',
  },
  {
    id: 'room-super-deluxe',
    title: 'Super Deluxe Room',
    category: 'Rooms',
    imageKey: 'superDeluxeRoom',
  },
  {
    id: 'room-family',
    title: 'Family Room',
    category: 'Rooms',
    imageKey: 'familyRoom',
  },
  {
    id: 'rest-indoor',
    title: 'Flame Onn Restaurant Interior',
    category: 'Restaurant',
    imageKey: 'restaurant',
  },
  {
    id: 'rest-seating',
    title: 'In-House Dining Area',
    category: 'Restaurant',
    imageKey: 'restaurantSeating',
  },
  {
    id: 'rooftop-terrace',
    title: 'Open-Air Rooftop Dining',
    category: 'Rooftop',
    imageKey: 'rooftopTerrace',
  },
  {
    id: 'pool-main',
    title: 'Common Swimming Pool',
    category: 'Swimming Pool',
    imageKey: 'swimmingPool',
  },
  {
    id: 'interior-lobby',
    title: 'Lobby & Courtyard Lounge',
    category: 'Hotel Interiors',
    imageKey: 'hotelLobby',
  },
  {
    id: 'interior-corridor',
    title: 'Heritage Verandah & Corridor',
    category: 'Hotel Interiors',
    imageKey: 'corridorHeritage',
  },
  {
    id: 'other-courtyard',
    title: 'Courtyard & Reception Area',
    category: 'Other Hotel Areas',
    imageKey: 'courtyardEntrance',
  },
];

/**
 * Helper to detect unconfigured placeholder strings cleanly.
 */
export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return (
    !trimmed ||
    trimmed.includes('PASTE_MY_WHATSAPP_LINK_HERE') ||
    (trimmed.startsWith('[') && trimmed.endsWith(']'))
  );
}
