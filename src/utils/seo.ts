import type { Venue } from "./types";
import { CATEGORY_LABELS } from "./types";

export function venueTitle(venue: Venue): string {
  return `${venue.name} — Hire in ${venue.address.town}, ${venue.address.county} | VenueHalls`;
}

export function venueDescription(venue: Venue): string {
  const desc = venue.shortDescription || venue.description;
  return desc.length > 155 ? desc.slice(0, 152) + "..." : desc;
}

export function countyTitle(countyName: string): string {
  return `Village Halls & Venues for Hire in ${countyName} | VenueHalls`;
}

export function countyDescription(countyName: string, count: number): string {
  return `Browse ${count} village halls, community centres, and venues for hire in ${countyName}. Find the perfect space for your event.`;
}

export function regionTitle(regionName: string): string {
  return `Village Halls & Venues for Hire in ${regionName} | VenueHalls`;
}

export function regionDescription(regionName: string, count: number): string {
  return `Discover ${count} village halls and community venues across ${regionName}. Browse by county to find your ideal hire space.`;
}

export function categoryTitle(categorySlug: string): string {
  const label = CATEGORY_LABELS[categorySlug as keyof typeof CATEGORY_LABELS] || categorySlug;
  return `${label}s for Hire Across the UK | VenueHalls`;
}

export function categoryDescription(categorySlug: string, count: number): string {
  const label = CATEGORY_LABELS[categorySlug as keyof typeof CATEGORY_LABELS] || categorySlug;
  return `Find ${count} ${label.toLowerCase()}s available for hire across England. Compare facilities, capacity, and rates.`;
}

export function canonicalUrl(path: string): string {
  const base = "https://venuehalls.co.uk";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
