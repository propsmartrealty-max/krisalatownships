/* ============================================================================
   KRISALA DEVELOPERS — STATIC SEO ENTITY & PER-PROJECT FEED GENERATOR (V2)
   Generates:
   - 25 standalone showcase HTML5 project pages (`projects/<slug>/index.html`)
   - 25 dedicated per-project RSS feeds (`projects/<slug>/feed.xml`)
   - 25 dedicated per-project JSON-LD entities (`projects/<slug>/entity.json`)
   - /projects/index.html showcase hub directory
   - /sitemap.xml (with image tags & all 25 entity URLs)
   - /feed.xml (master RSS 2.0) & /projects-feed.json (JSON Feed v1.1)
   - /robots.txt
   ============================================================================ */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PROJECTS } from "../js/data.js";
import { getProjectBlueprintData, renderFloorPlanSVG } from "../js/blueprints.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://krisala-portfolio.example").replace(/\/+$/, "");
const TODAY = "2027-01-01";
const PUB_UTC = new Date("2027-01-01T13:30:00Z").toUTCString();

const esc = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const resolveImg = (src = "", prefix = "../../") =>
  src.startsWith("http") ? src : `${prefix}${src}`;

const statusClass = (status) => {
  const s = status.toLowerCase();
  if (s.includes("new launch")) return "status-new-launch";
  if (s.includes("sold")) return "status-sold-out";
  if (s.includes("completed")) return "status-completed";
  return "status-ongoing";
};

function buildFaqs(p, bp) {
  const availabilityNote =
    p.status === "Sold Out"
      ? `${p.name} is currently Sold Out; buyers interested in Krisala homes nearby can explore ongoing projects in ${p.corridor} or compare alternatives via /compare/.`
      : p.status === "Completed"
      ? `${p.name} is a delivered community. Resale and rental availability varies by individual homeowner listings.`
      : `${p.name} is currently ${p.status} (${p.year}). Contact Krisala’s official advisory desk for current inventory, cost sheet, and booking milestones.`;

  if (p.id === "krisala-hiranandani-nagpur-township") {
    return [
      {
        q: "Where is Krisala × Hiranandani Nagpur Township located?",
        a: "The township is located at Ladgaon / Bid Borgaon Dam in the New Nagpur / International Business & Financial Corridor (IBFC) along Wardha Road–MIHAN, Nagpur — approx. 10–12 km from the Samruddhi Mahamarg interchange and smoothly connected to NH-44.",
      },
      {
        q: "What is the connection between Krisala Hiranandani Nagpur Township and Eleva by Hiranandani?",
        a: "The landmark ~₹2,100 Crore joint development brings together Pune-based Krisala Developers and Hiranandani Communities under the Eleva by Hiranandani township platform, introducing Central India’s first ~97–105+ acre golf & lakeside integrated luxury township.",
      },
      {
        q: "What residential plots and villas are offered in the Nagpur township?",
        a: "Indicative pre-launch offerings include custom NA residential villa plots (1,200–2,400+ sq. ft., indicative ₹75 Lakh+) and neoclassical 3 & 4 BHK independent villas and townhouses (2,200–3,500+ sq. ft., indicative ₹2.5 Crore+) overlooking the championship golf course and Bid Borgaon Dam.",
      },
      {
        q: "What makes the 16–20 acre golf course and lakefront master plan unique in Nagpur?",
        a: "Unlike standalone plotted layouts along Wardha Road, this master-planned gated community anchors ~16–20 acres of championship golf greens, Bid Borgaon Dam waterfront promenades, ~42,000 sq. ft. of destination clubhouses, underground utilities, and wide pedestrian-first tree-lined boulevards.",
      },
      {
        q: "How far is the township from MIHAN SEZ, AIIMS Nagpur, IIM Nagpur, MNLU & Airport?",
        a: "MIHAN SEZ (home to TCS, Infosys, HCL, Tech Mahindra), AIIMS Nagpur, IIM Nagpur, and MNLU Nagpur are approx. 15–20 minutes away, while Dr. Babasaheb Ambedkar International Airport is approx. 20–25 minutes away via the Wardha Road (NH-44) & Nagpur Metro corridor.",
      },
      {
        q: "What is the indicative price list, EOI booking amount, and payment plan?",
        a: "Indicative pre-launch pricing starts from ₹75 Lakh+ for residential villa plots and ₹2.5 Crore+ for 3 & 4 BHK neoclassical villas. Contact Krisala’s official advisory desk for current EOI registration windows, allotment priority, cost sheet, and milestone-linked payment plans.",
      },
      {
        q: "What is the MahaRERA registration status of Krisala × Hiranandani Nagpur Township?",
        a: "The project is currently in its announced Pre-Launch / Expression of Interest (EOI) phase. Buyers should independently verify phase-wise MahaRERA registration numbers, sanctioned master layouts, and completion timelines on the official MahaRERA portal prior to final allotment.",
      },
      {
        q: "Why is New Nagpur (Wardha Road–MIHAN–IBFC) a high-growth real estate investment corridor?",
        a: "Nagpur sits at India’s geographic zero-mile hub, boosted by the Samruddhi Mahamarg expressway, MIHAN SEZ IT/aviation expansion, multi-modal logistics, premier institutions (AIIMS, IIM, MNLU), and the planned New Nagpur International Business & Financial Corridor (IBFC).",
      },
      {
        q: "Is Krisala × Hiranandani Nagpur Township suitable for NRIs and long-term investors?",
        a: "Yes — branded integrated townships with golf-course frontage, clear land titles, and marquee joint-venture governance historically attract strong end-user demand, NRI second-home interest, and superior long-term resale liquidity compared to unorganized plots.",
      },
      {
        q: "How can I download the brochure, master layout, or schedule a Nagpur site visit?",
        a: "Explore the interactive golf-course Master Layout and CAD villa/plot floor plans on this page, read our complete Nagpur Township Guide (/guides/krisala-hiranandani-nagpur-township-guide/), or contact +91 77440 09295 / info@krisalatownships.com to request the official brochure and book a private site visit at Ladgaon / Bid Borgaon Dam.",
      },
    ];
  }

  return [
    {
      q: `Where is ${p.name} located in ${p.corridor === "Nagpur" ? "Nagpur" : "Pune"}?`,
      a: `${p.name} is located at ${p.location} within the strategic ${p.corridor} corridor, offering direct access to ${p.connectivity.map((c) => `${c.place} (${c.time})`).join(", ")}.`,
    },
    {
      q: `What configurations, floor plans and carpet areas are offered at ${p.name}?`,
      a: `${p.name} features ${p.configs} with an indicative carpet / plot range of ${bp.carpet}. Indicative schematic floor plans and master layout zoning are available above; always verify sanctioned unit dimensions on the official brochure before booking.`,
    },
    {
      q: `What is the price, cost sheet, and booking status of ${p.name}?`,
      a: `${availabilityNote} Upfront statutory costs (stamp duty, registration, GST where applicable) and monthly loan outflow can be estimated on our Pune EMI & Stamp Duty Calculator (/emi-calculator/).`,
    },
    {
      q: `What is the MahaRERA registration status of ${p.name}?`,
      a: `Regulatory reference for ${p.name}: ${bp.rera}. Homebuyers are advised to independently verify phase-wise registration details, sanctioned layouts, and completion timelines on the official MahaRERA portal.`,
    },
    {
      q: `Who is ${p.name} best suited for — families, IT professionals, NRIs, or investors?`,
      a: `Positioned in ${p.corridor} with access to major employment hubs, schools, healthcare, and transit routes, ${p.name} serves ${p.category === "Commercial" ? "entrepreneurs, retail brands, startups, and commercial investors" : p.category === "Plotted" ? "custom villa builders, second-home buyers, NRIs, and long-term land investors" : "first-time homebuyers, growing families, IT professionals, NRIs, and long-term investors"}.`,
    },
    {
      q: `How can I request the official brochure or schedule a site visit for ${p.name}?`,
      a: `You can print this project dossier directly, visit the official listing${p.officialUrl ? ` at ${p.officialUrl}` : ""}, or connect with Krisala Developers’ private advisory desk at +91 77440 09295 / info@krisalatownships.com to arrange an in-person site visit or virtual walkthrough.`,
    },
  ];
}

