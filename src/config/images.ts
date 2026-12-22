/**
 * CENTRALIZED IMAGE CONFIGURATION — Hotel Radoli House, Jaipur
 *
 * How to replace photographs with your original hotel images:
 * 1. Place your original JPG/WebP photos inside `public/images/` or `src/assets/images/`.
 * 2. Update the `src` property for each key below (e.g., "/images/my-exterior.jpg").
 * 3. Set `isPreview: false` once you replace an illustrative preview image with your real photo.
 *
 * Slots left with `src: ""` automatically display an elegant architectural placeholder plate
 * showing the exact config key name so no broken image frames or misleading stock photos appear.
 */

export interface ImageAsset {
  /** URL or root-relative path to the image file */
  src: string;
  /** Accessible description for screen readers and SEO */
  alt: string;
  /** Short caption shown beneath gallery plates */
  caption: string;
  /** True when showing a temporary illustrative preview instead of the hotel's original photo */
  isPreview: boolean;
  /** Optional config slot identifier shown on placeholder plates */
  slotKey: string;
  /** Preferred CSS object-position value */
  objectPosition?: string;
}

export const SITE_IMAGES = {
  // Primary Hotel Photography
  hotelExterior: {
    src: '/src/assets/images/hotel_exterior_1797829417089.jpg',
    alt: 'Hotel Radoli House — Heritage Rajasthani exterior view at dusk (illustrative preview)',
    caption: 'Hotel Exterior — Replace with original Hotel Radoli House facade photograph',
    isPreview: true,
    slotKey: 'hotelExterior',
    objectPosition: 'center 42%',
  },
  hotelExteriorNight: {
    src: '/assets/aistudio/DSC06040_f38d904e.JPG',
    alt: 'Hotel Radoli House exterior facade illuminated at night with Flame Onn rooftop glowing above',
    caption: 'Hotel Radoli House Exterior at Night — Jaipur',
    isPreview: false,
    slotKey: 'hotelExteriorNight',
    objectPosition: 'center 45%',
  },
  hotelExteriorDay: {
    src: '/assets/aistudio/DSC05425_c3133be6.JPG',
    alt: 'Hotel Radoli House daytime exterior facade featuring traditional Rajasthani jharokhas, carved arches, and Flame Onn rooftop signage in Bani Park, Jaipur',
    caption: 'Hotel Radoli House Exterior — Bani Park, Jaipur',
    isPreview: false,
    slotKey: 'hotelExteriorDay',
    objectPosition: 'center 45%',
  },
  hotelLobby: {
    src: '/src/assets/images/hotel_courtyard_lobby_1797829420060.jpg',
    alt: 'Heritage arched lobby lounge with carved wooden seating (illustrative preview)',
    caption: 'Lobby & Courtyard Lounge — Replace with original interior photograph',
    isPreview: true,
    slotKey: 'hotelLobby',
    objectPosition: 'center center',
  },

  // Room Category Photography (original Hotel Radoli House photographs)
  standardRoom: {
    src: '/assets/aistudio/WhatsApp_Image_2025-04-30_at_4.36.42_PM_-_Copy_b6753ab5.jpeg',
    alt: 'Standard Room at Hotel Radoli House, Jaipur with traditional mirror-work ceiling and heritage decor',
    caption: 'Standard Room — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'standardRoom',
    objectPosition: 'center center',
  },
  deluxeRoom: {
    src: '/assets/aistudio/WhatsApp_Image_2025-11-18_at_5.30.09_PM__1__-_Copy_03fc51c5.jpeg',
    alt: 'Deluxe Room at Hotel Radoli House, Jaipur with wooden bed and warm cream walls',
    caption: 'Deluxe Room — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'deluxeRoom',
    objectPosition: 'center center',
  },
  superDeluxeRoom: {
    src: '/assets/aistudio/WhatsApp_Image_2025-09-03_at_12.04.10_PM_-_Copy_8192c815.jpeg',
    alt: 'Super Deluxe Room at Hotel Radoli House, Jaipur with carved wood furniture and turquoise accents',
    caption: 'Super Deluxe Room — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'superDeluxeRoom',
    objectPosition: 'center center',
  },
  familyRoom: {
    src: '/assets/aistudio/WhatsApp_Image_2025-04-30_at_3.44.34_PM_-_Copy__2__9160c6b9.jpeg',
    alt: 'Family Room at Hotel Radoli House, Jaipur with peacock stained-glass panel and cushioned seating',
    caption: 'Family Room — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'familyRoom',
    objectPosition: 'center center',
  },
  suiteRoom: {
    src: '/assets/aistudio/WhatsApp_Image_2023-04-03_at_8.14.27_PM_c9eb4eea.jpeg',
    alt: 'Suite Room at Hotel Radoli House, Jaipur with spacious seating and terrace window view',
    caption: 'Suite Room — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'suiteRoom',
    objectPosition: 'center center',
  },

  // Restaurant & Rooftop Photography
  restaurant: {
    src: '/assets/aistudio/DSC05327_-_Copy_36548a93.JPG',
    alt: 'Flame Onn Restaurant interior at Hotel Radoli House, Jaipur — 100% Pure Vegetarian dining hall',
    caption: 'Flame Onn Restaurant — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'restaurant',
    objectPosition: 'center center',
  },
  restaurantSeating: {
    src: '/assets/aistudio/DSC06009_bdd0c4f0.JPG',
    alt: 'Flame Onn Restaurant in-house dining area with warm evening lighting and patterned floor',
    caption: 'In-House Dining Area — Flame Onn Restaurant, Hotel Radoli House',
    isPreview: false,
    slotKey: 'restaurantSeating',
    objectPosition: 'center center',
  },
  rooftop: {
    src: '/src/assets/images/flame_onn_rooftop_1797829418256.jpg',
    alt: 'Open-air rooftop dining terrace overlooking Jaipur skyline at twilight (illustrative preview)',
    caption: 'Rooftop Dining Terrace — Replace with original rooftop photograph',
    isPreview: true,
    slotKey: 'rooftop',
    objectPosition: 'center 58%',
  },
  rooftopTerrace: {
    src: '/assets/aistudio/DSC06025_4c454fd9.JPG',
    alt: 'Open-air rooftop terrace dining beside Flame Onn Restaurant at Hotel Radoli House, Jaipur during twilight',
    caption: 'Open-Air Rooftop Terrace — Flame Onn Restaurant, Hotel Radoli House',
    isPreview: false,
    slotKey: 'rooftopTerrace',
    objectPosition: 'center center',
  },
  rooftopArches: {
    src: '/assets/aistudio/DSC06020_91c64eb6.JPG',
    alt: 'Rooftop dining pavilion with illuminated Rajasthani arches and Jaipur sunset city view at Hotel Radoli House',
    caption: 'Rooftop Dining Pavilion — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'rooftopArches',
    objectPosition: 'center 58%',
  },

  // Swimming Pool Photography
  swimmingPool: {
    src: '/src/assets/images/swimming_pool_1797829416178.jpg',
    alt: 'Common courtyard swimming pool framed by heritage arches (illustrative preview)',
    caption: 'Common Swimming Pool — Replace with original pool photograph',
    isPreview: true,
    slotKey: 'swimmingPool',
    objectPosition: 'center center',
  },

  // Additional Hotel Areas (for About & Gallery pages)
  corridorHeritage: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_12.22.05_PM_d57a79eb.jpeg',
    alt: 'Heritage corridor seating area with Rajputana shield crest and hand-painted walls at Hotel Radoli House',
    caption: 'Heritage Corridor & Verandah — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'corridorHeritage',
    objectPosition: 'center 45%',
  },
  courtyardEntrance: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_12.19.59_PM_bc6f3976.jpeg',
    alt: 'Reception area and carved wooden entrance door at Hotel Radoli House, Jaipur',
    caption: 'Courtyard & Reception Area — Hotel Radoli House, Jaipur',
    isPreview: false,
    slotKey: 'courtyardEntrance',
    objectPosition: 'center 55%',
  },

  // Jaipur Attractions Photography
  jaipurHawaMahal: {
    src: '/src/assets/images/jaipur_hawa_mahal_1797829416869.jpg',
    alt: 'Hawa Mahal sandstone palace facade in Jaipur',
    caption: 'Hawa Mahal, Pink City',
    isPreview: false,
    slotKey: 'jaipurHawaMahal',
    objectPosition: 'center center',
  },
  jaipurAmberFort: {
    src: '/images/jaipur/amber-fort.jpg',
    alt: 'Amber Fort courtyard and sandstone palace walls in Jaipur, Rajasthan',
    caption: 'Amber Fort, Jaipur',
    isPreview: false,
    slotKey: 'jaipurAmberFort',
    objectPosition: 'center center',
  },
  jaipurJantarMantar: {
    src: '/src/assets/images/jaipur_jantar_mantar_1797916691066.jpg',
    alt: 'Jantar Mantar astronomical observatory instruments in Jaipur, Rajasthan',
    caption: 'Jantar Mantar, Pink City',
    isPreview: false,
    slotKey: 'jaipurJantarMantar',
    objectPosition: 'center center',
  },
  jaipurCityPalace: {
    src: '/images/jaipur/city-palace.jpg',
    alt: 'City Palace Diwan-i-Khas and royal courtyard in Jaipur, Rajasthan',
    caption: 'City Palace, Jaipur',
    isPreview: false,
    slotKey: 'jaipurCityPalace',
    objectPosition: 'center center',
  },
  jaipurJalMahal: {
    src: '/src/assets/images/jaipur_jal_mahal_1797916691492.jpg',
    alt: 'Jal Mahal palace floating on Man Sagar Lake in Jaipur, Rajasthan',
    caption: 'Jal Mahal, Man Sagar Lake',
    isPreview: false,
    slotKey: 'jaipurJalMahal',
    objectPosition: 'center center',
  },
  jaipurNahargarhFort: {
    src: '/src/assets/images/jaipur_nahargarh_fort_1797916692117.jpg',
    alt: 'Nahargarh Fort on the Aravalli hills overlooking Jaipur',
    caption: 'Nahargarh Fort, Aravalli Hills',
    isPreview: false,
    slotKey: 'jaipurNahargarhFort',
    objectPosition: 'center center',
  },
  jaipurAlbertHall: {
    src: '/src/assets/images/jaipur_albert_hall_1797916694115.jpg',
    alt: 'Albert Hall Museum Indo-Saracenic architecture in Ram Niwas Garden, Jaipur',
    caption: 'Albert Hall Museum, Jaipur',
    isPreview: false,
    slotKey: 'jaipurAlbertHall',
    objectPosition: 'center center',
  },
  jaipurJaigarhFort: {
    src: '/images/jaipur/jaigarh-fort.jpg',
    alt: 'Jaigarh Fort sandstone ramparts overlooking the Aravalli ridge in Jaipur',
    caption: 'Jaigarh Fort, Jaipur',
    isPreview: false,
    slotKey: 'jaipurJaigarhFort',
    objectPosition: 'center center',
  },
  jaipurJohariBazaar: {
    src: '/images/jaipur/johari-bazaar.jpg',
    alt: 'Johari Bazaar terracotta pink jewellers arcade in Jaipur',
    caption: 'Johari Bazaar, Pink City',
    isPreview: false,
    slotKey: 'jaipurJohariBazaar',
    objectPosition: 'center center',
  },
  jaipurBapuBazaar: {
    src: '/src/assets/images/jaipur_bapu_bazaar_1797916694594.jpg',
    alt: 'Bapu Bazaar traditional textile and craft shopping street in Jaipur',
    caption: 'Bapu Bazaar, Pink City',
    isPreview: false,
    slotKey: 'jaipurBapuBazaar',
    objectPosition: 'center center',
  },
  jaipurTripoliaBazaar: {
    src: '/images/jaipur/tripolia-bazaar.jpg',
    alt: 'Tripolia Bazaar carved sandstone market signage and Pink City arcade in Jaipur',
    caption: 'Tripolia Bazaar, Pink City',
    isPreview: false,
    slotKey: 'jaipurTripoliaBazaar',
    objectPosition: 'center center',
  },
  jaipurChandpoleMarket: {
    src: '/images/jaipur/chandpole-market.jpg',
    alt: 'Bustling heritage bazaar street inside Jaipur Walled City near Chandpole Market',
    caption: 'Chandpole Market, Walled City',
    isPreview: false,
    slotKey: 'jaipurChandpoleMarket',
    objectPosition: 'center center',
  },
  jaipurMIRoad: {
    src: '/images/jaipur/mi-road.jpg',
    alt: 'Panch Batti Circle and commercial facade on Mirza Ismail (MI) Road in Jaipur',
    caption: 'MI Road, Jaipur',
    isPreview: false,
    slotKey: 'jaipurMIRoad',
    objectPosition: 'center center',
  },
  jaipurPinkCityMarket: {
    src: '/src/assets/images/jaipur_pink_city_market_1797916692871.jpg',
    alt: 'Pink City walled market arcades lined with terracotta facades in Jaipur',
    caption: 'Pink City Market Area, Jaipur',
    isPreview: false,
    slotKey: 'jaipurPinkCityMarket',
    objectPosition: 'center center',
  },
} as const satisfies Record<string, ImageAsset>;

export type SiteImageKey = keyof typeof SITE_IMAGES;
