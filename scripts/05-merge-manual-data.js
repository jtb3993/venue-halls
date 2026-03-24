#!/usr/bin/env node
/**
 * Step 5: Merge manual enrichment data into venue files
 *
 * Reads data/manual-enrichments.json and merges enriched fields
 * (description, capacity, facilities, hire rates, contact) into
 * the corresponding venue JSON files.
 *
 * Usage: node scripts/05-merge-manual-data.js
 */

import { readFileSync, writeFileSync, existsSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ENRICHMENTS = join(__dirname, "..", "data", "manual-enrichments.json");
const LISTINGS_DIR = join(__dirname, "..", "data", "listings");

function findVenueFile(countySlug, slug) {
  const countyDir = join(LISTINGS_DIR, countySlug);
  if (!existsSync(countyDir)) return null;

  // Try exact match first
  const exact = join(countyDir, `${slug}.json`);
  if (existsSync(exact)) return exact;

  // Try fuzzy match
  const files = readdirSync(countyDir);
  const match = files.find((f) => f.startsWith(slug));
  return match ? join(countyDir, match) : null;
}

function main() {
  console.log("Step 5: Merge manual enrichments");

  if (!existsSync(ENRICHMENTS)) {
    console.log("No manual-enrichments.json found. Nothing to merge.");
    return;
  }

  const enrichments = JSON.parse(readFileSync(ENRICHMENTS, "utf-8"));
  console.log(`Enrichments to merge: ${enrichments.length}`);

  let merged = 0;

  for (const enrichment of enrichments) {
    const filePath = findVenueFile(
      enrichment.address?.countySlug || enrichment.countySlug,
      enrichment.slug
    );

    if (!filePath) {
      // Create new file if it doesn't exist
      const countySlug =
        enrichment.address?.countySlug || enrichment.countySlug;
      const dir = join(LISTINGS_DIR, countySlug);
      if (!existsSync(dir)) {
        const { mkdirSync } = await import("fs");
        mkdirSync(dir, { recursive: true });
      }
      const newPath = join(dir, `${enrichment.slug}.json`);
      writeFileSync(newPath, JSON.stringify(enrichment, null, 2));
      merged++;
      continue;
    }

    const existing = JSON.parse(readFileSync(filePath, "utf-8"));

    // Deep merge enrichment into existing
    const merged_venue = {
      ...existing,
      ...enrichment,
      address: { ...existing.address, ...(enrichment.address || {}) },
      isEnriched: true,
      lastUpdated: new Date().toISOString().split("T")[0],
    };

    writeFileSync(filePath, JSON.stringify(merged_venue, null, 2));
    merged++;
  }

  console.log(`Merged: ${merged} venues`);
}

main();