function buildIntentClusterHTML(p, bp) {
  const audience =
    p.category === "Commercial"
      ? "Retail Brands · Boutique Offices · Startups · Investors"
      : p.category === "Plotted"
      ? "Villa Builders · Second-Home Buyers · NRIs · Land Investors"
      : "Families · IT Professionals · First-Time Buyers · NRIs · Investors";

  return `
    <h3>Buyer Research &amp; Topic-Cluster Quick Answers</h3>
    <div class="pp-highlights-grid" style="margin-top:16px; margin-bottom:28px;">
      <div class="pp-hl-card">
        <span class="pp-hl-num">01</span>
        <span class="pp-hl-text"><strong>Price, Cost &amp; EMI:</strong> ${esc(p.status === "Sold Out" ? "Sold Out — check resale/nearby launches" : p.status === "Completed" ? "Delivered — resale & rental market" : "Official cost sheet on request")} · <a href="../../emi-calculator/" style="color:var(--gold-dark); text-decoration:underline;">Estimate EMI &amp; Stamp Duty</a></span>
      </div>
      <div class="pp-hl-card">
        <span class="pp-hl-num">02</span>
        <span class="pp-hl-text"><strong>Floor Plans &amp; Brochure:</strong> ${esc(p.configs)} (${esc(bp.carpet)}) · <a href="#plans" style="color:var(--gold-dark); text-decoration:underline;">Inspect Master Layout &amp; CAD Plans</a></span>
      </div>
      <div class="pp-hl-card">
        <span class="pp-hl-num">03</span>
        <span class="pp-hl-text"><strong>MahaRERA &amp; Compliance:</strong> ${esc(bp.rera)} · <a href="../../guides/maharera-verification-checklist-pune/" style="color:var(--gold-dark); text-decoration:underline;">6-Step Verification Guide</a></span>
      </div>
      <div class="pp-hl-card">
        <span class="pp-hl-num">04</span>
        <span class="pp-hl-text"><strong>Ideal Buyer Profiles:</strong> ${esc(audience)} · <a href="../../compare/" style="color:var(--gold-dark); text-decoration:underline;">Compare Side-by-Side</a></span>
      </div>
    </div>
  `;
}

function buildArticleHTML(p, bp) {
  const connText = p.connectivity.map((c) => `<li><strong>${esc(c.place)}:</strong> approx. ${esc(c.time)}</li>`).join("\n");
  return `
    <h2>${esc(p.name)} — Architectural Guide &amp; Micro-Market Analysis</h2>
    <p>${esc(p.description)}</p>
    <p>Within ${p.corridor === "Nagpur" ? "Central India’s" : "Pune’s"} evolving real estate landscape, <strong>${esc(p.corridor)}</strong> has emerged as one of the most resilient destinations for homebuyers and investors evaluating location connectivity, livability, and long-term capital value. Positioned at <strong>${esc(p.location)}</strong>, ${esc(p.name)} balances contemporary architectural poise with everyday convenience.</p>

    ${buildIntentClusterHTML(p, bp)}

    <h3>Spatial Philosophy, Configurations &amp; Floor Plan Intelligence</h3>
    <p>Engineered under the <em>${esc(p.series)}</em> lineage, ${esc(p.name)} offers <strong>${esc(p.configs)}</strong> across an indicative range of <strong>${esc(bp.carpet)}</strong>. Every residence and commercial plate is conceived around practical livability — minimizing wasted passageways while framing generous daylight, cross-ventilation, and horizon outlooks.</p>

    <h3>Location, Amenities &amp; Connectivity Advantage in ${esc(p.corridor)}</h3>
    <p>Connectivity to IT hubs, highways, schools, hospitals, and retail anchors both lifestyle comfort and rental demand. Residents and stakeholders at ${esc(p.name)} benefit from seamless access to key urban lifelines:</p>
    <ul>${connText}</ul>

    ${p.id === "krisala-hiranandani-nagpur-township" ? `
    <h3>New Nagpur Micro-Market Coverage: Wardha Road, MIHAN, IBFC &amp; Samruddhi Mahamarg</h3>
    <p>Homebuyers researching <strong>luxury plots in Nagpur</strong>, <strong>villa plots near Wardha Road &amp; MIHAN</strong>, <strong>NA plots near Samruddhi Mahamarg</strong>, or <strong>3 &amp; 4 BHK gated community villas in New Nagpur</strong> evaluate four decisive fundamentals: developer pedigree, master-planned scale, natural landscape frontage, and institutional connectivity. Positioned at <strong>Ladgaon / Bid Borgaon Dam</strong> within the <strong>New Nagpur International Business &amp; Financial Corridor (IBFC)</strong>, Krisala × Hiranandani Nagpur Township (<em>Eleva by Hiranandani</em>) delivers all four in a single ~97–105+ acre destination.</p>
    <ul>
      <li><strong>Golf &amp; Lakeside Living:</strong> Central India’s first ~16–20 acre championship golf-course township with Bid Borgaon Dam waterfront views.</li>
      <li><strong>Employment &amp; Institutional Axis:</strong> Minutes from <strong>MIHAN SEZ</strong> (IT, aerospace &amp; logistics), <strong>AIIMS Nagpur</strong>, <strong>IIM Nagpur</strong>, <strong>MNLU</strong>, and <strong>VCA Stadium Jamtha</strong>.</li>
      <li><strong>Expressway &amp; Transit Access:</strong> ~10–12 km from <strong>Samruddhi Mahamarg</strong> (Nagpur–Mumbai Expressway), smooth access to <strong>NH-44 (Wardha Road)</strong>, <strong>Nagpur Metro</strong> belt, and <strong>Dr. Babasaheb Ambedkar International Airport</strong>.</li>
      <li><strong>Dedicated Nagpur Research:</strong> Read the full <a href="../../guides/krisala-hiranandani-nagpur-township-guide/" style="color:var(--gold-dark); text-decoration:underline;">2027 Nagpur Township Buyer Guide</a> or explore the <a href="../../locations/nagpur/" style="color:var(--gold-dark); text-decoration:underline;">Nagpur (Wardha Rd–MIHAN) Corridor Hub</a>.</li>
    </ul>
    ` : ""}

    <h3>Reviews, Resale, Investment &amp; Developer Legacy</h3>
    <p>With over <strong>15+ years</strong> of execution excellence, <strong>21+ delivered projects</strong> (3.15M+ sq. ft.), <strong>25M+ sq. ft. under development</strong>, and more than <strong>10,000+ happy homeowners</strong>, Krisala Developers brings institutional transparency and enduring trust to every micro-market it enters. ${esc(p.name)} stands as a distinct, independently indexed chapter in this legacy, backed by disciplined engineering and thoughtful community curation.</p>
  `;
}

