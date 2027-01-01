/* ============================================================================
   KRISALA DEVELOPERS — EVERGREEN /guides/ EDITORIAL SEO HUB GENERATOR
   Generates /guides/index.html + 3 high-intent Pune real estate buyer guides
   with Article + BreadcrumbList + FAQPage JSON-LD & updates sitemap.xml (72 URLs)
   ============================================================================ */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://krisalatownships.com").replace(/\/+$/, "");
const TODAY = "2027-01-01";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const GUIDES = [
  {
    slug: "tathawade-vs-hinjawadi-vs-punawale",
    title: "Tathawade vs Hinjawadi vs Punawale: 2027 Pune West Buyer’s Guide",
    eyebrow: "Micro-Market Comparison",
    readTime: "6 min read",
    summary: "Compare connectivity, infrastructure, rental yields, lifestyle vibe, and flagship Krisala Developers projects across Pune West’s top three residential corridors.",
    body: `
      <h2>Choosing the Right Pune West Corridor in 2027</h2>
      <p>West Pune continues to lead residential appreciation and IT-driven rental demand across Maharashtra. For homebuyers and investors evaluating <a href="../../locations/tathawade/">Tathawade</a>, <a href="../../locations/hinjawadi/">Hinjawadi</a>, and <a href="../../locations/punawale/">Punawale</a>, each corridor offers a distinct balance of commute time, social infrastructure, and long-term upside.</p>
      <h3>1. Tathawade — The Balanced Education &amp; Highway Hub</h3>
      <p>Anchored directly along the Mumbai–Pune Highway (NH-48) and home to premier campuses, Tathawade appeals to end-user families seeking quick access to both Wakad and Hinjawadi. Flagship Krisala addresses here include <a href="../../projects/krisala-aventis/">Krisala Aventis</a> (4 towers, 32+ amenities), delivered milestones like <a href="../../projects/41-cosmo/">41 Cosmo</a>, <a href="../../projects/41-cosmo-nxt/">41 Cosmo NXT</a>, and <a href="../../projects/41-luxovert/">41 Luxovert</a>.</p>
      <h3>2. Hinjawadi — Integrated Townships &amp; Metro Transit</h3>
      <p>As Pune’s premier IT employment engine, Hinjawadi offers strong corporate leasing demand and upcoming metro connectivity. Krisala anchors both transit-first urban living at <a href="../../projects/krisala-zoy-plus/">Krisala ZOY⁺</a> (opposite Padmabhushan Chowk Metro Station) and large-scale resort township living at the 105+ acre <a href="../../projects/krisala-hiranandani-township/">Krisala × Hiranandani Township</a> in North Hinjawadi.</p>
      <h3>3. Punawale — Forest-Edge Calm &amp; Expressway Access</h3>
      <p>Bordered by lush green pockets and moments from the Mumbai–Pune Expressway, Punawale attracts young professionals and families prioritizing open breathing room without losing highway access. Notable communities include the award-winning <a href="../../projects/41-estera/">41 Estera</a> and <a href="../../projects/41-zillenia/">41 Zillenia</a>.</p>
      <h3>Next Step: Compare Side-by-Side</h3>
      <p>Use our interactive <a href="../../compare/">Project Comparison Tool</a> to evaluate MahaRERA IDs, carpet areas, and configurations side-by-side, or estimate monthly outflow with the <a href="../../emi-calculator/">Pune EMI &amp; Stamp Duty Calculator</a>.</p>
    `,
    faqs: [
      { q: "Which Pune West corridor is best for families?", a: "Tathawade and Punawale are widely favored by families for proximity to schools, highways, and quieter residential environments, while North Hinjawadi offers self-contained integrated township amenities." },
      { q: "Which corridor offers the strongest IT rental demand?", a: "Hinjawadi Phase 1 and Phase 2 lead corporate rental demand due to direct walking/metro proximity to major tech campuses." },
    ],
  },
  {
    slug: "maharera-verification-checklist-pune",
    title: "How to Verify MahaRERA Registration Before Buying a Home in Pune",
    eyebrow: "Buyer Due Diligence",
    readTime: "5 min read",
    summary: "A practical 6-step MahaRERA verification checklist for Pune & PCMC homebuyers covering registration numbers, carpet area, escrow disclosures, and project timelines.",
    body: `
      <h2>Why MahaRERA Verification Comes First</h2>
      <p>Every eligible residential and commercial phase marketed in Maharashtra must display a valid MahaRERA registration number. Verifying it protects homebuyers by confirming land title status, approved carpet areas, quarterly construction progress, and committed completion timelines.</p>
      <h3>6-Step Verification Checklist</h3>
      <ul>
        <li><strong>Match the exact phase/tower number:</strong> Multi-tower projects register phases separately — for example, <a href="../../projects/krisala-aventis/">Krisala Aventis</a> lists Tower A (<code>PR1261012600932</code>), Tower B (<code>P52100080336</code>), and Towers C &amp; D (<code>PR1261012600924</code>).</li>
        <li><strong>Verify carpet area definitions:</strong> Always compare RERA net usable carpet area rather than super built-up figures.</li>
        <li><strong>Review sanctioned plans &amp; layout approvals:</strong> Check approved floor counts, open space allocations, and parking norms.</li>
        <li><strong>Confirm township precinct registrations:</strong> In integrated developments like <a href="../../projects/krisala-hiranandani-township/">Krisala × Hiranandani Township</a>, each precinct carries its own ID (e.g., Colosseum <code>PR1260002602967</code>, ICON <code>PR1260002600818</code>, Everlyn <code>PR1260002502438</code>).</li>
        <li><strong>Check completion dates &amp; quarterly updates:</strong> Review filed engineering and financial progress certificates.</li>
        <li><strong>Cross-check official developer documentation:</strong> Always confirm against the developer’s official listing and printed allotment agreement.</li>
      </ul>
      <p>Browse all 25 Krisala project dossiers inside our <a href="../../projects/">Complete Projects Directory</a> or inspect machine-readable registration records via each project’s standalone <code>entity.json</code>.</p>
    `,
    faqs: [
      { q: "Where can I check a MahaRERA number online?", a: "Visit the official Maharashtra Real Estate Regulatory Authority (MahaRERA) portal and search using the exact registration number or project name." },
      { q: "Do different towers in the same project have different MahaRERA numbers?", a: "Yes. Developers frequently register towers or phases sequentially, so always verify the specific tower/wing you are booking." },
    ],
  },
  {
    slug: "what-are-025-bed-residences",
    title: "What Are +0.25 Bed Residences? Krisala’s Spatial Innovation Explained",
    eyebrow: "Architectural Concept",
    readTime: "4 min read",
    summary: "How Krisala Developers pioneered India’s '+0.25 Bed' flexible home layout in Pune — giving modern families a dedicated work, study, wellness, or creative alcove without wasted area.",
    body: `
      <h2>Rethinking the Conventional 2 BHK &amp; 3 BHK</h2>
      <p>Modern urban life no longer fits cleanly inside rigid bedroom counts. Hybrid work, home fitness, kids’ study corners, and quiet hobbies all compete for space inside standard apartments. Krisala Developers addressed this directly by introducing <strong>+0.25 Bed Residences</strong> across West Pune.</p>
      <h3>What Makes the '+0.25' Space Different?</h3>
      <p>Instead of paying for an oversized unused corridor or squeezing a desk into the dining room, a <code>+0.25</code> layout carves out a purposeful, daylight-lit flexible alcove integrated cleanly into the floor plan. Depending on your family stage, it evolves seamlessly into:</p>
      <ul>
        <li>A quiet <strong>Work-From-Home studio</strong> or Zoom booth</li>
        <li>A dedicated <strong>children’s study &amp; reading nook</strong></li>
        <li>A <strong>meditation, yoga, or wellness corner</strong></li>
        <li>An <strong>art studio, hobby alcove, or walk-in wardrobe</strong></li>
      </ul>
      <h3>Where to Experience +0.25 Bed Living</h3>
      <p>Krisala debuted this concept at delivered Tathawade landmarks <a href="../../projects/41-cosmo/">41 Cosmo</a> and <a href="../../projects/41-cosmo-nxt/">41 Cosmo NXT</a>. Explore the schematic blueprints on our standalone project pages and compare them side-by-side inside the <a href="../../compare/">Project Comparison Tool</a>.</p>
    `,
    faqs: [
      { q: "Which Krisala projects feature +0.25 Bed layouts?", a: "Krisala introduced the +0.25 Bed Residence concept at 41 Cosmo and 41 Cosmo NXT in Tathawade, Pune." },
      { q: "Is a +0.25 space included inside the RERA carpet area?", a: "Yes — it is a thoughtfully planned functional zone within the apartment’s overall usable layout. Always verify exact room dimensions on the sanctioned tower floor plan." },
    ],
  },
  {
    slug: "pune-nri-property-buying-guide",
    title: "NRI Guide to Buying Luxury Property in Pune & PCMC (2027)",
    eyebrow: "NRI Investment Guide",
    readTime: "6 min read",
    summary: "Complete FEMA, MahaRERA, NRE/NRO banking, Power of Attorney, and rental-yield guide for NRIs investing in West Pune townships, residences, and NA villa plots.",
    body: `
      <h2>Why Global Indians Choose Pune West in 2027</h2>
      <p>With its resilient IT corridor, premier universities, green Sahyadri micro-climate, and rapid metro/expressway infrastructure, Pune consistently ranks among India’s strongest NRI real estate markets. Corridors like <a href="../../locations/wakad/">Wakad</a>, <a href="../../locations/hinjawadi/">Hinjawadi</a>, and <a href="../../locations/tathawade/">Tathawade</a> combine strong long-term appreciation with steady corporate leasing demand.</p>
      <h3>Essential Legal &amp; Financial Steps</h3>
      <ul>
        <li><strong>FEMA Eligibility:</strong> NRIs and OCIs may freely purchase residential and commercial properties in India (including apartments, retail/office spaces, and collector-sanctioned NA villa plots like <a href="../../projects/krisala-land-of-dreams/">Krisala Land of Dreams</a>).</li>
        <li><strong>Payment Channels:</strong> Fund bookings through authorized NRE, NRO, or FCNR accounts in India — never through informal transfers.</li>
        <li><strong>MahaRERA Verification:</strong> Confirm exact phase registration numbers before remitting funds (see our <a href="../maharera-verification-checklist-pune/">MahaRERA Verification Checklist</a>).</li>
        <li><strong>Power of Attorney (PoA):</strong> If unable to travel for registration, execute an apostilled/consular-attested Special PoA in favor of a trusted family member in India.</li>
      </ul>
      <h3>Top NRI-Ready Krisala Addresses</h3>
      <p>Explore turnkey concierge luxury at <a href="../../projects/krisala-central-wakad/">Krisala Central Wakad</a> (designed by Padma Bhushan Ar. Hafeez Contractor with White Chambers hospitality), integrated scale at the 105+ acre <a href="../../projects/krisala-hiranandani-township/">Krisala × Hiranandani Township</a>, or high-connectivity urban homes at <a href="../../projects/krisala-zoy-plus/">Krisala ZOY⁺</a>. Plan financing with our <a href="../../emi-calculator/">EMI &amp; Stamp Duty Calculator</a>.</p>
    `,
    faqs: [
      { q: "Can NRIs buy NA villa plots in Pune?", a: "Yes — NRIs and OCIs can purchase collector-sanctioned non-agricultural (NA) residential plots such as Krisala Land of Dreams, subject to applicable FEMA norms." },
      { q: "Can NRIs get home loans from Indian banks?", a: "Yes. Major Indian banks offer NRI home loans up to 75–80% of agreement value based on overseas income documentation." },
    ],
  },
  {
    slug: "pune-ring-road-metro-impact-2027",
    title: "How Pune Ring Road & Hinjawadi Metro Are Transforming West Pune Real Estate",
    eyebrow: "Infrastructure Outlook",
    readTime: "5 min read",
    summary: "Track how Pune Metro Line 3 (Hinjawadi–Shivajinagar) and the Proposed Pune Ring Road are reshaping commute times, livability, and appreciation across Pune West.",
    body: `
      <h2>Transit-Led Growth Across Pune West</h2>
      <p>Large-scale mobility infrastructure has historically driven the strongest real estate re-ratings across Indian metros. In Pune, two transformative corridors — <strong>Pune Metro Line 3</strong> (connecting Hinjawadi IT Park to Shivajinagar) and the <strong>Proposed Pune Ring Road</strong> — are directly uplifting connectivity across <a href="../../locations/hinjawadi/">Hinjawadi</a>, <a href="../../locations/tathawade/">Tathawade</a>, <a href="../../locations/wakad/">Wakad</a>, and <a href="../../locations/punawale/">Punawale</a>.</p>
      <h3>What This Means for Homebuyers &amp; Investors</h3>
      <ul>
        <li><strong>Walk-to-Metro Value:</strong> Developments positioned directly opposite metro stations — such as <a href="../../projects/krisala-zoy-plus/">Krisala ZOY⁺</a> at Padmabhushan Chowk — benefit from lower commute fatigue and resilient tenant demand.</li>
        <li><strong>Outer Corridor Expansion:</strong> The Ring Road unlocks faster airport, expressway, and industrial-belt access for large master-planned communities like the 105+ acre <a href="../../projects/krisala-hiranandani-township/">Krisala × Hiranandani Township</a> in North Hinjawadi.</li>
        <li><strong>Weekend &amp; Second-Home Demand:</strong> Seamless Mumbai–Pune Expressway links continue strengthening plotted sanctuaries along the <a href="../../locations/vadgaon-lonavala/">Vadgaon–Lonavala Corridor</a>.</li>
      </ul>
      <p>Evaluate your preferred micro-market using our <a href="../../locations/">Locations Hub</a> or compare 3 projects side-by-side inside the <a href="../../compare/">Comparison Tool</a>.</p>
    `,
    faqs: [
      { q: "Which Krisala project is directly opposite a Hinjawadi metro station?", a: "Krisala ZOY⁺ in Hinjawadi Phase 1 sits directly opposite Padmabhushan Chowk Metro Station and steps from Xion Mall." },
      { q: "Which corridors benefit most from the Pune Ring Road?", a: "North Hinjawadi (Darumbre), Punawale, Tathawade, and the Vadgaon–Talegaon–Lonavala corridor see direct connectivity gains." },
    ],
  },
  {
    slug: "township-vs-standalone-apartment-pune",
    title: "105-Acre Integrated Township vs Standalone Apartment: Which Suits You Better?",
    eyebrow: "Buying Strategy",
    readTime: "5 min read",
    summary: "Compare security, open greens, amenities, community scale, maintenance, and long-term appreciation between integrated townships and standalone towers in Pune.",
    body: `
      <h2>Two Distinct Ways to Live in Pune</h2>
      <p>When shortlisting a new home in West Pune, buyers frequently weigh the self-contained resort lifestyle of an <strong>integrated township</strong> against the intimacy and central positioning of a <strong>standalone boutique tower</strong>.</p>
      <h3>When an Integrated Township Wins</h3>
      <p>Master-planned townships like the 105+ acre <a href="../../projects/krisala-hiranandani-township/">Krisala × Hiranandani Township</a> in North Hinjawadi deliver scale that single-building plots simply cannot match: <strong>40 acres of hospitality &amp; leisure</strong>, an <strong>8-acre championship turf racecourse</strong>, <strong>300+ five-star resort keys</strong>, and <strong>100+ lifestyle amenities</strong> across green pedestrian boulevards.</p>
      <h3>When a Standalone Landmark Wins</h3>
      <p>If your priority is immediate proximity to existing malls, schools, offices, or a refined low-density enclave, standalone landmarks shine — such as <a href="../../projects/krisala-central-wakad/">Krisala Central Wakad</a> (Art Deco luxury with White Chambers concierge), <a href="../../projects/krisala-aventis/">Krisala Aventis</a> in Tathawade, or <a href="../../projects/krisala-zoy-plus/">Krisala ZOY⁺</a> right beside the metro.</p>
      <h3>Compare Them Side-by-Side</h3>
      <p>Not sure which format matches your lifestyle and budget? Open our interactive <a href="../../compare/">Project Comparison Matrix</a> or estimate monthly EMI &amp; stamp duty on the <a href="../../emi-calculator/">EMI Calculator</a>.</p>
    `,
    faqs: [
      { q: "Are integrated townships better for families with children?", a: "Generally yes — larger vehicle-free green zones, dedicated sports arenas, internal walkways, and curated clubs offer safer, richer outdoor experiences." },
      { q: "Which Krisala standalone project offers luxury concierge services?", a: "Krisala Central Wakad features White Chambers concierge hospitality with 360+ curated services and a 5-year Ease Promise." },
    ],
  },
];

