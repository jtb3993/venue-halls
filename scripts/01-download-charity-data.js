#!/usr/bin/env node
/**
 * Step 1: Download Charity Commission full register
 *
 * Downloads the tab-delimited extract of all registered charities
 * from the Charity Commission for England and Wales.
 *
 * Source: https://register-of-charities.charitycommission.gov.uk/en/register/full-register-download
 *
 * Usage: node scripts/01-download-charity-data.js
 */

import { existsSync, mkdirSync, createWriteStream } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import https from "https";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);
const __dirname = dirname(fileURLToPath(import.meta.url));
const RAW_DIR = join(__dirname, "..", "data", "raw");
const ZIP_URL =
  "https://ccewuksprdoneregsadata1.blob.core.windows.net/data/txt/publicextract.charity.zip";
const ZIP_PATH = join(RAW_DIR, "publicextract.charity.zip");

async function download(url, dest) {
  return new Promise((resolve, reject) => {
    if (!existsSync(dirname(dest))) {
      mkdirSync(dirname(dest), { recursive: true });
    }
    const file = createWriteStream(dest);
    https
      .get(url, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          download(response.headers.location, dest).then(resolve).catch(reject);
          return;
        }
        const total = parseInt(response.headers["content-length"] || "0", 10);
        let downloaded = 0;
        response.on("data", (chunk) => {
          downloaded += chunk.length;
          if (total > 0) {
            const pct = ((downloaded / total) * 100).toFixed(1);
            process.stdout.write(`\rDownloading: ${pct}%`);
          }
        });
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          console.log("\nDownload complete.");
          resolve();
        });
      })
      .on("error", (err) => {
        reject(err);
      });
  });
}

async function main() {
  console.log("Step 1: Download Charity Commission data");
  console.log(`URL: ${ZIP_URL}`);
  console.log(`Destination: ${ZIP_PATH}`);

  if (existsSync(ZIP_PATH)) {
    console.log("ZIP already exists, skipping download.");
  } else {
    await download(ZIP_URL, ZIP_PATH);
  }

  console.log("Extracting...");
  await execAsync(`cd "${RAW_DIR}" && tar -xf publicextract.charity.zip`);
  console.log("Extraction complete. Files in data/raw/:");
  const { stdout } = await execAsync(`ls -la "${RAW_DIR}"`);
  console.log(stdout);
}

main().catch(console.error);