function buildEntityJson(p, bp, faqs) {
  const canonical = `${SITE_URL}/projects/${p.id}/`;
  const cityLabel = p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune`;
  const ogImg = p.image.startsWith("http") ? p.image : `${SITE_URL}/${p.image}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": p.category === "Commercial" ? "Place" : "ApartmentComplex",
        "@id": `${canonical}#project`,
        name: p.name,
        ...(p.id === "krisala-hiranandani-nagpur-township"
          ? {
              alternateName: [
                "Eleva by Hiranandani Nagpur",
                "Krisala Hiranandani Township Nagpur",
                "New Nagpur Golf Township",
                "Krisala Nagpur Township",
              ],
              areaServed: [
                "Nagpur",
                "Wardha Road",
                "MIHAN",
                "New Nagpur IBFC",
                "Ladgaon",
                "Bid Borgaon Dam",
                "Samruddhi Mahamarg Corridor",
              ],
              keywords:
                "Krisala Hiranandani Nagpur Township, Eleva by Hiranandani, golf township Nagpur, luxury villa plots Wardha Road, NA plots near MIHAN, 3 BHK villas Nagpur, 4 BHK villas Nagpur, Bid Borgaon Dam, Ladgaon, New Nagpur IBFC, Samruddhi Mahamarg plots",
            }
          : {}),
        description: `${p.tagline} ${p.description}`,
        url: canonical,
        mainEntityOfPage: { "@id": `${canonical}#webpage` },
        identifier: [
          { "@type": "PropertyValue", name: "Project ID", value: p.id },
          { "@type": "PropertyValue", name: "MahaRERA / Regulatory", value: bp.rera },
        ],
        subjectOf: {
          "@type": "DataFeed",
          name: `${p.name} Entity Feed`,
          url: `${canonical}feed.xml`,
          encodingFormat: "application/rss+xml",
        },
        sameAs: [canonical],
        image: bp.gallery.map((g) => (g.src.startsWith("http") ? g.src : `${SITE_URL}/${g.src}`)),
        address: {
          "@type": "PostalAddress",
          streetAddress: p.location,
          addressLocality: p.corridor === "Nagpur" ? "Nagpur" : p.corridor,
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        amenityFeature: bp.amenities.flatMap((ag) =>
          ag.items.map((item) => ({ "@type": "LocationFeatureSpecification", name: item, value: true }))
        ),
        additionalProperty: [
          { "@type": "PropertyValue", name: "Category", value: p.category },
          { "@type": "PropertyValue", name: "Status", value: p.status },
          { "@type": "PropertyValue", name: "Configurations", value: p.configs },
          { "@type": "PropertyValue", name: "Carpet / Plot Area", value: bp.carpet },
          { "@type": "PropertyValue", name: "Registration", value: bp.rera },
        ],
        brand: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Krisala Developers",
          url: "https://krisalatownships.com/",
          telephone: "+91-77440-09295",
          email: "info@krisalatownships.com",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${p.name} (${cityLabel})`,
        description: p.tagline,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${canonical}#project` },
        about: { "@id": `${canonical}#project` },
        primaryImageOfPage: { "@type": "ImageObject", url: ogImg },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "RealEstateListing",
        "@id": `${canonical}#listing`,
        name: `${p.name} — ${p.status} Project in ${cityLabel}`,
        description: `${p.configs} | ${bp.carpet} | ${bp.rera}`,
        url: canonical,
        datePosted: TODAY,
        about: { "@id": `${canonical}#project` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects/` },
          { "@type": "ListItem", position: 3, name: p.name, item: canonical },
        ],
      },
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: `${p.name} (${cityLabel}) — Floor Plans, Master Layout & Guide`,
        description: p.tagline,
        image: ogImg,
        datePublished: TODAY,
        dateModified: TODAY,
        author: { "@type": "Organization", name: "Krisala Developers" },
        publisher: {
          "@type": "Organization",
          name: "Krisala Developers",
          logo: { "@type": "ImageObject", url: "https://krisala.com/krisala-white-logo.webp" },
        },
        about: { "@id": `${canonical}#project` },
        mainEntityOfPage: { "@id": `${canonical}#webpage` },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        about: { "@id": `${canonical}#project` },
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

function buildProjectFeed(p, bp) {
  const canonical = `${SITE_URL}/projects/${p.id}/`;
  const cityLabel = p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune`;
  const feedUrl = `${canonical}feed.xml`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(p.name)} (${esc(cityLabel)}) — Official Project Feed</title>
    <link>${canonical}</link>
    <description>${esc(`${p.name} (${cityLabel}) — ${p.tagline} ${p.configs} | ${bp.carpet} | ${bp.rera}.`)}</description>
    <language>en-IN</language>
    <lastBuildDate>${PUB_UTC}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>
    <item>
      <title>${esc(`${p.name} Overview & Architectural Guide — ${p.status}`)}</title>
      <link>${canonical}#article</link>
      <guid isPermaLink="true">${canonical}#article</guid>
      <pubDate>${PUB_UTC}</pubDate>
      <category>${esc(p.category)}</category>
      <description>${esc(p.description)}</description>
    </item>
    <item>
      <title>${esc(`${p.name} Floor Plans, Carpet Area & Master Layout`)}</title>
      <link>${canonical}#plans</link>
      <guid isPermaLink="true">${canonical}#plans</guid>
      <pubDate>${PUB_UTC}</pubDate>
      <category>Floor Plans</category>
      <description>${esc(`Configurations: ${p.configs}. Carpet / Plot range: ${bp.carpet}. Precincts: ${bp.zones.map((z) => z.name).join(", ")}.`)}</description>
    </item>
    <item>
      <title>${esc(`${p.name} Technical Specs & MahaRERA Artifacts`)}</title>
      <link>${canonical}#artifacts</link>
      <guid isPermaLink="true">${canonical}#artifacts</guid>
      <pubDate>${PUB_UTC}</pubDate>
      <category>Specifications</category>
      <description>${esc(`Status: ${p.status}. Registration: ${bp.rera}. Location: ${p.location}.`)}</description>
    </item>
  </channel>
</rss>`;
}

function buildProjectPage(p) {
  const bp = getProjectBlueprintData(p);
  const faqs = buildFaqs(p, bp);
  const jsonLd = buildEntityJson(p, bp, faqs);
  const canonical = `${SITE_URL}/projects/${p.id}/`;
  const cityLabel = p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune`;
  const heroSrc = resolveImg(p.image, "../../");
  const heroFallback = resolveImg(p.fallback || "assets/hero-township.jpg", "../../");
  const ogImg = p.image.startsWith("http") ? p.image : `${SITE_URL}/${p.image}`;

  const related = PROJECTS.filter(
    (other) => other.id !== p.id && (other.corridor === p.corridor || other.category === p.category)
  ).slice(0, 3);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(p.name)} — ${esc(cityLabel)} | Floor Plans &amp; Master Layout</title>
  <meta name="description" content="${esc(`${p.name} at ${p.location}. ${p.configs} (${bp.carpet}). ${p.tagline} Explore master layout, interactive CAD floor plans, gallery, artifacts, MahaRERA & FAQs.`)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="${esc(cityLabel)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="application/rss+xml" title="${esc(p.name)} Feed" href="feed.xml">
  <link rel="alternate" type="application/ld+json" title="${esc(p.name)} Entity Graph" href="entity.json">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Krisala Developers Portfolio">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="${esc(p.name)} — ${esc(cityLabel)}">
  <meta property="og:description" content="${esc(p.tagline)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.name)} — Krisala Developers">
  <meta name="twitter:description" content="${esc(p.tagline)}">
  <meta name="twitter:image" content="${ogImg}">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/styles.css">
  <link rel="stylesheet" href="../../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../../index.html" class="brand-logo" aria-label="Krisala Developers Home">
        <img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;">
      </a>
      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          <li><a href="../../index.html">Home</a></li>
          <li><a href="../index.html">All 26 Projects</a></li>
          <li><a href="feed.xml">Project Feed</a></li>
          <li><a href="entity.json">Entity JSON</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="tel:+917744009295" class="btn btn-outline btn-sm">+91 77440 09295</a>
      </div>
    </div>
  </header>

  <main>
    <!-- Cinematic Full-Bleed Showcase Hero -->
    <section class="pp-hero">
      <div class="pp-hero-bg">
        <img src="${heroSrc}" onerror="this.onerror=null;this.src='${heroFallback}'" alt="${esc(p.name)} — ${esc(p.location)}" fetchpriority="high" decoding="async">
      </div>
      <div class="container">
        <div class="pp-hero-grid">
          <div>
            <nav class="breadcrumbs" aria-label="Breadcrumb">
              <a href="../../index.html">Home</a><span class="sep">/</span>
              <a href="../index.html">Projects</a><span class="sep">/</span>
              <span>${esc(p.name)}</span>
            </nav>
            <span class="status-badge ${statusClass(p.status)}" style="margin-bottom:18px;">${esc(p.status)} • ${esc(p.series)}</span>
            <h1 class="pp-title">${esc(p.name)}</h1>
            <p class="pp-tagline">${esc(p.tagline)}</p>
            <div class="pp-actions">
              <a href="#plans" class="btn btn-solid">Explore Floor Plans &amp; Layout</a>
              <a href="https://wa.me/917744009295?text=${encodeURIComponent(`Hello, I am enquiring about ${p.name} (${cityLabel}).\nConfigurations: ${p.configs}\nMahaRERA / Reg: ${bp.rera}\nSource: ${canonical}\nPlease share indicative brochure, floor plans, pricing & site visit details.`)}" target="_blank" rel="noopener noreferrer" data-wa-enquiry data-wa-project="${esc(p.name)}" data-wa-location="${esc(cityLabel)}" data-wa-config="${esc(p.configs)}" class="btn btn-outline" style="border-color:#25d366; color:#25d366;">WhatsApp Enquiry</a>
              <button type="button" class="btn btn-outline" onclick="window.print()">Print Dossier</button>
            </div>
          </div>

          <aside class="pp-snapshot-card" aria-label="Project Entity Snapshot">
            <div class="pp-snap-head">Executive Entity Snapshot • #${esc(p.index)}</div>
            <div class="pp-snap-row"><span>Location</span><span>${esc(cityLabel)}</span></div>
            <div class="pp-snap-row"><span>Typology</span><span>${esc(p.category)}</span></div>
            <div class="pp-snap-row"><span>Configurations</span><span>${esc(p.configs)}</span></div>
            <div class="pp-snap-row"><span>Carpet / Plot</span><span>${esc(bp.carpet)}</span></div>
            <div class="pp-snap-row"><span>Registration</span><span style="font-size:0.74rem;">${esc(bp.rera)}</span></div>
            <div class="pp-entity-badges">
              <a href="feed.xml" class="pp-entity-pill">RSS Feed</a>
              <a href="entity.json" class="pp-entity-pill">JSON-LD Entity</a>
              <button type="button" class="pp-entity-pill" style="cursor:pointer;" onclick="window.print()">Print PDF</button>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Sticky Section Sub-Navigation -->
    <nav class="pp-subnav" aria-label="Project Sections">
      <div class="container pp-subnav-inner">
        <a href="#article">Editorial Guide</a>
        <a href="#artifacts">Specifications</a>
        <a href="#gallery">Gallery (${bp.gallery.length})</a>
        <a href="#plans">Master Layout &amp; Floor Plans</a>
        <a href="#amenities">Amenities</a>
        <a href="#faqs">FAQs (${faqs.length})</a>
        <a href="#related">Related Projects</a>
      </div>
    </nav>

    <!-- Editorial Guide & Highlights Cards -->
    <section class="section section-light" id="article">
      <div class="container">
        <div class="pp-article-layout">
          <article class="pp-prose">
            <p class="eyebrow">In-Depth Project Editorial &amp; Buyer Guide</p>
            ${buildArticleHTML(p, bp)}

            <h3>Signature Project Highlights</h3>
            <div class="pp-highlights-grid">
              ${p.highlights.map((h, i) => `
                <div class="pp-hl-card">
                  <span class="pp-hl-num">0${i + 1}</span>
                  <span class="pp-hl-text">${esc(h)}</span>
                </div>`).join("")}
            </div>
          </article>

          <aside class="pp-sidebar">
            <div class="pp-side-card">
              <h3>Connectivity Matrix</h3>
              ${p.connectivity.map((c) => `<div class="pp-conn-row"><span>${esc(c.place)}</span><span>${esc(c.time)}</span></div>`).join("")}
            </div>
            <div class="pp-side-card">
              <h3>Direct Advisory Desk</h3>
              <p style="font-size:0.88rem; color:#4a4d54; margin-bottom:16px;">Connect with Krisala Developers for current availability, verified pricing, and private site tours.</p>
              <a href="tel:+917744009295" class="btn btn-dark" style="width:100%; margin-bottom:10px;">Call +91 77440 09295</a>
              <a href="mailto:info@krisalatownships.com?subject=${encodeURIComponent(`Inquiry: ${p.name}`)}" class="btn btn-outline" style="width:100%; border-color:var(--gold-dark); color:var(--gold-dark);">Email Advisory</a>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Technical Specification Sheet -->
    <section class="section section-dark" id="artifacts">
      <div class="container">
        <p class="eyebrow">Structured Project Artifacts</p>
        <h2 class="section-title">Technical <em>Specification Sheet</em></h2>
        <table class="artifact-table">
          <tbody>
            <tr><th>Project Name</th><td>${esc(p.name)}</td></tr>
            <tr><th>Collection / Series</th><td>${esc(p.series)}</td></tr>
            <tr><th>Asset Category</th><td>${esc(p.category)}</td></tr>
            <tr><th>Project Status</th><td>${esc(p.status)} (${esc(p.year)})</td></tr>
            <tr><th>Micro-Market Corridor</th><td>${esc(p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune, Maharashtra`)}</td></tr>
            <tr><th>Full Address</th><td>${esc(p.location)}</td></tr>
            <tr><th>Configurations</th><td>${esc(p.configs)}</td></tr>
            <tr><th>Indicative Carpet / Plot Range</th><td>${esc(bp.carpet)}</td></tr>
            <tr><th>Scale / USP</th><td>${esc(p.scale)}</td></tr>
            <tr><th>MahaRERA / Regulatory</th><td>${esc(bp.rera)}</td></tr>
            <tr><th>Standalone Google Feed</th><td><a href="feed.xml" style="color:var(--gold-light); text-decoration:underline;">${esc(canonical)}feed.xml</a></td></tr>
            <tr><th>Standalone JSON-LD Entity</th><td><a href="entity.json" style="color:var(--gold-light); text-decoration:underline;">${esc(canonical)}entity.json</a></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Architectural Gallery with Lightbox -->
    <section class="section section-dark-alt" id="gallery">
      <div class="container">
        <p class="eyebrow">Architectural Showcase</p>
        <h2 class="section-title">Project <em>Gallery</em></h2>
        <p class="section-lead">Click any architectural photograph below to inspect it in fullscreen high-resolution view.</p>
        <div class="pp-gallery-grid">
          ${bp.gallery.map((g, idx) => `
            <figure class="pp-gallery-fig" data-lb-src="${resolveImg(g.src, "../../")}" data-lb-cap="${esc(g.caption)}" tabindex="0" role="button" aria-label="Zoom image ${idx + 1}: ${esc(g.caption)}">
              <img src="${resolveImg(g.src, "../../")}" onerror="this.onerror=null;this.src='${resolveImg(g.fallback || "assets/hero-township.jpg", "../../")}'" alt="${esc(g.caption)}" loading="lazy" decoding="async">
              <figcaption><span>${esc(g.caption)}</span><span>Zoom &#x2922;</span></figcaption>
            </figure>`).join("")}
        </div>
      </div>
    </section>

    <!-- Interactive Master Layout & Tabbed Floor Plan Stage -->
    <section class="section section-dark" id="plans">
      <div class="container">
        <p class="eyebrow">Interactive CAD Blueprints &amp; Zoning</p>
        <h2 class="section-title">Master Layout &amp; <em>Floor Plans</em></h2>
        <p class="section-lead">Click any zone inside the master layout below to inspect its site allocation, or switch between unit blueprints.</p>

        <div style="margin-top:28px;">
          <svg viewBox="0 0 740 390" class="blueprint-svg" id="ppMasterSvg" role="img" aria-label="Interactive master layout blueprint for ${esc(p.name)}">
            <rect width="740" height="390" fill="#0B0E14"/>
            <rect x="65" y="65" width="620" height="305" fill="none" stroke="rgba(196,149,45,0.35)" stroke-width="1.2" stroke-dasharray="6 4"/>
            <text x="80" y="46" fill="#C4952D" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.6">${esc(p.name.toUpperCase())} — INTERACTIVE MASTER LAYOUT (CLICK ANY ZONE)</text>
            ${bp.zones.map((z, idx) => `
              <g class="pp-zone" data-zname="${esc(z.name)}" data-zpct="${esc(z.pct)}" data-zdesc="${esc(z.desc)}" style="cursor:pointer;">
                <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="${z.color}" fill-opacity="${idx === 0 ? 0.3 : 0.12}" stroke="${z.color}" stroke-width="${idx === 0 ? 2.4 : 1.3}"/>
                <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 - 4}" text-anchor="middle" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">${esc(z.name)}</text>
                <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 13}" text-anchor="middle" fill="#E6C97A" font-family="JetBrains Mono, monospace" font-size="10">${esc(z.pct)} SHARE</text>
              </g>`).join("")}
          </svg>
          <div class="zone-detail-bar" id="ppZoneBar">
            <div>
              <div class="ds-k">${esc(bp.zones[0].pct)} Site Allocation</div>
              <div style="font-family:var(--font-display); font-size:1.65rem; color:var(--ink-light);">${esc(bp.zones[0].name)}</div>
              <p style="font-size:0.9rem; color:var(--ink-light-muted);">${esc(bp.zones[0].desc)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Print Layout</button>
          </div>
        </div>

        <div class="pp-plan-stage-wrap">
          <div class="pp-plan-tabs" role="tablist" aria-label="Floor Plan Configurations">
            ${bp.plans.map((pl, idx) => `
              <button type="button" class="pp-plan-tab ${idx === 0 ? "active" : ""}" data-pptab="${pl.id}" role="tab">
                ${esc(pl.label)} • ${esc(pl.area)}
              </button>`).join("")}
          </div>
          ${bp.plans.map((pl, idx) => `
            <div class="pp-plan-panel ${idx === 0 ? "active" : ""}" data-pppanel="${pl.id}">
              ${renderFloorPlanSVG(pl, p.name)}
              <div class="zone-detail-bar">
                <div>
                  <div class="ds-k">${esc(pl.facing)} • ${esc(pl.dim)}</div>
                  <div style="font-family:var(--font-display); font-size:1.55rem;">${esc(pl.label)} — ${esc(pl.area)}</div>
                </div>
                <button type="button" class="btn btn-solid btn-sm" onclick="window.print()">Print Blueprint</button>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <!-- Amenities -->
    <section class="section section-dark-alt" id="amenities">
      <div class="container">
        <p class="eyebrow">Lifestyle Architecture</p>
        <h2 class="section-title">Curated <em>Amenities</em></h2>
        <div class="amenity-groups" style="margin-top:32px;">
          ${bp.amenities.map((ag) => `
            <div class="amenity-col">
              <h4>${esc(ag.group)}</h4>
              <ul>${ag.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="section section-light-alt" id="faqs">
      <div class="container">
        <p class="eyebrow">Frequently Asked Questions</p>
        <h2 class="section-title">${esc(p.name)} <em>FAQs</em></h2>
        <div class="faq-list">
          ${faqs.map((f, idx) => `
            <details class="faq-item" ${idx === 0 ? "open" : ""}>
              <summary>${esc(f.q)}</summary>
              <div class="faq-answer">${esc(f.a)}</div>
            </details>`).join("")}
        </div>
      </div>
    </section>

    <!-- Related Projects -->
    <section class="section section-dark" id="related">
      <div class="container">
        <p class="eyebrow">Explore Neighboring Landmarks</p>
        <h2 class="section-title">Related <em>Krisala Projects</em></h2>
        <div class="related-grid">
          ${related.map((r) => `
            <a class="related-card" href="../${r.id}/index.html">
              <img src="${resolveImg(r.image, "../../")}" onerror="this.onerror=null;this.src='${resolveImg(r.fallback || "assets/aventis-luxovert.jpg", "../../")}'" alt="${esc(r.name)}" loading="lazy" decoding="async">
              <div class="related-card-body">
                <div style="font-family:var(--font-mono); font-size:0.64rem; color:var(--gold); text-transform:uppercase; letter-spacing:0.16em;">${esc(r.category)} • ${esc(r.corridor)}</div>
                <div style="font-family:var(--font-display); font-size:1.55rem; color:var(--ink-light); margin-top:4px;">${esc(r.name)}</div>
                <div style="font-size:0.82rem; color:var(--ink-light-muted); margin-top:4px;">${esc(r.status)} &rarr;</div>
              </div>
            </a>`).join("")}
        </div>
      </div>
    </section>
  </main>

  <dialog class="lb-dialog" id="lbDialog" aria-label="Image Lightbox">
    <img id="lbImg" class="lb-img" src="" alt="">
    <div class="lb-bar">
      <span id="lbCap"></span>
      <button type="button" class="btn btn-outline btn-sm" id="lbClose">Close &times;</button>
    </div>
  </dialog>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-bottom" style="border-top:none; padding-top:0;">
        <span>&copy; 2027 Krisala Developers Pvt. Ltd. — Standalone Entity: ${esc(p.name)}</span>
        <span>
          <a href="../../index.html">Home</a> &bull;
          <a href="../index.html">All 26 Projects</a> &bull;
          <a href="feed.xml">Project RSS</a> &bull;
          <a href="entity.json">Entity JSON</a> &bull;
          <a href="../../sitemap.xml">Sitemap</a>
        </span>
      </div>
    </div>
  </footer>

  <script>
    // Interactive Master Layout Zones
    document.querySelectorAll('.pp-zone').forEach((z) => {
      z.addEventListener('click', () => {
        document.querySelectorAll('.pp-zone rect').forEach((r) => {
          r.setAttribute('fill-opacity', '0.12');
          r.setAttribute('stroke-width', '1.3');
        });
        const rect = z.querySelector('rect');
        rect.setAttribute('fill-opacity', '0.3');
        rect.setAttribute('stroke-width', '2.4');
        document.getElementById('ppZoneBar').innerHTML =
          '<div><div class="ds-k">' + z.dataset.zpct + ' Site Allocation</div>' +
          '<div style="font-family:var(--font-display); font-size:1.65rem; color:var(--ink-light);">' + z.dataset.zname + '</div>' +
          '<p style="font-size:0.9rem; color:var(--ink-light-muted);">' + z.dataset.zdesc + '</p></div>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Print Layout</button>';
      });
    });

    // Interactive Floor Plan Tabs
    document.querySelectorAll('.pp-plan-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.pptab;
        document.querySelectorAll('.pp-plan-tab').forEach((t) => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.pp-plan-panel').forEach((p) => p.classList.toggle('active', p.dataset.pppanel === id));
      });
    });

    // Fullscreen Gallery Lightbox
    const lb = document.getElementById('lbDialog');
    const lbImg = document.getElementById('lbImg');
    const lbCap = document.getElementById('lbCap');
    document.querySelectorAll('.pp-gallery-fig').forEach((fig) => {
      const open = () => {
        lbImg.src = fig.dataset.lbSrc;
        lbImg.alt = fig.dataset.lbCap;
        lbCap.textContent = fig.dataset.lbCap;
        lb.showModal();
      };
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    document.getElementById('lbClose').addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  </script>
  <footer style="background:#11100e; color:#cfc6b8; padding:22px 16px; text-align:center; font-size:0.82rem; line-height:1.6; border-top:1px solid rgba(196,149,45,0.22);">
    <p style="max-width:1040px; margin:0 auto;"><strong>Disclaimer:</strong> krisalatownships.com is an independent informational real estate showcase portal and is <em>not</em> the official website of Krisala Developers or Hiranandani Communities. All images, master layouts, floor plans, pricing, and availability are indicative artistic impressions subject to change. Verify all phase-wise MahaRERA details at <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noopener noreferrer" style="color:#d4a74a;">maharera.mahaonline.gov.in</a>. <a href="/disclaimer/" style="color:#d4a74a; text-decoration:underline;">Disclaimer</a> &bull; <a href="/privacy-policy/" style="color:#d4a74a; text-decoration:underline;">Privacy</a> &bull; <a href="/terms/" style="color:#d4a74a; text-decoration:underline;">Terms</a> &bull; <a href="/contact/" style="color:#d4a74a; text-decoration:underline;">Contact</a></p>
  </footer>
  <script src="/js/concierge.js" defer></script>
  <script src="/js/whatsapp.js" defer></script>
</body>
</html>`;
}

function buildDirectoryPage() {
  const categories = ["Township", "Plotted", "Residential", "Commercial"];
  const groups = categories
    .map((cat) => {
      const items = PROJECTS.filter((p) => p.category === cat);
      return `
        <section id="cat-${cat.toLowerCase()}" style="margin-top:56px;">
          <h2 style="font-family:var(--font-display); font-size:2.4rem; color:var(--ink-dark); border-bottom:1px solid var(--gold-dark); padding-bottom:12px; margin-bottom:28px;">${cat} <span style="color:var(--gold-dark); font-size:1.6rem;">(${items.length})</span></h2>
          <div class="projects-grid">
            ${items.map((p) => `
              <a class="project-card" href="${p.id}/index.html">
                <div class="pc-media">
                  <img src="${resolveImg(p.image, "../")}" onerror="this.onerror=null;this.src='${resolveImg(p.fallback || "assets/aventis-luxovert.jpg", "../")}'" alt="${esc(p.name)}" loading="lazy" decoding="async">
                  <span class="status-badge ${statusClass(p.status)}">${esc(p.status)}</span>
                  <span class="pc-index">${esc(p.index)}</span>
                </div>
                <div class="pc-body">
                  <div class="pc-meta"><span>${esc(p.corridor)}</span><span>RSS + JSON-LD</span></div>
                  <h3 class="pc-title">${esc(p.name)}</h3>
                  <div class="pc-location">${esc(p.location)}</div>
                  <p class="pc-tagline">${esc(p.tagline)}</p>
                  <div class="pc-footer"><span class="pc-config">${esc(p.configs)}</span><span class="pc-arrow">Explore &rarr;</span></div>
                </div>
              </a>`).join("")}
          </div>
        </section>`;
    })
    .join("");

  const dirJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects/#collection`,
        name: "All 26 Krisala Developers Projects — Showcase Directory",
        url: `${SITE_URL}/projects/`,
        description: "Complete showcase directory of all 25 individual Krisala Developers project entities across Pune, PCMC & Nagpur.",
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `${SITE_URL}/projects/${p.id}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects/` },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>All 26 Krisala Developers Projects — Showcase Directory &amp; Google Feed Hub</title>
  <meta name="description" content="Complete showcase directory of all 25 individual Krisala Developers project entities across Pune, PCMC & Nagpur — each with its own HTML5 page, RSS feed, and JSON-LD schema.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="Pune, Maharashtra">
  <link rel="canonical" href="${SITE_URL}/projects/">
  <link rel="alternate" type="application/feed+json" title="Krisala Projects JSON Feed" href="../projects-feed.json">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Krisala Developers Portfolio">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${SITE_URL}/projects/">
  <meta property="og:title" content="All 26 Krisala Developers Projects — Pune &amp; PCMC">
  <meta property="og:description" content="Complete showcase directory of all 26 Krisala Developers project entities across Pune, PCMC &amp; Nagpur.">
  <meta property="og:image" content="https://krisalatownships.com/assets/hero-township.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="All 26 Krisala Developers Projects — Pune &amp; PCMC">
  <meta name="twitter:image" content="https://krisalatownships.com/assets/hero-township.jpg">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(dirJsonLd)}</script>
</head>
<body style="background:var(--travertine);">
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../index.html" class="brand-logo">
        <img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;">
      </a>
      <nav><ul class="nav-links"><li><a href="../index.html">Home</a></li><li><a href="../sitemap.xml">Sitemap</a></li><li><a href="../feed.xml">Master RSS</a></li><li><a href="../projects-feed.json">JSON Feed</a></li></ul></nav>
    </div>
  </header>
  <section class="dir-hero">
    <div class="container">
      <p class="eyebrow">25 Standalone Entities • 25 Individual Feeds • 25 JSON-LD Graphs</p>
      <h1 class="section-title">Complete Krisala <em>Showcase Directory</em></h1>
      <p class="section-lead">Every single project is published as an independent Google-indexable entity with its own canonical page, RSS feed (<code>feed.xml</code>), JSON-LD graph (<code>entity.json</code>), editorial guide, gallery, CAD master layout, floor plans, and FAQs.</p>
      <div class="dir-pills">
        ${categories.map((c) => `<a href="#cat-${c.toLowerCase()}" class="dir-pill">${c} (${PROJECTS.filter((p) => p.category === c).length})</a>`).join("")}
      </div>
    </div>
  </section>
  <main class="section section-light" style="padding-top:24px;">
    <div class="container">${groups}</div>
  </main>
  <footer style="background:#11100e; color:#cfc6b8; padding:22px 16px; text-align:center; font-size:0.82rem; line-height:1.6; border-top:1px solid rgba(196,149,45,0.22);">
    <p style="max-width:1040px; margin:0 auto;"><strong>Disclaimer:</strong> krisalatownships.com is an independent informational real estate showcase portal and is <em>not</em> the official website of Krisala Developers or Hiranandani Communities. All images, master layouts, floor plans, pricing, and availability are indicative artistic impressions subject to change. Verify all phase-wise MahaRERA details at <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noopener noreferrer" style="color:#d4a74a;">maharera.mahaonline.gov.in</a>. <a href="/disclaimer/" style="color:#d4a74a; text-decoration:underline;">Disclaimer</a> &bull; <a href="/privacy-policy/" style="color:#d4a74a; text-decoration:underline;">Privacy</a> &bull; <a href="/terms/" style="color:#d4a74a; text-decoration:underline;">Terms</a> &bull; <a href="/contact/" style="color:#d4a74a; text-decoration:underline;">Contact</a></p>
  </footer>
  <script src="/js/concierge.js" defer></script>
  <script src="/js/whatsapp.js" defer></script>
</body>
</html>`;
}

function buildJsonFeed() {
  return JSON.stringify(
    {
      version: "https://jsonfeed.org/version/1.1",
      title: "Krisala Developers — Complete Project Entities Feed",
      home_page_url: `${SITE_URL}/`,
      feed_url: `${SITE_URL}/projects-feed.json`,
      description: "25 independent Google-indexable project entities by Krisala Developers across Pune, PCMC & Nagpur.",
      items: PROJECTS.map((p) => ({
        id: `${SITE_URL}/projects/${p.id}/`,
        url: `${SITE_URL}/projects/${p.id}/`,
        title: `${p.name} — ${p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune`} (${p.status})`,
        summary: p.tagline,
        content_text: p.description,
        image: p.image.startsWith("http") ? p.image : `${SITE_URL}/${p.image}`,
        date_published: "2027-01-01T13:30:00Z",
        tags: [p.category, p.status, p.corridor],
        _krisala_entity: {
          rss_feed: `${SITE_URL}/projects/${p.id}/feed.xml`,
          json_ld: `${SITE_URL}/projects/${p.id}/entity.json`,
          official_url: p.officialUrl || null,
        },
      })),
    },
    null,
    2
  );
}

