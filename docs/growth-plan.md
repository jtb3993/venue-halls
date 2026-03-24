# VenueHalls Growth Plan

## Current State

- 55 fully enriched venue listings across 15 counties
- 5 guide articles targeting informational queries
- Complete SEO infrastructure (sitemap, JSON-LD, internal linking, canonical URLs)
- Static site on Cloudflare Pages

---

## Phase 1: Scale to 500+ Listings (Months 1-3)

### Data Expansion
1. **Run the full Charity Commission pipeline** — download the complete register, filter for ~8,000-12,000 venue charities
2. **Batch geocode** all venues via postcodes.io
3. **Prioritise enrichment** by county, starting with the highest-search-volume areas:
   - London boroughs
   - Home Counties (Surrey, Kent, Essex, Hertfordshire)
   - Major tourist counties (Cornwall, Devon, North Yorkshire, Cotswolds)
4. **Target 50 enriched venues per month** through manual research of venue websites, Facebook pages, and Google Business profiles
5. **Template descriptions** for non-enriched venues (with `noindex` until enriched)

### Quality Targets
- Every enriched listing: 150-300 words unique description, capacity, at least 3 facilities, hire rates
- Remove `noindex` only when a listing meets quality thresholds
- Progressive enrichment: prioritise venues in areas with higher search demand

---

## Phase 2: Outreach & Featured Listings (Months 2-6)

### Venue Manager Outreach
1. **Email campaign**: Contact venue booking secretaries via Charity Commission contact details
   - Introduce VenueHalls and their free listing
   - Invite them to claim and update their listing
   - Mention featured listing options
2. **Template email sequence**:
   - Email 1: "Your venue is listed on VenueHalls — check your details"
   - Email 2 (if no response, 2 weeks later): "Update your listing for free"
   - Email 3 (1 month later): "Featured listings now available"

### Featured Listing Programme
- **Pricing**: £5-£15/month depending on features
- **Benefits**:
  - "Featured" badge on listing card
  - Priority placement in county and category pages
  - Highlighted in search results
  - Social media promotion
- **Target**: 20 featured listings by month 6 (£100-£300/month recurring revenue)

### Community Engagement
- Create a simple submission form for venue managers to add/update listings
- Respond to corrections within 48 hours
- Build trust through accuracy and responsiveness

---

## Phase 3: Content Calendar (Ongoing)

### Guide Articles — Monthly Publishing Schedule

**Seasonal content targeting informational queries:**

| Month | Article |
|-------|---------|
| January | "New Year's Party Venues: Village Halls for Hire" |
| February | "Valentine's Event Venues on a Budget" |
| March | "Spring Fete Planning Guide" |
| April | "Easter Events in Village Halls" |
| May | "Summer Wedding Reception Guide" |
| June | "Village Fete Season: How to Organise Yours" |
| July | "Holiday Club Venues for Children" |
| August | "Harvest Supper Planning Guide" |
| September | "Back to School: Classes & Clubs in Village Halls" |
| October | "Halloween Party Venues" |
| November | "Bonfire Night Events Guide" |
| December | "Christmas Party Venues: Village Hall Hire Guide" |

**Evergreen content (publish anytime):**
- "The Complete Guide to Village Hall Committees"
- "How to Apply for Village Hall Grants"
- "Energy Efficiency Improvements for Village Halls"
- "Running a Successful Village Hall Bar"
- "Village Hall Booking Systems Compared"

### Content Targets
- 2-3 articles per month (1 seasonal + 1-2 evergreen)
- Each article: 800-1,500 words targeting specific long-tail queries
- Internal links to relevant venue listings and category pages

---

## Phase 4: Monetisation Expansion (Months 6-12)

### Affiliate Revenue
- **Event equipment**: Amazon Associates links for party supplies, sound equipment, decorations, tableware
- **Catering supplies**: Links to commercial kitchen equipment suppliers
- **Insurance**: Affiliate partnerships with event insurance providers
- **Booking platforms**: Referral partnerships with online booking tools

### Display Advertising
- Cloudflare Web Analytics (free) for traffic monitoring
- Once traffic exceeds 10,000 monthly sessions, consider:
  - Google AdSense
  - Mediavine (requires 50,000 sessions/month)
  - Direct ad sales to local event suppliers

### Premium Services
- Featured listing programme (see Phase 2)
- "Verified" badge for venues that confirm their details directly
- Sponsored guide articles (clearly marked)

---

## Phase 5: Technical Improvements (Months 3-12)

### Search Functionality
- Add client-side search using Fuse.js with a pre-built JSON index
- Filter by county, category, capacity, and facilities
- Search results page with faceted filtering

### Maps
- Embed OpenStreetMap (free) or Leaflet maps on county pages showing venue locations
- Interactive map on homepage

### Performance
- Image optimisation (WebP, lazy loading) when venue photos are added
- Incremental builds for faster development
- Edge caching via Cloudflare

---

## Analytics Setup Recommendations

### Free Options (Start Here)
1. **Cloudflare Web Analytics**: Zero-JS analytics, built into Cloudflare Pages dashboard. No configuration needed.
2. **Google Search Console**: Essential for monitoring search performance, indexing status, and keyword rankings. Submit sitemap on day one.

### Paid Options (When Traffic Grows)
1. **Plausible Analytics** (€9/month): Privacy-friendly, lightweight script, EU-hosted. Good alternative to Google Analytics.
2. **Google Analytics 4**: Free but heavier. Use if you need detailed user journey data or conversion tracking.

### Key Metrics to Track
- **Organic search traffic**: The primary growth metric
- **Pages indexed**: Monitor via Google Search Console
- **Click-through rate**: Optimise titles and descriptions for underperforming pages
- **Top landing pages**: Identify which venues/guides drive the most traffic
- **Featured listing conversions**: Track outreach-to-signup rate

---

## Revenue Projections (Conservative)

| Month | Enriched Listings | Monthly Traffic | Featured Listings | Monthly Revenue |
|-------|:-:|:-:|:-:|:-:|
| 1 | 55 | 500 | 0 | £0 |
| 3 | 200 | 3,000 | 5 | £50 |
| 6 | 500 | 10,000 | 20 | £200 |
| 12 | 1,000 | 30,000 | 50 | £600 |

Revenue sources at month 12: Featured listings (£500) + Affiliate (£50) + Ads (£50).

These are conservative estimates. Programmatic SEO sites with 1,000+ quality pages targeting long-tail queries can achieve significantly higher traffic.
