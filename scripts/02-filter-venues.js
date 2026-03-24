#!/usr/bin/env node
/**
 * Step 2: Filter Charity Commission data for venue charities
 *
 * Reads the extracted charity data and filters for entries whose names
 * match venue-related patterns (village hall, community centre, etc.).
 *
 * Outputs: data/processed/venues-base.json
 *
 * Usage: node scripts/02-filter-venues.js
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RAW_DIR = join(__dirname, "..", "data", "raw");
const PROCESSED_DIR = join(__dirname, "..", "data", "processed");
const OUTPUT = join(PROCESSED_DIR, "venues-base.json");

// Patterns to match venue charities (case-insensitive)
const VENUE_PATTERNS = [
  /village hall/i,
  /community centre/i,
  /community center/i,
  /memorial hall/i,
  /church hall/i,
  /parish hall/i,
  /town hall/i,
  /scout hut/i,
  /community hall/i,
  /village institute/i,
  /institute hall/i,
  /social club/i,
  /sports pavilion/i,
  /recreation hall/i,
  /public hall/i,
];

// Map name patterns to categories
function categorise(name) {
  const n = name.toLowerCase();
  if (n.includes("village hall") || n.includes("village institute"))
    return ["village-hall"];
  if (
    n.includes("community centre") ||
    n.includes("community center") ||
    n.includes("community hall")
  )
    return ["community-centre"];
  if (n.includes("church hall")) return ["church-hall"];
  if (n.includes("memorial hall")) return ["memorial-hall"];
  if (n.includes("parish hall")) return ["parish-hall"];
  if (n.includes("town hall") || n.includes("public hall"))
    return ["town-hall"];
  if (n.includes("scout hut")) return ["scout-hut"];
  if (n.includes("sports pavilion") || n.includes("recreation hall"))
    return ["sports-pavilion"];
  if (n.includes("social club")) return ["social-club"];
  return ["village-hall"];
}

function main() {
  console.log("Step 2: Filter for venue charities");

  // Look for the extracted charity file
  const possibleFiles = [
    "publicextract.charity.txt",
    "publicextract.charity.csv",
  ];
  let charityFile = null;
  for (const f of possibleFiles) {
    const path = join(RAW_DIR, f);
    if (existsSync(path)) {
      charityFile = path;
      break;
    }
  }

  if (!charityFile) {
    console.error(
      "No charity data file found in data/raw/. Run step 01 first."
    );
    console.log(
      "Alternatively, place publicextract.charity.txt in data/raw/"
    );
    process.exit(1);
  }

  console.log(`Reading: ${charityFile}`);
  const raw = readFileSync(charityFile, "utf-8");
  const lines = raw.split("\n");
  const headers = lines[0].split("\t");

  console.log(`Total charities: ${lines.length - 1}`);
  console.log(`Headers: ${headers.join(", ")}`);

  // Find column indices
  const nameIdx = headers.findIndex(
    (h) =>
      h.toLowerCase().includes("charity_name") ||
      h.toLowerCase().includes("name")
  );
  const numberIdx = headers.findIndex(
    (h) =>
      h.toLowerCase().includes("organisation_number") ||
      h.toLowerCase().includes("charity_number")
  );
  const statusIdx = headers.findIndex((h) =>
    h.toLowerCase().includes("registration_status")
  );
  const postcodeIdx = headers.findIndex((h) =>
    h.toLowerCase().includes("postcode")
  );
  const phoneIdx = headers.findIndex((h) =>
    h.toLowerCase().includes("phone")
  );
  const emailIdx = headers.findIndex((h) =>
    h.toLowerCase().includes("email")
  );
  const webIdx = headers.findIndex(
    (h) => h.toLowerCase().includes("web") || h.toLowerCase().includes("url")
  );

  const venues = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split("\t");
    if (cols.length < 3) continue;

    const name = cols[nameIdx]?.trim();
    const status = statusIdx >= 0 ? cols[statusIdx]?.trim() : "Registered";

    // Only registered charities
    if (status && status !== "Registered") continue;

    // Check if name matches any venue pattern
    if (!name || !VENUE_PATTERNS.some((p) => p.test(name))) continue;

    venues.push({
      id: cols[numberIdx]?.trim() || `venue-${i}`,
      name: name,
      charityNumber: cols[numberIdx]?.trim() || undefined,
      postcode: postcodeIdx >= 0 ? cols[postcodeIdx]?.trim() : undefined,
      phone: phoneIdx >= 0 ? cols[phoneIdx]?.trim() : undefined,
      email: emailIdx >= 0 ? cols[emailIdx]?.trim() : undefined,
      website: webIdx >= 0 ? cols[webIdx]?.trim() : undefined,
      categories: categorise(name),
    });
  }

  console.log(`Matched venues: ${venues.length}`);

  if (!existsSync(PROCESSED_DIR)) {
    mkdirSync(PROCESSED_DIR, { recursive: true });
  }
  writeFileSync(OUTPUT, JSON.stringify(venues, null, 2));
  console.log(`Output: ${OUTPUT}`);
}

main();