function buildGuidePage(g) {
  const canonical = `${SITE_URL}/guides/${g.slug}/`;
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.title,
        description: g.summary,
        url: canonical,
        datePublished: TODAY,
        dateModified: TODAY,
        inLanguage: "en-IN",
        author: { "@type": "Organization", name: "Krisala Developers" },
        publisher: {
          "@type": "Organization",
          name: "Krisala Developers",
          logo: { "@type": "ImageObject", url: "https://krisala.com/krisala-white-logo.webp" },
        },
        mainEntityOfPage: canonical,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides/` },
          { "@type": "ListItem", position: 3, name: g.title, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faqs.map((f) => ({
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
  <title>${esc(g.title)} | Krisala Developers</title>
  <meta name="description" content="${esc(g.summary)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(g.title)}">
  <meta property="og:description" content="${esc(g.summary)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://krisala.com/about-image.webp">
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
      <a href="../../index.html" class="brand-logo"><img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='../../assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;"></a>
      <nav><ul class="nav-links"><li><a href="../../index.html">Home</a></li><li><a href="../../projects/index.html">All 25 Projects</a></li><li><a href="../index.html">All Guides</a></li><li><a href="../../compare/index.html">Compare</a></li></ul></nav>
    </div>
  </header>

  <section class="dir-hero">
    <div class="container">
      <nav class="breadcrumbs"><a href="../../index.html">Home</a><span class="sep">/</span><a href="../index.html">Guides</a><span class="sep">/</span><span>${esc(g.eyebrow)}</span></nav>
      <p class="eyebrow">${esc(g.eyebrow)} • ${esc(g.readTime)}</p>
      <h1 class="section-title" style="max-width:22ch;">${esc(g.title)}</h1>
      <p class="section-lead">${esc(g.summary)}</p>
    </div>
  </section>

  <main class="section section-light">
    <div class="container">
      <div class="pp-article-layout">
        <article class="pp-prose">
          ${g.body}
          <section style="margin-top:44px;">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-list">
              ${g.faqs.map((f, i) => `<details class="faq-item" ${i === 0 ? "open" : ""}><summary>${esc(f.q)}</summary><div class="faq-answer">${esc(f.a)}</div></details>`).join("")}
            </div>
          </section>
        </article>
        <aside class="pp-sidebar">
          <div class="pp-side-card">
            <h3>More Buyer Guides</h3>
            ${others.map((o) => `<a href="../${o.slug}/index.html" style="display:block;padding:12px 0;border-bottom:1px solid var(--line-light);font-weight:600;color:var(--ink-dark);font-size:0.9rem;">${esc(o.title)} &rarr;</a>`).join("")}
          </div>
          <div class="pp-side-card">
            <h3>Quick Tools</h3>
            <a href="../../compare/index.html" class="btn btn-dark" style="width:100%;margin-bottom:10px;">Compare 3 Projects</a>
            <a href="../../emi-calculator/index.html" class="btn btn-outline" style="width:100%;border-color:var(--gold-dark);color:var(--gold-dark);">EMI &amp; Stamp Duty</a>
          </div>
        </aside>
      </div>
    </div>
  </main>
</body>
</html>`;
}

