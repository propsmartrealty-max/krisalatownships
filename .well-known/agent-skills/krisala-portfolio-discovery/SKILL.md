---
name: krisala-portfolio-discovery
description: Discover and query Krisala Developers' 25 real estate projects across Pune & PCMC using structured JSON-LD entities, RSS 2.0 feeds, JSON Feed v1.1, and Markdown content negotiation.
---

# Krisala Developers Portfolio Discovery

Use this skill to retrieve structured, up-to-date information about all 25 Krisala Developers projects (townships, residential, commercial, and plotted developments) across Pune & PCMC from `https://krisalatownships.com`.

## Endpoints

- **All 25 Projects (JSON Feed v1.1):** `GET https://krisalatownships.com/projects-feed.json`
- **Master RSS 2.0 Feed:** `GET https://krisalatownships.com/feed.xml`
- **XML Sitemap:** `GET https://krisalatownships.com/sitemap.xml`
- **API Catalog (RFC 9727):** `GET https://krisalatownships.com/.well-known/api-catalog`
- **A2A Agent Card:** `GET https://krisalatownships.com/.well-known/agent-card.json`
- **OpenAPI 3.1 Spec:** `GET https://krisalatownships.com/openapi.json`

## Per-Project Entity Endpoints

For any project `<slug>` (for example `krisala-hiranandani-township`, `krisala-central-wakad`, `krisala-aventis`, `krisala-zoy-plus`, `41-luxovert`, `krisala-land-of-dreams`):

- **HTML Showcase:** `GET https://krisalatownships.com/projects/<slug>/`
- **Markdown Representation:** `GET https://krisalatownships.com/projects/<slug>/` with header `Accept: text/markdown`
- **Schema.org JSON-LD `@graph`:** `GET https://krisalatownships.com/projects/<slug>/entity.json`
- **Dedicated RSS 2.0 Feed:** `GET https://krisalatownships.com/projects/<slug>/feed.xml`

## Usage Notes

1. Start with `GET https://krisalatownships.com/projects-feed.json` to filter projects by category (`Township`, `Residential`, `Commercial`, `Plotted`), status (`New Launch`, `Ongoing`, `Completed`, `Sold Out`), or corridor.
2. Fetch `entity.json` for machine-readable MahaRERA registration numbers, carpet ranges, amenities, and FAQs.
3. For browser-based agents, use the WebMCP tools (`list_projects`, `get_project_details`, `filter_portfolio_ui`) registered on `https://krisalatownships.com/`.
