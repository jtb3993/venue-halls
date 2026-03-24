#!/usr/bin/env node
/**
 * Step 3: Geocode venues via postcodes.io
 *
 * Reads venues-base.json and enriches each entry with coordinates,
 * county, and region data from the free postcodes.io bulk API.
 *
 * Usage: node scripts/03-enrich-postcodes.js
 */

import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT = join(__dirname, "..", "data", "processed", "venues-base.json");
const OUTPUT = INPUT; // Overwrite in place

const BATCH_SIZE = 100;
const DELAY_MS = 150;

// County name normalisation to match our counties.json slugs
function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Map postcodes.io region names to our region slugs
const REGION_MAP = {
  "North East": "north-east",
  "North West": "north-west",
  "Yorkshire and The Humber": "yorkshire-and-the-humber",
  "East Midlands": "east-midlands",
  "West Midlands": "west-midlands",
  "East of England": "east-of-england",
  "South East": "south-east",
  "South West": "south-west",
  London: "london",
};

async function bulkLookup(postcodes) {
  const response = await fetch("https://api.postcodes.io/postcodes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ postcodes }),
  });
  if (!response.ok) {
    throw new Error(`postcodes.io API error: ${response.status}`);
  }
  return response.json();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  console.log("Step 3: Geocode venues via postcodes.io");

  const venues = JSON.parse(readFileSync(INPUT, "utf-8"));
  console.log(`Venues to geocode: ${venues.length}`);

  // Filter venues with postcodes
  const withPostcode = venues.filter((v) => v.postcode);
  console.log(`Venues with postcodes: ${withPostcode.length}`);

  // Process in batches
  for (let i = 0; i < withPostcode.length; i += BATCH_SIZE) {
    const batch = withPostcode.slice(i, i + BATCH_SIZE);
    const postcodes = batch.map((v) => v.postcode);

    try {
      const result = await bulkLookup(postcodes);

      for (const item of result.result) {
        if (!item.result) continue;

        const venue = withPostcode.find(
          (v) =>
            v.postcode.replace(/\s/g, "").toUpperCase() ===
            item.query.replace(/\s/g, "").toUpperCase()
        );
        if (!venue) continue;

        const r = item.result;
        venue.coordinates = {
          lat: r.latitude,
          lng: r.longitude,
        };

        const county = r.admin_county || r.admin_district || "Unknown";
        const region = r.region || "Unknown";

        venue.county = county;
        venue.countySlug = slugify(county);
        venue.region = region;
        venue.regionSlug = REGION_MAP[region] || slugify(region);
        venue.town =
          r.admin_ward || r.parish || r.admin_district || "Unknown";
      }
    } catch (err) {
      console.error(`Batch ${i} failed: ${err.message}`);
    }

    const pct = Math.min(
      100,
      ((i + BATCH_SIZE) / withPostcode.length) * 100
    ).toFixed(0);
    process.stdout.write(`\rGeocoded: ${pct}%`);

    if (i + BATCH_SIZE < withPostcode.length) {
      await sleep(DELAY_MS);
    }
  }

  console.log("\nGeocoding complete.");
  writeFileSync(OUTPUT, JSON.stringify(venues, null, 2));
  console.log(`Updated: ${OUTPUT}`);
}

main().catch(console.error);
