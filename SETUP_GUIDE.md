# Hotel Radoli House — Setup & Content Guide

This website uses a centralized configuration structure so you can update photographs, contact information, About Us copy, Google Maps details, and your WhatsApp booking URL without editing page components.

## 1. Add Your Official WhatsApp Booking Link

Open `src/config/hotelConfig.ts` and update:

```ts
export const WHATSAPP_BOOKING_URL = 'PASTE_MY_WHATSAPP_LINK_HERE';
```

Replace it with your verified WhatsApp link, for example:
- `https://wa.me/91XXXXXXXXXX`
- `https://api.whatsapp.com/send?phone=91XXXXXXXXXX`

Every WhatsApp button across all 9 pages reads this single variable automatically.

## 2. Replace Hotel Photographs

1. Save your original JPG or WebP photos inside `public/images/` (or `src/assets/images/`).
2. Open `src/config/images.ts`.
3. Update the `src` field for each named key:
   - `hotelExterior`
   - `hotelLobby`
   - `standardRoom`
   - `deluxeRoom`
   - `superDeluxeRoom`
   - `familyRoom`
   - `suiteRoom`
   - `restaurant`
   - `restaurantSeating`
   - `rooftop`
   - `swimmingPool`
   - `corridorHeritage`
   - `courtyardEntrance`
   - Jaipur attraction keys (`jaipurHawaMahal`, `jaipurAmberFort`, etc.)
4. Set `isPreview: false` once you replace a temporary preview image with your original photograph.

Any slot with `src: ''` safely displays an architectural placeholder plate showing its config key name instead of a broken image.

## 3. Update Hotel Contact Information

Open `src/config/hotelConfig.ts` and update `HOTEL_INFO.contact`:

- `address`: Replace `[ADD / CONFIRM HOTEL ADDRESS]`
- `phone`: Replace `[ADD / CONFIRM HOTEL PHONE NUMBER]` (automatically enables the Call button)
- `email`: Replace `[ADD / CONFIRM HOTEL EMAIL]` (automatically enables the Email button)
- `googleMapsUrl`: Replace `[ADD HOTEL GOOGLE MAPS LINK]` (automatically enables the Open in Google Maps button)
- `googleMapsOrigin`: Add the exact hotel address or `"latitude,longitude"` so Google Maps Directions links calculate routes from Hotel Radoli House.

## 4. Edit About Us Content & Room Descriptions

- **About Us**: Edit `ABOUT_CONTENT` in `src/config/hotelConfig.ts` (`introPlaceholder`, `heritageParagraphs`, `hospitalityParagraphs`).
- **Rooms**: Edit `ROOM_CATEGORIES` in `src/config/hotelConfig.ts` to update `shortDescription` and `fullDescription` for any category.

## 5. Configure Jaipur Attraction Distances & Google Maps

- By default, `JAIPUR_ATTRACTIONS` in `src/config/hotelConfig.ts` uses editable placeholders (`[Distance from hotel — to be updated]` and `[Travel time — to be updated]`).
- You can either enter verified distances and travel times directly in `src/config/hotelConfig.ts`, or connect a backend proxy endpoint calling the Google Maps **Routes API** (`computeRouteMatrix`) with a server-side Google Maps API key (never expose private API keys in client-side source files).

## 6. Contact Enquiry Form Backend (Optional)

The Contact Us form validates all fields and displays a confirmation state ready to forward via WhatsApp. To receive Contact Us submissions by email automatically, connect the form submission handler in `src/pages/ContactPage.tsx` to an email service or server API route.

## 7. Run Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
