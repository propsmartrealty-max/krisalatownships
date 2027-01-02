/* ============================================================================
   KRISALA DEVELOPERS — CORRIDOR SEO LANDING PAGES GENERATOR
   Generates /locations/index.html + 9 dedicated Pune micro-market SEO pages
   targeting high-intent local real estate queries, with JSON-LD @graph
   (CollectionPage, BreadcrumbList, ItemList, FAQPage) & internal linking mesh.
   ============================================================================ */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PROJECTS, CORRIDOR_NODES } from "../js/data.js";
import { getProjectBlueprintData } from "../js/blueprints.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://krisalatownships.com").replace(/\/+$/, "");
const TODAY = "2027-01-01";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const resolveImg = (src = "", prefix = "../../") =>
  src.startsWith("http") ? src : `${prefix}${src}`;

function buildCorridorPage(node) {
  const slug = slugify(node.id);
  const items = PROJECTS.filter((p) => p.corridor === node.id);
  const canonical = `${SITE_URL}/locations/${slug}/`;
  const otherNodes = CORRIDOR_NODES.filter((n) => n.id !== node.id);
  const cover = items[0]?.image || "assets/hero-township.jpg";
  const ogImg = cover.startsWith("http") ? cover : `${SITE_URL}/${cover}`;
  const isNagpur = node.id === "Nagpur";
  const city = isNagpur ? "Maharashtra" : "Pune";
  const displayPlace = isNagpur ? "Nagpur (Wardha Rd–MIHAN)" : `${node.label}, Pune`;

  const faqs = isNagpur
    ? [
        {
          q: "Where is Krisala × Hiranandani Nagpur Township located?",
          a: "The township is located at Ladgaon / Bid Borgaon Dam in the New Nagpur / International Business & Financial Corridor (IBFC) near Wardha Road–MIHAN, Nagpur — approx. 10–12 km from the Samruddhi Mahamarg interchange.",
        },
        {
          q: "What property types are offered at the Krisala Hiranandani Nagpur Township?",
          a: "Central India’s first ~97–105+ acre golf & lakeside township offers custom NA residential villa plots (1,200–2,400+ sq. ft., indicative ₹75 Lakh+) and neoclassical 3 & 4 BHK independent villas and townhouses (2,200–3,500+ sq. ft., indicative ₹2.5 Cr+).",
        },
        {
          q: "How far is the Nagpur township from MIHAN SEZ, AIIMS, IIM & Nagpur Airport?",
          a: "MIHAN SEZ, AIIMS Nagpur, IIM Nagpur, and MNLU are approx. 15–20 minutes away, and Dr. Babasaheb Ambedkar International Airport is approx. 20–25 minutes away via Wardha Road (NH-44).",
        },
        {
          q: "What is the current launch status and MahaRERA guidance for Nagpur?",
          a: "The ~₹2,100 Crore joint development (associated with the Eleva by Hiranandani platform) is in its Pre-Launch / Expression of Interest (EOI) phase. Buyers should verify phase-wise MahaRERA registrations directly on the official MahaRERA portal before booking.",
        },
      ]
    : [
        {
          q: `How many Krisala Developers projects are in ${node.label}, Pune?`,
          a: `Krisala Developers has ${items.length} project${items.length === 1 ? "" : "s"} in ${node.label}, Pune: ${items.map((p) => p.name).join(", ")}.`,
        },
        {
          q: `What property types does Krisala offer in ${node.label}?`,
          a: `In ${node.label}, Krisala offers ${[...new Set(items.map((p) => p.category))].join(", ")} developments spanning ${items.map((p) => p.configs).slice(0, 3).join("; ")}.`,
        },
        {
          q: `Are Krisala projects in ${node.label} RERA registered?`,
          a: `Yes — active ongoing and new-launch projects in ${node.label} carry official MahaRERA registrations (including ${items.map((p) => getProjectBlueprintData(p).rera).filter((r) => r.includes("P")).slice(0, 2).join(", ") || "project-specific MahaRERA IDs listed on each project page"}).`,
        },
      ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#collection`,
        name: `Krisala Developers Projects in ${displayPlace}`,
        url: canonical,
        description: isNagpur
          ? "Explore Krisala × Hiranandani Nagpur Township (Eleva by Hiranandani): ~97–105+ acre golf & lakeside township at Ladgaon / Bid Borgaon Dam, Wardha Rd–MIHAN, New Nagpur IBFC. Villa plots, 3 & 4 BHK villas, connectivity, pricing & FAQs."
          : `Explore all ${items.length} Krisala Developers projects in ${node.label}, Pune (${node.sub}) — MahaRERA specs, floor plans, master layouts & FAQs.`,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: items.length,
          itemListElement: items.map((p, i) => ({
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
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations/` },
          { "@type": "ListItem", position: 3, name: displayPlace, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${isNagpur ? "Krisala × Hiranandani Nagpur Township | Wardha Rd–MIHAN, Plots, Villas & Golf Course" : `Krisala Developers Projects in ${esc(node.label)}, Pune (${items.length}) | Floor Plans, MahaRERA &amp; Guide`}</title>
  <meta name="description" content="${esc(isNagpur ? "Complete guide to Krisala × Hiranandani Nagpur Township at Ladgaon / Bid Borgaon Dam, Wardha Rd–MIHAN, New Nagpur IBFC. 105-acre golf township, villa plots, 3 & 4 BHK neoclassical villas, Samruddhi Mahamarg & AIIMS/IIM connectivity." : `Explore all ${items.length} Krisala Developers projects in ${node.label}, Pune (${node.sub}): ${items.map((p) => p.name).join(", ")}. Specs, MahaRERA, floor plans & FAQs.`)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="${esc(isNagpur ? "Nagpur, Maharashtra" : `${node.label}, Pune`)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Krisala Developers Portfolio">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="Krisala Developers Projects in ${esc(displayPlace)}">
  <meta property="og:description" content="${esc(isNagpur ? "Central India’s first ~105-acre golf & lakeside township at Wardha Rd–MIHAN, Nagpur." : `${items.length} Krisala projects in ${node.label}: ${items.map((p) => p.name).join(", ")}.`)}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Krisala Projects in ${esc(displayPlace)}">
  <meta name="twitter:image" content="${ogImg}">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/styles.css">
  <link rel="stylesheet" href="../../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body style="background:var(--travertine);">
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../../index.html" class="brand-logo">
        <img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;">
      </a>
      <nav><ul class="nav-links"><li><a href="../../index.html">Home</a></li><li><a href="../../projects/index.html">All ${PROJECTS.length} Projects</a></li><li><a href="../index.html">All Locations</a></li></ul></nav>
    </div>
  </header>

  <section class="dir-hero">
    <div class="container">
      <nav class="breadcrumbs"><a href="../../index.html">Home</a><span class="sep">/</span><a href="../index.html">Locations</a><span class="sep">/</span><span>${esc(node.label)}</span></nav>
      <p class="eyebrow">${esc(node.sub)} • ${items.length} ${items.length === 1 ? "Project" : "Projects"}</p>
      <h1 class="section-title">Krisala Projects in <em>${esc(isNagpur ? "Nagpur, Maharashtra" : `${node.label}, ${city}`)}</em></h1>
      <p class="section-lead">${isNagpur ? "Complete micro-market guide to New Nagpur’s International Business & Financial Corridor (IBFC) along Wardha Road–MIHAN, Ladgaon & Bid Borgaon Dam — home to Central India’s first ~105-acre Krisala × Hiranandani golf & lakeside township." : `Complete micro-market guide to every Krisala Developers township, residential enclave, commercial address, and plotted sanctuary in ${esc(node.label)}, Pune.`}</p>
    </div>
  </section>

  <main class="section section-light" style="padding-top:52px;">
    <div class="container">
      <div class="projects-grid">
        ${items
          .map((p) => {
            const bp = getProjectBlueprintData(p);
            return `
          <a class="project-card" href="../../projects/${p.id}/index.html">
            <div class="pc-media">
              <img src="${resolveImg(p.image, "../../")}" onerror="this.onerror=null;this.src='${resolveImg(p.fallback || "assets/aventis-luxovert.jpg", "../../")}'" alt="${esc(p.name)}" loading="lazy" decoding="async">
              <span class="status-badge status-ongoing">${esc(p.status)}</span>
              <span class="pc-index">${esc(p.index)}</span>
            </div>
            <div class="pc-body">
              <div class="pc-meta"><span>${esc(p.category)}</span><span>${esc(bp.carpet)}</span></div>
              <h2 class="pc-title">${esc(p.name)}</h2>
              <div class="pc-location">${esc(p.location)}</div>
              <p class="pc-tagline">${esc(p.tagline)}</p>
              <div class="pc-footer"><span class="pc-config">${esc(p.configs)}</span><span class="pc-arrow">Full Page &rarr;</span></div>
            </div>
          </a>`;
          })
          .join("")}
      </div>

      <section style="margin-top:64px;">
        <p class="eyebrow">Frequently Asked Questions</p>
        <h2 class="section-title" style="color:var(--ink-dark);">${esc(node.label)} <em>Buyer FAQs</em></h2>
        <div class="faq-list">
          ${faqs.map((f, idx) => `<details class="faq-item" ${idx === 0 ? "open" : ""}><summary>${esc(f.q)}</summary><div class="faq-answer">${esc(f.a)}</div></details>`).join("")}
        </div>
      </section>

      <section style="margin-top:64px;">
        <p class="eyebrow">Explore Nearby Micro-Markets</p>
        <div class="dir-pills">
          ${otherNodes.map((n) => `<a href="../${slugify(n.id)}/index.html" class="dir-pill" style="color:var(--ink-dark); border-color:var(--line-light);">${esc(n.label)} (${n.count})</a>`).join("")}
        </div>
      </section>
    </div>
  </main>
  <footer style="background:#11100e; color:#cfc6b8; padding:22px 16px; text-align:center; font-size:0.82rem; line-height:1.6; border-top:1px solid rgba(196,149,45,0.22);">
    <p style="max-width:1040px; margin:0 auto;"><strong>Disclaimer:</strong> krisalatownships.com is an independent informational real estate showcase portal and is <em>not</em> the official website of Krisala Developers or Hiranandani Communities. All images, master layouts, floor plans, pricing, and availability are indicative artistic impressions subject to change. Verify all phase-wise MahaRERA details at <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noopener noreferrer" style="color:#d4a74a;">maharera.mahaonline.gov.in</a>. <a href="/disclaimer/" style="color:#d4a74a; text-decoration:underline;">Disclaimer</a> &bull; <a href="/privacy-policy/" style="color:#d4a74a; text-decoration:underline;">Privacy</a> &bull; <a href="/terms/" style="color:#d4a74a; text-decoration:underline;">Terms</a> &bull; <a href="/contact/" style="color:#d4a74a; text-decoration:underline;">Contact</a></p>
  </footer>
  <script src="/js/concierge.js" defer></script>
  <script src="/js/whatsapp.js" defer></script>
</body>
</html>`;
}

function buildLocationsHub() {
  const canonical = `${SITE_URL}/locations/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#hub`,
        name: "Krisala Developers Pune, PCMC & Nagpur Locations",
        url: canonical,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: CORRIDOR_NODES.length,
          itemListElement: CORRIDOR_NODES.map((n, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Krisala Projects in ${n.label}, Pune`,
            url: `${SITE_URL}/locations/${slugify(n.id)}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Locations", item: canonical },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Krisala Developers Locations — 10 Growth Corridors Across Pune, PCMC &amp; Nagpur</title>
  <meta name="description" content="Explore Krisala Developers projects by locality across Pune, PCMC & Nagpur: Tathawade, Hinjawadi, Punawale, Wakad, Ravet, Balewadi, Mamurdi, Hadapsar, Vadgaon-Lonavala & Nagpur.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Krisala Developers Locations — Pune, PCMC &amp; Nagpur">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://krisalatownships.com/assets/hero-township.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body style="background:var(--travertine);">
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../index.html" class="brand-logo"><img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;"></a>
      <nav><ul class="nav-links"><li><a href="../index.html">Home</a></li><li><a href="../projects/index.html">All 26 Projects</a></li></ul></nav>
    </div>
  </header>
  <section class="dir-hero">
    <div class="container">
      <p class="eyebrow">10 Strategic Pune, PCMC &amp; Nagpur Micro-Markets</p>
      <h1 class="section-title">Explore by <em>Location</em></h1>
      <p class="section-lead">Dedicated local SEO landing pages grouping every Krisala Developers landmark across Pune’s highest-growth corridors.</p>
    </div>
  </section>
  <main class="section section-light" style="padding-top:52px;">
    <div class="container">
      <div class="projects-grid">
        ${CORRIDOR_NODES.map((n) => `
          <a class="project-card" href="${slugify(n.id)}/index.html">
            <div class="pc-body">
              <div class="pc-meta"><span>${esc(n.count)} ${n.count === 1 ? "Project" : "Projects"}</span><span>Pune, MH</span></div>
              <h2 class="pc-title">${esc(n.label)}</h2>
              <p class="pc-tagline">${esc(n.sub)}</p>
              <div class="pc-footer"><span class="pc-config">View Local Guide</span><span class="pc-arrow">Explore &rarr;</span></div>
            </div>
          </a>`).join("")}
      </div>
    </div>
  </main>
  <footer style="background:#11100e; color:#cfc6b8; padding:22px 16px; text-align:center; font-size:0.82rem; line-height:1.6; border-top:1px solid rgba(196,149,45,0.22);">
    <p style="max-width:1040px; margin:0 auto;"><strong>Disclaimer:</strong> krisalatownships.com is an independent informational real estate showcase portal and is <em>not</em> the official website of Krisala Developers or Hiranandani Communities. All images, master layouts, floor plans, pricing, and availability are indicative artistic impressions subject to change. Verify all phase-wise MahaRERA details at <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noopener noreferrer" style="color:#d4a74a;">maharera.mahaonline.gov.in</a>. <a href="/disclaimer/" style="color:#d4a74a; text-decoration:underline;">Disclaimer</a> &bull; <a href="/privacy-policy/" style="color:#d4a74a; text-decoration:underline;">Privacy</a> &bull; <a href="/terms/" style="color:#d4a74a; text-decoration:underline;">Terms</a> &bull; <a href="/contact/" style="color:#d4a74a; text-decoration:underline;">Contact</a></p>
  </footer>
  <script src="/js/concierge.js" defer></script>
  <script src="/js/whatsapp.js" defer></script>
</body>
</html>`;
}

// Generate corridor pages
fs.mkdirSync(path.join(ROOT, "locations"), { recursive: true });
for (const n of CORRIDOR_NODES) {
  const dir = path.join(ROOT, "locations", slugify(n.id));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildCorridorPage(n), "utf8");
}
fs.writeFileSync(path.join(ROOT, "locations", "index.html"), buildLocationsHub(), "utf8");

// Append /locations/ & all 9 corridor URLs into sitemap.xml (idempotent)
let sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locEntries = [
  `${SITE_URL}/locations/`,
  ...CORRIDOR_NODES.map((n) => `${SITE_URL}/locations/${slugify(n.id)}/`),
]
  .filter((u) => !sitemap.includes(`<loc>${u}</loc>`))
  .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>`)
  .join("\n");

if (locEntries) {
  sitemap = sitemap.replace("</urlset>", `${locEntries}\n</urlset>`);
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
}

console.log(`Generated /locations/ hub + ${CORRIDOR_NODES.length} corridor SEO landing pages and updated sitemap.xml.`);
