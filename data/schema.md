# Venue Data Schema

This document defines the structured data schema for venue listings in the VenueHalls directory.

## Listing Fields

### Identity
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Charity number or generated UUID |
| `name` | string | Yes | Full venue name, e.g. "Broadclyst Village Hall" |
| `slug` | string | Yes | URL-safe slug, e.g. "broadclyst-village-hall" |
| `charityNumber` | string | No | Charity Commission registration number |

### Location
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `address.street` | string | No | Street address line |
| `address.town` | string | Yes | Town or village name |
| `address.county` | string | Yes | Ceremonial county, e.g. "Devon" |
| `address.countySlug` | string | Yes | URL-safe county slug, e.g. "devon" |
| `address.postcode` | string | Yes | UK postcode, e.g. "EX5 3HR" |
| `address.region` | string | Yes | English region, e.g. "South West" |
| `address.regionSlug` | string | Yes | URL-safe region slug, e.g. "south-west" |
| `coordinates.lat` | number | Yes | Latitude from postcodes.io |
| `coordinates.lng` | number | Yes | Longitude from postcodes.io |

### Classification
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `categories` | string[] | Yes | Venue type categories (see Category Values) |
| `suitableFor` | string[] | No | Event types this venue is suitable for (see Event Types) |

### Details
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `description` | string | Yes | 150-300 words of unique descriptive content |
| `shortDescription` | string | Yes | 1-2 sentence excerpt for listing cards |
| `capacity.seated` | number | No | Maximum seated capacity |
| `capacity.standing` | number | No | Maximum standing capacity |
| `facilities` | string[] | No | Available facilities (see Facility Values) |
| `hireRates.hourly` | string | No | Hourly hire rate or range, e.g. "£15-£25" |
| `hireRates.halfDay` | string | No | Half-day hire rate |
| `hireRates.fullDay` | string | No | Full-day hire rate |
| `hireRates.weekend` | string | No | Weekend hire rate |
| `hireRates.notes` | string | No | Additional pricing notes |

### Contact
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `contact.phone` | string | No | Phone number |
| `contact.email` | string | No | Email address |
| `contact.website` | string | No | Website URL |

### Enrichment
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `nearbyLandmarks` | string[] | No | Nearby points of interest with distances |
| `transportLinks` | string | No | Description of public transport access |
| `parkingInfo` | string | No | Parking availability details |

### Metadata
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `lastUpdated` | string | Yes | ISO 8601 date of last data update |
| `dataSource` | string | Yes | One of: "charity-commission", "council", "manual" |
| `isEnriched` | boolean | Yes | Whether the listing has been manually enriched |
| `isFeatured` | boolean | Yes | Whether this is a featured/promoted listing |

---

## Category Values

| Slug | Display Name |
|------|-------------|
| `village-hall` | Village Hall |
| `community-centre` | Community Centre |
| `church-hall` | Church Hall |
| `memorial-hall` | Memorial Hall |
| `parish-hall` | Parish Hall |
| `town-hall` | Town Hall |
| `scout-hut` | Scout Hut |
| `sports-pavilion` | Sports Pavilion |
| `social-club` | Social Club |

## Event Types

| Slug | Display Name |
|------|-------------|
| `weddings` | Wedding Receptions |
| `parties` | Parties |
| `meetings` | Meetings |
| `classes` | Classes & Courses |
| `exhibitions` | Exhibitions |
| `concerts` | Concerts & Performances |
| `fundraisers` | Fundraising Events |
| `fitness` | Fitness & Exercise |
| `children-parties` | Children's Parties |
| `wakes` | Wakes & Memorial Events |
| `corporate` | Corporate Events |
| `workshops` | Workshops |

## Facility Values

| Slug | Display Name |
|------|-------------|
| `kitchen` | Kitchen |
| `commercial-kitchen` | Commercial Kitchen |
| `parking` | Car Parking |
| `wheelchair-access` | Wheelchair Access |
| `wifi` | Wi-Fi |
| `stage` | Stage |
| `projector` | Projector |
| `sound-system` | Sound System |
| `heating` | Heating |
| `bar` | Licensed Bar |
| `garden` | Garden / Outdoor Space |
| `changing-rooms` | Changing Rooms |
| `toilets` | Toilets |
| `disabled-toilets` | Accessible Toilets |
| `piano` | Piano |

---

## Data Sources

1. **Charity Commission Register** — Primary source. Provides name, charity number, address, postcode, contact details for registered venue charities.
2. **postcodes.io API** — Free geocoding. Converts postcodes to lat/lng coordinates, county, and region.
3. **Manual Research** — Enrichment from venue websites, Facebook pages, Google Business profiles for capacity, facilities, rates, and descriptions.
4. **Council Open Data** — Supplementary data from local authority portals (Bassetlaw, Lichfield, Somerset, etc.).