function buildSitemap() {
  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "weekly" },
    { loc: `${SITE_URL}/projects/`, priority: "0.95", changefreq: "weekly" },
    ...PROJECTS.flatMap((p) => [
      {
        loc: `${SITE_URL}/projects/${p.id}/`,
        priority: p.status === "New Launch" || p.status === "Ongoing" ? "0.9" : "0.8",
        changefreq: "weekly",
        img: p.image.startsWith("http") ? p.image : `${SITE_URL}/${p.image}`,
        title: p.name,
      },
      {
        loc: `${SITE_URL}/projects/${p.id}/feed.xml`,
        priority: "0.5",
        changefreq: "weekly",
      },
    ]),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${
      u.img
        ? `
    <image:image>
      <image:loc>${esc(u.img)}</image:loc>
      <image:title>${esc(u.title)} — Krisala Developers</image:title>
    </image:image>`
        : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>`;
}

function buildRssFeed() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Krisala Developers — Complete Project Portfolio &amp; Editorial Feed</title>
    <link>${SITE_URL}/</link>
    <description>Master feed indexing all 25 separate Krisala Developers project entities across Pune, PCMC &amp; Nagpur.</description>
    <language>en-IN</language>
    <lastBuildDate>${PUB_UTC}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${PROJECTS.map(
  (p) => `    <item>
      <title>${esc(`${p.name} (${p.corridor === "Nagpur" ? "Nagpur, Maharashtra" : `${p.corridor}, Pune`}) — ${p.status}`)}</title>
      <link>${SITE_URL}/projects/${p.id}/</link>
      <guid isPermaLink="true">${SITE_URL}/projects/${p.id}/</guid>
      <category>${esc(p.category)}</category>
      <pubDate>${PUB_UTC}</pubDate>
      <description>${esc(`${p.tagline} Configurations: ${p.configs}. Location: ${p.location}. Dedicated feed: ${SITE_URL}/projects/${p.id}/feed.xml`)}</description>
    </item>`
).join("\n")}
  </channel>
</rss>`;
}