function buildGuidesHub() {
  const canonical = `${SITE_URL}/guides/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Krisala Developers Pune Real Estate Buyer & Investor Guides",
        url: canonical,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: GUIDES.length,
          itemListElement: GUIDES.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.title,
            url: `${SITE_URL}/guides/${g.slug}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: canonical },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pune Real Estate Buyer Guides &amp; Insights | Krisala Developers</title>
  <meta name="description" content="In-depth Pune & PCMC real estate guides: Tathawade vs Hinjawadi vs Punawale, MahaRERA verification checklist, and +0.25 Bed Residences explained.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Pune Real Estate Buyer Guides | Krisala Developers">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://krisala.com/about-image.webp">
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
      <a href="../index.html" class="brand-logo"><img src="https://krisala.com/krisala-white-logo.webp" onerror="this.onerror=null;this.src='../assets/krisala-logo.svg'" alt="Krisala Developers" width="160" height="40" style="object-fit:contain;"></a>
      <nav><ul class="nav-links"><li><a href="../index.html">Home</a></li><li><a href="../projects/index.html">All 25 Projects</a></li><li><a href="../locations/index.html">Locations</a></li><li><a href="../compare/index.html">Compare</a></li></ul></nav>
    </div>
  </header>
  <section class="dir-hero">
    <div class="container">
      <p class="eyebrow">Editorial Knowledge Hub</p>
      <h1 class="section-title">Pune Real Estate <em>Buyer Guides</em></h1>
      <p class="section-lead">Research-backed guides covering Pune West corridors, MahaRERA verification, and architectural living concepts.</p>
    </div>
  </section>
  <main class="section section-light" style="padding-top:52px;">
    <div class="container">
      <div class="projects-grid">
        ${GUIDES.map((g) => `
          <a class="project-card" href="${g.slug}/index.html">
            <div class="pc-body">
              <div class="pc-meta"><span>${esc(g.eyebrow)}</span><span>${esc(g.readTime)}</span></div>
              <h2 class="pc-title">${esc(g.title)}</h2>
              <p class="pc-tagline">${esc(g.summary)}</p>
              <div class="pc-footer"><span class="pc-config">Read Guide</span><span class="pc-arrow">&rarr;</span></div>
            </div>
          </a>`).join("")}
      </div>
    </div>
  </main>
</body>
</html>`;
}

// Write guides
fs.mkdirSync(path.join(ROOT, "guides"), { recursive: true });
for (const g of GUIDES) {
  const dir = path.join(ROOT, "guides", g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), buildGuidePage(g), "utf8");
}
fs.writeFileSync(path.join(ROOT, "guides", "index.html"), buildGuidesHub(), "utf8");

// Append to sitemap.xml (idempotent)
let sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const urls = [`${SITE_URL}/guides/`, ...GUIDES.map((g) => `${SITE_URL}/guides/${g.slug}/`)]
  .filter((u) => !sitemap.includes(`<loc>${u}</loc>`))
  .map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>`)
  .join("\n");
if (urls) {
  sitemap = sitemap.replace("</urlset>", `${urls}\n</urlset>`);
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
}

console.log(`Generated /guides/ hub + ${GUIDES.length} buyer guides and updated sitemap.xml.`);
