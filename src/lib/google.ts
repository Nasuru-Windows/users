// Google Business Profile for Nasuru Windows Technologies.
//
// Not set yet: the rating, reviews and map pin previously here belonged to the Nasuru
// Interiors listing, so they were removed rather than shown under the windows brand.
// When the windows business has its own Google listing, fill in GOOGLE_PROFILE and
// GOOGLE_REVIEWS from it. Keep every figure identical to the listing (never round up or
// invent ratings or reviews). Until then the rating badge and reviews section stay hidden,
// and the map uses the address from the admin site settings.

export interface GoogleProfile {
  rating: number;
  reviewCount: number;
  checkedOn: string;
  /** Opens the listing on Google Maps. */
  mapsUrl: string;
  /** Opens the listing straight on its Reviews tab, where "Write a review" sits. */
  reviewsUrl: string;
  lat: number;
  lng: number;
  /** Name + street as Google lists them, so the map embed resolves to the business pin. */
  mapsQuery: string;
}

export const GOOGLE_PROFILE: GoogleProfile | null = null;

/** Opening hours (24h, Lagos time). Confirm these match the windows business. */
export const OPENING_HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
  label: 'Monday to Saturday, 8am to 6pm. Closed on Sunday.',
};

/** Selected Google reviews, quoted as written. Surname shortened to an initial. Newest first. */
export const GOOGLE_REVIEWS: { author: string; text: string; when: string }[] = [];
