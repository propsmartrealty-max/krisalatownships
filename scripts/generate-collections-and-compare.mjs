/* ============================================================================
   KRISALA DEVELOPERS — COLLECTIONS SEO PAGES & INTERACTIVE COMPARE TOOL
   Generates /collections/{townships,residential,commercial,plotted}/index.html
   + /compare/index.html (live side-by-side 3-project comparison tool)
   + updates sitemap.xml (now 67 canonical URLs)
   ============================================================================ */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PROJECTS } from "../js/data.js";
import { getProjectBlueprintData } from "../js/blueprints.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://krisalatownships.com").replace(/\/+$/, "");
const TODAY = "2027-01-01";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const resolveImg = (src = "", prefix = "../../") =>
  src.startsWith("http") ? src : `${prefix}${src}`;

const COLLECTIONS = [
  {
    slug: "townships",
    cat: "Township",
    title: "Krisala Integrated Townships in Pune",
    subtitle: "Master-planned resort-style ecosystems anchored by 40 acres of hospitality & an 8-acre championship turf racecourse.",
    desc: "Explore Krisala Developers integrated townships in Pune including the 105+ acre Krisala × Hiranandani Township in North Hinjawadi.",
  },
  {
    slug: "residential",
    cat: "Residential",
    title: "Krisala Residential Projects in Pune & PCMC",
    subtitle: "From the Art Deco landmark Krisala Central Wakad to the iconic 41 Series and India’s first +0.25 Bed Residences.",
    desc: "Browse all 17 Krisala Developers residential projects across Tathawade, Wakad, Punawale, Hinjawadi & Mamurdi with MahaRERA, floor plans & FAQs.",
  },
  {
    slug: "commercial",
    cat: "Commercial",
    title: "Krisala Commercial, Retail & Studio Projects",
    subtitle: "High-street retail, boutique offices, co-working hubs, and turnkey studio suites across Pune’s busiest corridors.",
    desc: "Explore all 6 Krisala Developers commercial and studio projects in Pune: 41 Commune Wakad, 41 West World, Krisala Shakai, 41 CityHub & more.",
  },
  {
    slug: "plotted",
    cat: "Plotted",
    title: "Krisala NA Villa Plots & Plotted Developments",
    subtitle: "Clear-title, collector-sanctioned Bali-inspired gated villa estates nestled along the Vadgaon–Lonavala corridor.",
    desc: "Explore Krisala Land of Dreams — a 63-acre gated community of collector-sanctioned NA villa plots with Club 41 & river promenade.",
  },
];