// Execute full generation
fs.mkdirSync(path.join(ROOT, "projects"), { recursive: true });
for (const p of PROJECTS) {
  const bp = getProjectBlueprintData(p);
  const faqs = buildFaqs(p, bp);
  const dir = path.join(ROOT, "projects", p.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildProjectPage(p), "utf8");
  fs.writeFileSync(path.join(dir, "feed.xml"), buildProjectFeed(p, bp), "utf8");
  fs.writeFileSync(path.join(dir, "entity.json"), JSON.stringify(buildEntityJson(p, bp, faqs), null, 2), "utf8");
}
fs.writeFileSync(path.join(ROOT, "projects", "index.html"), buildDirectoryPage(), "utf8");
fs.writeFileSync(path.join(ROOT, "projects-feed.json"), buildJsonFeed(), "utf8");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), buildSitemap(), "utf8");
fs.writeFileSync(path.join(ROOT, "feed.xml"), buildRssFeed(), "utf8");
fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  `# robots.txt — ${SITE_URL}/
# Explicitly welcomes Search & AI Citation crawlers while preserving Content-Signal preferences.

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: *
Content-Signal: ai-train=no, search=yes, ai-input=no
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/sitemap-index.xml

# AI Discovery Indexes:
# llms.txt: ${SITE_URL}/llms.txt
# llms-full.txt: ${SITE_URL}/llms-full.txt
# ai-facts.json: ${SITE_URL}/ai-facts.json
`,
  "utf8"
);

console.log(`Generated ${PROJECTS.length} standalone pages, ${PROJECTS.length} per-project feed.xml files, ${PROJECTS.length} entity.json files, /projects/ hub, projects-feed.json, sitemap.xml, feed.xml, and robots.txt.`);
