# Google SEO Compliance, Anti-Spam & Keyword Architecture (`krisalatownships.com`)

This site implements the **50,000-keyword database** strictly under **Google Search Essentials & Spam Policies** — maximizing organic topical authority with **zero spam risk**.

## Why We Never Dump 50,000 Raw Keywords Into HTML

Google explicitly penalizes:
- **Keyword stuffing** (repeating modifiers like *"price buy cost brochure floor plan..."* unnaturally in copy, alt text, hidden divs, or `<meta name="keywords">`).
- **Doorway pages / scaled content abuse** (auto-generating thousands of near-duplicate pages for every keyword permutation or localities where Krisala has no project).
- **Misleading availability claims** (advertising sold-out phases like *Everland*, *41 Luxovert*, *41 Zillenia*, or *41 West World* as available).

## How the Database Is Mapped (White-Hat Topic Clusters)

| Keyword Database Cluster | Canonical Target Page(s) | Implementation |
| --- | --- | --- |
| **Brand & Project Intent** (*buy, price, cost, booking, brochure, floor plan, master plan, amenities, location, reviews, resale, rent, investment, site visit, possession, RERA*) | `/projects/<slug>/` (**26 standalone pages**) | Dedicated human-readable Topic-Cluster Quick Answers card, long-form editorial guide, spec sheet, interactive CAD blueprints, 6-question `FAQPage` JSON-LD, `entity.json`, and dedicated `feed.xml`. |
| **Configurations** (*1 RK, 1/2/2.5/2.75/3/3.5/4 BHK, studio, duplex, villa, NA plot*) | `/projects/<slug>/` + `/collections/{townships,residential,commercial,plotted}/` | Accurate per-project configuration specs (never claiming unavailable configurations). |
| **Micro-Market / Location** (*Tathawade, Hinjawadi, Punawale, Wakad, Ravet, Balewadi, Mamurdi, Hadapsar, Vadgaon–Lonavala, Nagpur*) | `/locations/<corridor>/` (**10 real corridors only**) | Dedicated local SEO pages ONLY for corridors with real Krisala projects — no fake doorway pages. |
| **Research, Cost & Comparison** (*stamp duty, MahaRERA checklist, NRI buying, metro/Ring Road impact, township vs standalone, +0.25 bed*) | `/guides/*` (**10 pillar guides**) + `/compare/` + `/emi-calculator/` | Evergreen informational hubs with `Article` + `FAQPage` + `WebApplication` JSON-LD and internal links. |
| **Paid Search / Generic Pune Market** (~38K+ broad Pune locality permutations) | **Google Ads campaigns only** (not HTML pages) | Keep broad non-Krisala localities separated into Ad Groups with negative keywords after search-term review. |

## Verification Checklist
- One canonical URL per primary intent (`<link rel="canonical">`)
- Valid JSON-LD `@graph` on every HTML page (matching visible on-page content 1:1)
- Honest status labels (`New Launch`, `Ongoing`, `Delivered`, `Sold Out`) and phase-wise MahaRERA disclosures
- `sitemap.xml` (82 URLs) & `sitemap-index.xml` (4 child sitemaps) verified `Success` in Google Search Console

## Nagpur Township Keyword Intent Cluster Matrix (`krisala-hiranandani-nagpur-township`)

| Nagpur Keyword Cluster | Canonical Target Page | Coverage |
| --- | --- | --- |
| **Brand & JV** (*Krisala Hiranandani Nagpur, Eleva by Hiranandani Nagpur, New Nagpur Golf Township, Krisala Developers Nagpur*) | `/projects/krisala-hiranandani-nagpur-township/` | H1/title, editorial overview, `alternateName` JSON-LD, 10 FAQs |
| **Micro-Market & Connectivity** (*Ladgaon, Bid Borgaon Dam, Wardha Rd–MIHAN, New Nagpur IBFC, Samruddhi Mahamarg, NH-44, Nagpur Metro, AIIMS, IIM, MNLU, Airport, VCA Jamtha*) | `/locations/nagpur/` + `/projects/krisala-hiranandani-nagpur-township/` | Dedicated Nagpur corridor hub (corrected to `Nagpur, Maharashtra`), connectivity matrix, `areaServed` schema |
| **Product & Configs** (*luxury villa plots Nagpur, NA plots Wardha Road, plots near MIHAN, golf-facing plots, 3 & 4 BHK villas Nagpur, neoclassical townhouses*) | `/projects/krisala-hiranandani-nagpur-township/` + `/guides/krisala-hiranandani-nagpur-township-guide/` | Interactive golf master layout, CAD blueprints, Plots vs. Villas buyer guide |
| **Commercial & Research Intent** (*price list, cost sheet, EOI pre-launch booking, MahaRERA verification, brochure, NRI investment, ROI, site visit*) | `/projects/krisala-hiranandani-nagpur-township/` + `/guides/krisala-hiranandani-nagpur-township-guide/` + `/emi-calculator/` | 10-question `FAQPage` JSON-LD + 8-question guide FAQs + live EMI/Stamp Duty calculator |
