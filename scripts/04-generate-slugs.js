#!/usr/bin/env node
/**
 * Step 4: Generate slugs and write individual venue JSON files
 *
 * Reads geocoded venues-base.json and writes individual venue files
 * into data/listings/[county-slug]/[venue-slug].json
 *
 * Usage: node scripts/04-generate-slugs.js
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import slugifyPkg from "slugify";

const slugify = slugifyPkg.default || slugifyPkg;
const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT = join(__dirname, "..", "data", "processed", "venues-base.json");
const LISTINGS_DIR = join(__dirname, "..", "data", "listings");

function makeSlug(name) {
  return slugify(name, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
}

function generateDescription(venue) {
  const cat = venue.categories[0] || "venue";
  const catLabel = cat
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const town = venue.town || "the local area";
  const county = venue.county || "England";
  const region = venue.region || "";

  return `${venue.name} is a ${catLabel.toLowerCase()} available for hire in ${town}, ${county}. Located in the ${region} region of England, this venue serves the local community as a space for events, meetings, and celebrations. Contact the venue directly for current availability and hire rates.`;
}

function generateShortDescription(venue) {
  const cat = venue.categories[0] || "venue";
  const catLabel = cat
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const town = venue.town || "the local area";
  const county = venue.county || "England";
  return `${catLabel} available for hire in ${town}, ${county}.`;
}

function main() {
  console.log("Step 4: Generate slugs and write venue files");

  const venues = JSON.parse(readFileSync(INPUT, "utf-8"));
  console.log(`Total venues: ${venues.length}`);

  // Track slugs per county to handle duplicates
  const slugCounts = {};
  let written = 0;

  for (const v of venues) {
    if (!v.countySlug || !v.coordinates) continue;

    const countyDir = join(LISTINGS_DIR, v.countySlug);
    if (!existsSync(countyDir)) {
      mkdirSync(countyDir, { recursive: true });
    }

    let slug = makeSlug(v.name);
    const key = `${v.countySlug}/${slug}`;
    if (slugCounts[key]) {
      slugCounts[key]++;
      slug = `${slug}-${slugCounts[key]}`;
    } else {
      slugCounts[key] = 1;
    }

    const venue = {
      id: v.id,
      name: v.name,
      slug,
      charityNumber: v.charityNumber || undefined,
      address: {
        street: undefined,
        town: v.town || "Unknown",
        county: v.county,
        countySlug: v.countySlug,
        postcode: v.postcode,
        region: v.region,
        regionSlug: v.regionSlug,
      },
      coordinates: v.coordinates,
      categories: v.categories,
      suitableFor: ["parties", "meetings", "classes", "workshops"],
      description: generateDescription(v),
      shortDescription: generateShortDescription(v),
      facilities: [],
      lastUpdated: new Date().toISOString().split("T")[0],
      dataSource: "charity-commission",
      isEnriched: false,
      isFeatured: false,
    };

    const outPath = join(countyDir, `${slug}.json`);
    writeFileSync(outPath, JSON.stringify(venue, null, 2));
    written++;
  }

  console.log(`Written: ${written} venue files`);
}

main();
