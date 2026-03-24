import type { Venue } from "./types";

const venueModules = import.meta.glob<Venue>("/data/listings/**/*.json", {
  eager: true,
  import: "default",
});

let _allVenues: Venue[] | null = null;

export function getAllVenues(): Venue[] {
  if (!_allVenues) {
    _allVenues = Object.values(venueModules).filter(Boolean);
  }
  return _allVenues;
}

export function getEnrichedVenues(): Venue[] {
  return getAllVenues().filter((v) => v.isEnriched);
}

export function getFeaturedVenues(): Venue[] {
  return getAllVenues().filter((v) => v.isFeatured);
}

export function getVenuesByCounty(countySlug: string): Venue[] {
  return getAllVenues().filter((v) => v.address.countySlug === countySlug);
}

export function getVenuesByRegion(regionSlug: string): Venue[] {
  return getAllVenues().filter((v) => v.address.regionSlug === regionSlug);
}

export function getVenuesByCategory(categorySlug: string): Venue[] {
  return getAllVenues().filter((v) => v.categories.includes(categorySlug as any));
}

export function getVenue(
  countySlug: string,
  slug: string
): Venue | undefined {
  return getAllVenues().find(
    (v) => v.address.countySlug === countySlug && v.slug === slug
  );
}

export function getNearbyVenues(venue: Venue, limit = 4): Venue[] {
  const all = getVenuesByCounty(venue.address.countySlug).filter(
    (v) => v.slug !== venue.slug
  );

  if (all.length === 0) {
    // Fall back to same region
    return getVenuesByRegion(venue.address.regionSlug)
      .filter((v) => v.slug !== venue.slug)
      .slice(0, limit);
  }

  return all
    .map((v) => ({
      venue: v,
      distance: haversine(
        venue.coordinates.lat,
        venue.coordinates.lng,
        v.coordinates.lat,
        v.coordinates.lng
      ),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map((v) => v.venue);
}

function haversine(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function getUniqueCounties(): { name: string; slug: string; region: string; regionSlug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; region: string; regionSlug: string; count: number }>();
  for (const v of getAllVenues()) {
    const existing = map.get(v.address.countySlug);
    if (existing) {
      existing.count++;
    } else {
      map.set(v.address.countySlug, {
        name: v.address.county,
        slug: v.address.countySlug,
        region: v.address.region,
        regionSlug: v.address.regionSlug,
        count: 1,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function getUniqueRegions(): { name: string; slug: string; countyCount: number; venueCount: number }[] {
  const counties = getUniqueCounties();
  const map = new Map<string, { name: string; slug: string; countyCount: number; venueCount: number }>();
  for (const c of counties) {
    const existing = map.get(c.regionSlug);
    if (existing) {
      existing.countyCount++;
      existing.venueCount += c.count;
    } else {
      map.set(c.regionSlug, {
        name: c.region,
        slug: c.regionSlug,
        countyCount: 1,
        venueCount: c.count,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.venueCount - a.venueCount);
}