function buildCollectionPage(col) {
  const items = PROJECTS.filter((p) => p.category === col.cat);
  const canonical = `${SITE_URL}/collections/${col.slug}/`;
  const cover = items[0]?.image || "assets/hero-township.jpg";
  const ogImg = cover.startsWith("http") ? cover : `${SITE_URL}/${cover}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#collection`,
        name: col.title,
        url: canonical,
        description: col.desc,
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
          { "@type": "ListItem", position: 2, name: col.title, item: canonical },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(col.title)} (${items.length}) | Krisala Developers</title>
  <meta name="description" content="${esc(col.desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="geo.region" content="IN-MH">
  <meta name="geo.placename" content="Pune, Maharashtra">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(col.title)}">
  <meta property="og:description" content="${esc(col.desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/styles.css">
  <link rel="stylesheet" href="../../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body style="background:var(--travertine);">
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../../index.html" class="brand-logo"><img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;"></a>
      <nav><ul class="nav-links"><li><a href="../../index.html">Home</a></li><li><a href="../../projects/index.html">All 26 Projects</a></li><li><a href="../../locations/index.html">Locations</a></li><li><a href="../../compare/index.html">Compare</a></li></ul></nav>
    </div>
  </header>

  <section class="dir-hero">
    <div class="container">
      <nav class="breadcrumbs"><a href="../../index.html">Home</a><span class="sep">/</span><span>${esc(col.cat)}</span></nav>
      <p class="eyebrow">Curated Asset Collection • ${items.length} ${items.length === 1 ? "Project" : "Projects"}</p>
      <h1 class="section-title">${esc(col.title)}</h1>
      <p class="section-lead">${esc(col.subtitle)}</p>
      <div class="dir-pills">
        ${COLLECTIONS.map((c) => `<a href="../${c.slug}/index.html" class="dir-pill" style="${c.slug === col.slug ? "background:rgba(196,149,45,0.25);border-color:var(--gold);" : ""}">${c.cat}</a>`).join("")}
      </div>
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
              <div class="pc-meta"><span>${esc(p.corridor)}</span><span>${esc(bp.carpet)}</span></div>
              <h2 class="pc-title">${esc(p.name)}</h2>
              <div class="pc-location">${esc(p.location)}</div>
              <p class="pc-tagline">${esc(p.tagline)}</p>
              <div class="pc-footer"><span class="pc-config">${esc(p.configs)}</span><span class="pc-arrow">Full Page &rarr;</span></div>
            </div>
          </a>`;
          })
          .join("")}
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

function buildComparePage() {
  const canonical = `${SITE_URL}/compare/`;
  const compact = PROJECTS.map((p) => {
    const bp = getProjectBlueprintData(p);
    return {
      id: p.id,
      name: p.name,
      category: p.category,
      status: p.status,
      corridor: p.corridor,
      location: p.location,
      configs: p.configs,
      carpet: bp.carpet,
      rera: bp.rera,
      scale: p.scale,
      image: p.image.startsWith("http") ? p.image : `../${p.image}`,
      fallback: `../${p.fallback || "assets/hero-township.jpg"}`,
      conn: p.connectivity.map((c) => `${c.place} (${c.time})`).join(" · "),
      url: `../projects/${p.id}/index.html`,
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Krisala Developers Project Comparison Tool",
        url: canonical,
        applicationCategory: "RealEstateApplication",
        operatingSystem: "Any",
        description: "Compare any 3 Krisala Developers projects in Pune, PCMC & Nagpur side-by-side by MahaRERA, carpet area, configurations, corridor, and connectivity.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Compare Projects", item: canonical },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Compare Krisala Developers Projects Side-by-Side | Pune &amp; PCMC</title>
  <meta name="description" content="Compare up to 3 Krisala Developers projects side-by-side: MahaRERA registration, carpet area, configurations, corridor, status & connectivity.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Compare Krisala Developers Projects Side-by-Side">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://krisalatownships.com/assets/hero-township.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="https://krisala.com/icon.svg?43c79a3c4fe2c209">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="../css/project-page.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    .cmp-controls { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-bottom:28px; }
    .cmp-table { width:100%; border-collapse:collapse; background:var(--obsidian-2); border:1px solid var(--line-dark); }
    .cmp-table th, .cmp-table td { padding:16px; border:1px solid var(--line-dark-subtle); vertical-align:top; text-align:left; font-size:0.9rem; }
    .cmp-table th.row-h { width:190px; font-family:var(--font-mono); font-size:0.68rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold); background:rgba(196,149,45,0.08); }
    .cmp-img { width:100%; aspect-ratio:16/9; object-fit:cover; display:block; margin-bottom:10px; border:1px solid var(--line-dark); }
    @media (max-width:860px) { .cmp-controls { grid-template-columns:1fr; } .cmp-wrap { overflow-x:auto; } }
  </style>
</head>
<body style="background:var(--obsidian); color:var(--ink-light);">
  <header class="site-header scrolled">
    <div class="nav-inner">
      <a href="../index.html" class="brand-logo"><img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='/assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;"></a>
      <nav><ul class="nav-links"><li><a href="../index.html">Home</a></li><li><a href="../projects/index.html">All 26 Projects</a></li><li><a href="../locations/index.html">Locations</a></li></ul></nav>
    </div>
  </header>

  <section class="dir-hero">
    <div class="container">
      <nav class="breadcrumbs"><a href="../index.html">Home</a><span class="sep">/</span><span>Compare</span></nav>
      <p class="eyebrow">Interactive Decision Matrix</p>
      <h1 class="section-title">Compare <em>Krisala Projects</em></h1>
      <p class="section-lead">Select any 3 projects below to compare MahaRERA registration, carpet area, configurations, corridor, and connectivity side-by-side.</p>
    </div>
  </section>

  <main class="section section-dark" style="padding-top:40px;">
    <div class="container">
      <div class="cmp-controls">
        <select id="sel0" class="form-control" aria-label="Select Project 1"></select>
        <select id="sel1" class="form-control" aria-label="Select Project 2"></select>
        <select id="sel2" class="form-control" aria-label="Select Project 3"></select>
      </div>
      <div class="cmp-wrap"><table class="cmp-table" id="cmpTable"></table></div>
    </div>
  </main>

  <script>
    const DATA = ${JSON.stringify(compact)};
    const selects = [0, 1, 2].map((i) => document.getElementById('sel' + i));
    const defaults = ['krisala-hiranandani-township', 'krisala-central-wakad', 'krisala-aventis'];
    selects.forEach((s, i) => {
      s.innerHTML = DATA.map((p) => '<option value="' + p.id + '">' + p.name + ' (' + p.corridor + ')</option>').join('');
      s.value = defaults[i];
      s.addEventListener('change', render);
    });
    function render() {
      const picked = selects.map((s) => DATA.find((p) => p.id === s.value));
      const rows = [
        ['Overview', (p) => '<img class="cmp-img" src="' + p.image + '" onerror="this.onerror=null;this.src=\\'' + p.fallback + '\\'" alt="' + p.name + '"><div style="font-family:var(--font-display);font-size:1.5rem;">' + p.name + '</div><a href="' + p.url + '" style="color:var(--gold-light);font-size:0.78rem;">Open Full Page &rarr;</a>'],
        ['Status', (p) => p.status],
        ['Category', (p) => p.category],
        ['Corridor', (p) => p.corridor + ', Pune'],
        ['Address', (p) => p.location],
        ['Configurations', (p) => p.configs],
        ['Carpet / Plot', (p) => p.carpet],
        ['Scale / USP', (p) => p.scale],
        ['MahaRERA', (p) => p.rera],
        ['Connectivity', (p) => p.conn],
      ];
      document.getElementById('cmpTable').innerHTML = rows.map(([label, fn]) =>
        '<tr><th class="row-h">' + label + '</th>' + picked.map((p) => '<td>' + fn(p) + '</td>').join('') + '</tr>'
      ).join('');
    }
    render();
  </script>
  <footer style="background:#11100e; color:#cfc6b8; padding:22px 16px; text-align:center; font-size:0.82rem; line-height:1.6; border-top:1px solid rgba(196,149,45,0.22);">
    <p style="max-width:1040px; margin:0 auto;"><strong>Disclaimer:</strong> krisalatownships.com is an independent informational real estate showcase portal and is <em>not</em> the official website of Krisala Developers or Hiranandani Communities. All images, master layouts, floor plans, pricing, and availability are indicative artistic impressions subject to change. Verify all phase-wise MahaRERA details at <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noopener noreferrer" style="color:#d4a74a;">maharera.mahaonline.gov.in</a>. <a href="/disclaimer/" style="color:#d4a74a; text-decoration:underline;">Disclaimer</a> &bull; <a href="/privacy-policy/" style="color:#d4a74a; text-decoration:underline;">Privacy</a> &bull; <a href="/terms/" style="color:#d4a74a; text-decoration:underline;">Terms</a> &bull; <a href="/contact/" style="color:#d4a74a; text-decoration:underline;">Contact</a></p>
  </footer>
  <script src="/js/concierge.js" defer></script>
  <script src="/js/whatsapp.js" defer></script>
</body>
</html>`;
}

// Write pages
for (const c of COLLECTIONS) {
  const dir = path.join(ROOT, "collections", c.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildCollectionPage(c), "utf8");
}
fs.mkdirSync(path.join(ROOT, "compare"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "compare", "index.html"), buildComparePage(), "utf8");

// Update sitemap.xml (idempotent)
let sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const newUrls = [
  `${SITE_URL}/compare/`,
  ...COLLECTIONS.map((c) => `${SITE_URL}/collections/${c.slug}/`),
]
  .filter((u) => !sitemap.includes(`<loc>${u}</loc>`))
  .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>`)
  .join("\n");

if (newUrls) {
  sitemap = sitemap.replace("</urlset>", `${newUrls}\n</urlset>`);
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
}

console.log(`Generated 4 collection SEO pages + /compare/ tool and updated sitemap.xml.`);
