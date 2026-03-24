export interface Venue {
  id: string;
  name: string;
  slug: string;
  charityNumber?: string;

  address: {
    street?: string;
    town: string;
    county: string;
    countySlug: string;
    postcode: string;
    region: string;
    regionSlug: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };

  categories: VenueCategory[];
  suitableFor: EventType[];

  description: string;
  shortDescription: string;
  capacity?: {
    seated?: number;
    standing?: number;
  };
  facilities: Facility[];
  hireRates?: {
    hourly?: string;
    halfDay?: string;
    fullDay?: string;
    weekend?: string;
    notes?: string;
  };

  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };

  nearbyLandmarks?: string[];
  transportLinks?: string;
  parkingInfo?: string;

  images?: {
    hero?: string;
    gallery?: string[];
  };

  lastUpdated: string;
  dataSource: "charity-commission" | "council" | "manual";
  isEnriched: boolean;
  isFeatured: boolean;
}

export type VenueCategory =
  | "village-hall"
  | "community-centre"
  | "church-hall"
  | "memorial-hall"
  | "parish-hall"
  | "town-hall"
  | "scout-hut"
  | "sports-pavilion"
  | "social-club";

export type EventType =
  | "weddings"
  | "parties"
  | "meetings"
  | "classes"
  | "exhibitions"
  | "concerts"
  | "fundraisers"
  | "fitness"
  | "children-parties"
  | "wakes"
  | "corporate"
  | "workshops";

export type Facility =
  | "kitchen"
  | "commercial-kitchen"
  | "parking"
  | "wheelchair-access"
  | "wifi"
  | "stage"
  | "projector"
  | "sound-system"
  | "heating"
  | "bar"
  | "garden"
  | "changing-rooms"
  | "toilets"
  | "disabled-toilets"
  | "piano";

export const CATEGORY_LABELS: Record<VenueCategory, string> = {
  "village-hall": "Village Hall",
  "community-centre": "Community Centre",
  "church-hall": "Church Hall",
  "memorial-hall": "Memorial Hall",
  "parish-hall": "Parish Hall",
  "town-hall": "Town Hall",
  "scout-hut": "Scout Hut",
  "sports-pavilion": "Sports Pavilion",
  "social-club": "Social Club",
};

export const EVENT_LABELS: Record<EventType, string> = {
  weddings: "Wedding Receptions",
  parties: "Parties",
  meetings: "Meetings",
  classes: "Classes & Courses",
  exhibitions: "Exhibitions",
  concerts: "Concerts & Performances",
  fundraisers: "Fundraising Events",
  fitness: "Fitness & Exercise",
  "children-parties": "Children's Parties",
  wakes: "Wakes & Memorial Events",
  corporate: "Corporate Events",
  workshops: "Workshops",
};

export const FACILITY_LABELS: Record<Facility, string> = {
  kitchen: "Kitchen",
  "commercial-kitchen": "Commercial Kitchen",
  parking: "Car Parking",
  "wheelchair-access": "Wheelchair Access",
  wifi: "Wi-Fi",
  stage: "Stage",
  projector: "Projector",
  "sound-system": "Sound System",
  heating: "Heating",
  bar: "Licensed Bar",
  garden: "Garden / Outdoor Space",
  "changing-rooms": "Changing Rooms",
  toilets: "Toilets",
  "disabled-toilets": "Accessible Toilets",
  piano: "Piano",
};

export interface County {
  name: string;
  slug: string;
  region: string;
  regionSlug: string;
}

export interface Region {
  name: string;
  slug: string;
  counties: string[];
}

export interface Category {
  name: string;
  slug: VenueCategory;
  description: string;
}
