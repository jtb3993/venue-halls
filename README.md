# VenueHalls — UK Village Hall & Community Venue Directory

A programmatic SEO static site listing village halls, community centres, and venues for hire across England. Built with Astro, styled with Tailwind CSS, deployed to Cloudflare Pages.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── data/
│   ├── listings/          # Venue JSON files (per county)
│   ├── categories.json    # Venue category definitions
│   ├── counties.json      # County metadata
│   ├── regions.json       # Region → county mappings
│   └── schema.md          # Data schema documentation
├── scripts/               # Data pipeline scripts
│   ├── 01-download-charity-data.js
│   ├── 02-filter-venues.js
│   ├── 03-enrich-postcodes.js
│   ├── 04-generate-slugs.js
│   ├── 05-merge-manual-data.js
│   └── generate-seed-data.js
├── src/
│   ├── components/        # Astro components
│   ├── content/guides/    # Markdown guide articles
│   ├── layouts/           # Page layouts
│   ├── pages/             # Route pages
│   ├── styles/            # Global CSS
│   └── utils/             # TypeScript utilities
├── research/              # Niche analysis
├── docs/                  # Growth plan
└── public/                # Static assets
```

## Data Pipeline

To populate the site from Charity Commission data:

```bash
# 1. Download Charity Commission register
node scripts/01-download-charity-data.js

# 2. Filter for venue charities
node scripts/02-filter-venues.js

# 3. Geocode postcodes via postcodes.io
node scripts/03-enrich-postcodes.js

# 4. Generate slugs and individual venue files
node scripts/04-generate-slugs.js

# 5. Merge manual enrichments
node scripts/05-merge-manual-data.js
```

The seed data (55 enriched venues) is already included in `data/listings/`.

## Deployment to Cloudflare Pages

### Option 1: Wrangler CLI

```bash
# Install wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build and deploy
npm run build
npx wrangler deploy
```

### Option 2: Git Integration

1. Push this repo to GitHub
2. In Cloudflare Dashboard → Pages → Create a project
3. Connect your GitHub repo
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node.js version: 18+
5. Deploy

### Custom Domain

1. In Cloudflare Pages → your project → Custom domains
2. Add `venuehalls.co.uk` (or your domain)
3. Update DNS records as instructed

## Key URLs

```
/                           Homepage
/venues/                    Browse all regions
/venues/[region]/           Region hub
/venues/[region]/[county]/  County listings
/venues/[region]/[county]/[slug]/  Venue detail
/categories/                All categories
/categories/[category]/     Category listings
/guides/                    All guides
/guides/[slug]/             Guide article
```

## Tech Stack

- [Astro](https://astro.build/) — Static site generator
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Cloudflare Pages](https://pages.cloudflare.com/) — Edge deployment
- [postcodes.io](https://postcodes.io/) — UK postcode geocoding API

## SEO Features

- XML sitemap (auto-generated via @astrojs/sitemap)
- JSON-LD structured data (CommunityCenter schema) on every venue page
- Canonical URLs on all pages
- Unique meta titles and descriptions
- Internal linking: venue → county → region, venue → category, venue → nearby venues
- `noindex` on non-enriched pages to prevent thin content indexing
- Guide articles targeting informational queries
