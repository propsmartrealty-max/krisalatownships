/* ============================================================================
   KRISALA DEVELOPERS — PROCEDURAL CAD BLUEPRINTS & MASTER LAYOUT ENGINE
   Crisp inline SVG Master Layouts & Floor Plans for all 22 portfolio projects
   ============================================================================ */

/**
 * Returns curated specs, MahaRERA reference, carpet ranges, amenities,
 * multi-image gallery, master layout zones, and floor plans for any project.
 */
export function getProjectBlueprintData(p) {
  const realRera = {
    "41-luxovert": "MahaRERA: P52100055641",
    "krisala-aventis": "PR1261012600932 • P52100080336 • PR1261012600924",
    "41-zillenia": "MahaRERA: P52100051790 / P52100078925",
    "krisala-zoy-plus": "MahaRERA: PR1260002500133",
    "krisala-hiranandani-township": "PR1260002602967 • PR1260002600818 • PR1260002502438",
    "krisala-hiranandani-nagpur-township": "Pre-Launch / EOI (Phase-wise MahaRERA Compliant)",
  };

  const realCarpet = {
    "41-luxovert": "817 – 1,520+ Sq. Ft.",
    "krisala-aventis": "785 – 1,180+ Sq. Ft.",
    "41-zillenia": "663 – 980+ Sq. Ft.",
    "krisala-zoy-plus": "740 – 1,120 Sq. Ft.",
    "41-cosmo-nxt": "485 – 760 Sq. Ft.",
    "41-evoke": "720 – 1,040 Sq. Ft.",
    "krisala-land-of-dreams": "1,600 – 5,000+ Sq. Ft. Plots",
    "krisala-hiranandani-township": "483 – 1,862 Sq. Ft. (All Phases)",
    "krisala-hiranandani-nagpur-township": "1,200–2,400+ Sq. Ft. Plots | 2,200–3,500+ Sq. Ft. Villas",
  };

  const rera = realRera[p.id] || (p.status === "Completed" ? "Delivered Community" : "MahaRERA Registered");
  const carpet = realCarpet[p.id] || (p.category === "Commercial" ? "350 – 2,800 Sq. Ft." : p.category === "Plotted" ? "1,600 – 5,000+ Sq. Ft." : "680 – 1,450 Sq. Ft.");

  // Authentic live galleries scraped from krisala.com with local fallbacks
  const customGalleries = {
    "krisala-hiranandani-township": [
      { src: "https://krisala.com/uploads/projects/krisala-hiranandani-township/featured/1798470169253-banner-1-.webp", fallback: "assets/hero-township.jpg", caption: "105+ Acre Integrated Township — Aerial Perspective" },
      { src: "https://krisala.com/projects/hiranandani-township/racecourse.webp", fallback: "assets/amenity-clubhouse.jpg", caption: "8-Acre Championship Turf Racecourse" },
      { src: "https://krisala.com/projects/hiranandani-township/ICON-Cam-14.webp", fallback: "assets/aventis-luxovert.jpg", caption: "ICON Precinct — 2, 3 & 4 BR Simplex & Duplexes" },
      { src: "https://krisala.com/uploads/projects/krisala-hiranandani-township/gallery/1798024420228-cam-13.webp", fallback: "assets/interiors-signature.jpg", caption: "Signature Interior Living Spaces" },
    ],
    "krisala-aventis": [
      { src: "https://krisala.com/uploads/projects/krisala-aventis/gallery-1200x600/1798793604348-cam-05.webp", fallback: "assets/aventis-luxovert.jpg", caption: "Krisala Aventis — Elevation View" },
      { src: "https://krisala.com/uploads/projects/krisala-aventis/gallery-1200x600/1798793783167-aventis-view-06-club-41.webp", fallback: "assets/amenity-clubhouse.jpg", caption: "Club 41 — Elevated Wellness & Leisure Deck" },
      { src: "https://krisala.com/uploads/projects/krisala-aventis/gallery-1200x600/1798793617231-landscape-cam.webp", fallback: "assets/sky-balcony.jpg", caption: "Landscaped Botanical Podium Courts" },
      { src: "https://krisala.com/uploads/projects/krisala-aventis/gallery-1200x600/1798793620680-reception.webp", fallback: "assets/interiors-signature.jpg", caption: "Grand Reception & Arrival Lobby" },
    ],
    "krisala-zoy-plus": [
      { src: "https://krisala.com/uploads/projects/krisala-zoy/gallery-1200x600/1798721646039-3789-krisala-zoy-gate-view-09-01-copy.webp", fallback: "assets/zoy-urban.jpg", caption: "Grand Entrance Gate — Hinjawadi Phase 1" },
      { src: "https://krisala.com/uploads/projects/krisala-zoy/gallery-1200x600/1798721650659-3789-krisala-zoy-image-02.webp", fallback: "assets/aventis-luxovert.jpg", caption: "Contemporary Urban Tower Facade" },
      { src: "https://krisala.com/uploads/projects/krisala-zoy/gallery-1200x600/1798721653782-3789-krisala-zoy-image-03.webp", fallback: "assets/amenity-clubhouse.jpg", caption: "Social Terrace & Lifestyle Deck" },
      { src: "https://krisala.com/uploads/projects/krisala-zoy/gallery-1200x600/1798721656840-3789-krisala-zoy-image-04.webp", fallback: "assets/interiors-signature.jpg", caption: "Metro-Facing Urban Horizon View" },
    ],
    "41-luxovert": [
      { src: "https://krisala.com/uploads/projects/41-luxovert-tathawade/gallery-1200x600/1798793213734-2530-krisala-revised-birds-eye-view-2709.webp", fallback: "assets/aventis-luxovert.jpg", caption: "41 Luxovert — Bird’s-Eye Master Elevation" },
      { src: "https://krisala.com/uploads/projects/41-luxovert-tathawade/gallery-1200x600/1798793230644-krisala-hires-03.webp", fallback: "assets/amenity-clubhouse.jpg", caption: "Podium & Architectural Horizon" },
      { src: "https://krisala.com/uploads/projects/41-luxovert-tathawade/gallery-1200x600/1798793243609-krisala-hires-06.webp", fallback: "assets/sky-balcony.jpg", caption: "Evening Twilight Facade" },
      { src: "https://krisala.com/uploads/projects/41-luxovert-tathawade/sample-flats/1796213287803-krisala-hires-07-optimized-1.webp", fallback: "assets/interiors-signature.jpg", caption: "Sample Flat — Quiet-Luxury Interiors" },
    ],
    "krisala-central-wakad": [
      { src: "https://krisala.com/uploads/projects/krisala-central-wakad/featured-1920x1080/1798527804184-the-grand-soiree-deck.webp", fallback: "assets/interiors-signature.jpg", caption: "The Grand Soirée Deck — Art Deco Landmark" },
      { src: "https://krisala.com/projects/central-wakad/arrival.webp", fallback: "assets/aventis-luxovert.jpg", caption: "Grand Arrival Experience — Central Wakad" },
      { src: "https://krisala.com/projects/central-wakad/private-decks.webp", fallback: "assets/sky-balcony.jpg", caption: "Private River & City-Facing Decks" },
      { src: "https://krisala.com/projects/central-wakad/sky-clubhouse.webp", fallback: "assets/amenity-clubhouse.jpg", caption: "Sky Clubhouse & White Chambers Concierge" },
    ],
    "krisala-hiranandani-nagpur-township": [
      { src: "assets/land-of-dreams.jpg", fallback: "assets/land-of-dreams.jpg", caption: "Golf & Lakeside Master Plan Perspective — Bid Borgaon Dam, Nagpur" },
      { src: "assets/amenity-clubhouse.jpg", fallback: "assets/amenity-clubhouse.jpg", caption: "42,000 Sq. Ft. Grand Clubhouse & Infinity Pool Concept" },
      { src: "assets/hero-township.jpg", fallback: "assets/hero-township.jpg", caption: "97–105+ Acre Integrated Gated Boulevard & Green Spine" },
      { src: "assets/interiors-signature.jpg", fallback: "assets/interiors-signature.jpg", caption: "Neoclassical 3 & 4 BHK Independent Villa Living Concept" },
    ],
  };

  // Curated architectural gallery per category (fallback for projects without live gallery URLs)
  const galleryMap = {
    Township: [
      { src: "assets/hero-township.jpg", fallback: "assets/hero-township.jpg", caption: "Dusk Aerial Perspective — 105-Acre Integrated Master Plan" },
      { src: "assets/amenity-clubhouse.jpg", fallback: "assets/amenity-clubhouse.jpg", caption: "Resort Clubhouse & Heated Infinity Pool Deck" },
      { src: "assets/sky-balcony.jpg", fallback: "assets/sky-balcony.jpg", caption: "Panoramic Sahyadri-Facing Sky Balcony Residences" },
      { src: "assets/interiors-signature.jpg", fallback: "assets/interiors-signature.jpg", caption: "Signature Double-Height Living & Travertine Finishes" },
    ],
    Residential: [
      { src: p.image, fallback: p.fallback || "assets/aventis-luxovert.jpg", caption: `${p.name} — Signature Architectural Elevation` },
      { src: "assets/amenity-clubhouse.jpg", fallback: "assets/amenity-clubhouse.jpg", caption: "Elevated Clubhouse, Infinity Pool & Wellness Court" },
      { src: "assets/sky-balcony.jpg", fallback: "assets/sky-balcony.jpg", caption: "Private Sundeck Balcony & Sunset Horizon Views" },
      { src: "assets/interiors-signature.jpg", fallback: "assets/interiors-signature.jpg", caption: "Artisanal Living Room with Champagne Brass Detailing" },
    ],
    Commercial: [
      { src: "assets/commercial-commune.jpg", fallback: "assets/commercial-commune.jpg", caption: "Flagship Glass Colonnade & High-Street Retail Plaza" },
      { src: "assets/zoy-urban.jpg", fallback: "assets/zoy-urban.jpg", caption: "Evening Transit Connectivity & Urban Frontage" },
      { src: "assets/interiors-signature.jpg", fallback: "assets/interiors-signature.jpg", caption: "Executive Lounge & Double-Height Arrival Lobby" },
      { src: "assets/amenity-clubhouse.jpg", fallback: "assets/amenity-clubhouse.jpg", caption: "Landscaped Breakout Terrace & Social Court" },
    ],
    Plotted: [
      { src: "assets/land-of-dreams.jpg", fallback: "assets/land-of-dreams.jpg", caption: "Sunrise Aerial — 63-Acre Bali-Inspired Villa Estate" },
      { src: "assets/amenity-clubhouse.jpg", fallback: "assets/amenity-clubhouse.jpg", caption: "Club 41 Pavilion & Tropical Infinity Pool" },
      { src: "assets/sky-balcony.jpg", fallback: "assets/sky-balcony.jpg", caption: "Evening Valley Mist & Private Villa Deck Concept" },
      { src: "assets/hero-township.jpg", fallback: "assets/hero-township.jpg", caption: "Gated Boulevard & Sahyadri Foothill Connectivity" },
    ],
  };

  // Master layout zones tailored by asset class
  const zones =
    p.id === "krisala-hiranandani-nagpur-township"
      ? [
          { id: "z1", name: "Championship Golf Course", pct: "20%", desc: "Signature 16–20 acre golf-themed fairway & green ecological spine.", x: 85, y: 95, w: 255, h: 125, color: "#5da678" },
          { id: "z2", name: "Grand Clubhouses (42K sq. ft.)", pct: "10%", desc: "Approx. 42,000 sq. ft. multi-club leisure, wellness, dining & sports core.", x: 370, y: 115, w: 145, h: 105, color: "#5a9bd5" },
          { id: "z3", name: "Neoclassical Villa Precinct", pct: "24%", desc: "Ultra-luxury 3 & 4 BHK independent villas & townhouses (2,200–3,500+ sq. ft.).", x: 540, y: 95, w: 135, h: 135, color: "#c4952d" },
          { id: "z4", name: "Bid Borgaon Lakefront", pct: "16%", desc: "Scenic waterfront promenade overlooking Bid Borgaon Dam.", x: 85, y: 255, w: 255, h: 90, color: "#5a9bd5" },
          { id: "z5", name: "Custom Residential Plots", pct: "30%", desc: "Premium custom land parcels (1,200–2,400+ sq. ft.) with underground utilities.", x: 370, y: 250, w: 305, h: 95, color: "#b58d46" },
        ]
      : p.category === "Plotted"
      ? [
          { id: "z1", name: "Astra Plots", pct: "24%", desc: "Boutique eastern garden villa plots near Club 41.", x: 95, y: 120, w: 165, h: 95, color: "#c4952d" },
          { id: "z2", name: "Club 41 Pavilion", pct: "12%", desc: "Bali-inspired tropical clubhouse, pool & wellness deck.", x: 300, y: 140, w: 150, h: 90, color: "#5a9bd5" },
          { id: "z3", name: "Majesta Estate", pct: "28%", desc: "Hill-facing signature large villa plots.", x: 485, y: 95, w: 175, h: 120, color: "#c4952d" },
          { id: "z4", name: "River Promenade", pct: "16%", desc: "Landscaped boardwalk, amphitheatre & jogging loop.", x: 110, y: 260, w: 280, h: 80, color: "#5da678" },
          { id: "z5", name: "Orbis & Nivara", pct: "20%", desc: "Quiet cul-de-sac family plots with avenue plantation.", x: 425, y: 250, w: 230, h: 100, color: "#b58d46" },
        ]
      : p.category === "Commercial"
      ? [
          { id: "z1", name: "High-Street Retail", pct: "30%", desc: "Double-height glass showrooms facing main road.", x: 85, y: 250, w: 360, h: 90, color: "#c4952d" },
          { id: "z2", name: "Arrival Plaza", pct: "18%", desc: "Pedestrian stone court, reflection pond & drop-off.", x: 475, y: 250, w: 185, h: 90, color: "#5da678" },
          { id: "z3", name: "Boutique Office Spine", pct: "34%", desc: "Column-free flexible floor plates & co-working core.", x: 85, y: 100, w: 360, h: 120, color: "#5a9bd5" },
          { id: "z4", name: "Sky Lounge & Terrace", pct: "18%", desc: "Executive cafe deck & breakout amphitheatre.", x: 475, y: 100, w: 185, h: 120, color: "#b58d46" },
        ]
      : [
          { id: "z1", name: "Residential Towers", pct: "32%", desc: "Vastu-harmonized high-rise wings with cross ventilation.", x: 95, y: 95, w: 215, h: 125, color: "#c4952d" },
          { id: "z2", name: "Central Clubhouse", pct: "15%", desc: "Infinity pool, indoor sports, gym & celebration hall.", x: 340, y: 120, w: 130, h: 110, color: "#5a9bd5" },
          { id: "z3", name: "Signature Wing", pct: "23%", desc: "Corner horizon-view residences with sky-decks.", x: 500, y: 95, w: 165, h: 130, color: "#c4952d" },
          { id: "z4", name: "Botanical Podium", pct: "20%", desc: "Vehicle-free greens, kids’ play lawn & reflexology path.", x: 95, y: 255, w: 375, h: 85, color: "#5da678" },
          { id: "z5", name: "Grand Arrival & Retail", pct: "10%", desc: "Double-height entry lobby & curated daily conveniences.", x: 500, y: 255, w: 165, h: 85, color: "#b58d46" },
        ];

  // Floor plan variants
  const plans =
    p.id === "krisala-hiranandani-nagpur-township"
      ? [
          { id: "fp1", label: "Custom Villa Plot", area: "1,200 – 2,400+ Sq. Ft.", dim: "40' × 60'", facing: "Golf / East Facing", type: "plot-lg" },
          { id: "fp2", label: "3 BHK Neoclassical Villa", area: "2,200+ Sq. Ft.", dim: "38' × 58'", facing: "Lakefront / Garden", type: "3bhk" },
          { id: "fp3", label: "4 BHK Golf-View Villa", area: "3,500+ Sq. Ft.", dim: "46' × 76'", facing: "Fairway Facing", type: "3bhk" },
        ]
      : p.category === "Plotted"
      ? [
          { id: "fp1", label: "Astra Plot", area: "1,850 Sq. Ft.", dim: "37' × 50'", facing: "East Facing", type: "plot" },
          { id: "fp2", label: "Majesta Villa Plot", area: "3,200 Sq. Ft.", dim: "50' × 64'", facing: "North-East", type: "plot-lg" },
          { id: "fp3", label: "Nivara Estate", area: "4,500 Sq. Ft.", dim: "60' × 75'", facing: "Valley Facing", type: "plot-lg" },
        ]
      : p.category === "Commercial"
      ? [
          { id: "fp1", label: "High-Street Retail", area: "680 Sq. Ft.", dim: "20' × 34'", facing: "Road Facing", type: "retail" },
          { id: "fp2", label: "Boutique Office", area: "1,150 Sq. Ft.", dim: "28' × 41'", facing: "Corner Plate", type: "office" },
          { id: "fp3", label: "Studio Suite", area: "420 Sq. Ft.", dim: "15' × 28'", facing: "Plaza View", type: "studio" },
        ]
      : [
          { id: "fp1", label: "2 BHK Smart", area: "785 Sq. Ft.", dim: "31' × 29'", facing: "East Facing", type: "2bhk" },
          { id: "fp2", label: "2.25 BHK + Alcove", area: "865 Sq. Ft.", dim: "34' × 30'", facing: "Garden View", type: "225bhk" },
          { id: "fp3", label: "3 BHK Signature", area: "1,180 Sq. Ft.", dim: "42' × 33'", facing: "North-East", type: "3bhk" },
        ];

  const amenities = [
    { group: "Wellness & Aquatics", items: ["Temperature-Controlled Infinity Pool", "Rooftop Yoga & Meditation Deck", "Reflexology Stone Pathway", "Open-Air Gymnasium & Zumba Lawn"] },
    { group: "Community & Leisure", items: ["Architectural Grand Clubhouse", "Co-Working Pods & Library Lounge", "Multipurpose Banquet & Amphitheatre", "Dedicated Children’s Discovery Zone"] },
    { group: "Sustainability & Tech", items: ["EV Charging Infrastructure", "Smart Digital Door & Access Control", "Rainwater Harvesting & STP", "Solar-Lit Landscaped Boulevards"] },
  ];

  return { rera, carpet, gallery: customGalleries[p.id] || galleryMap[p.category] || galleryMap.Residential, zones, plans, amenities };
}

/**
 * Generates a crisp CAD-style architectural SVG floor plan blueprint
 */
export function renderFloorPlanSVG(plan, projectName) {
  const roomRect = (x, y, w, h, label, dim, fill = "rgba(196,149,45,0.08)") => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#C4952D" stroke-width="1.4"/>
    <text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">${label}</text>
    <text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" fill="#E6C97A" font-family="JetBrains Mono, monospace" font-size="9">${dim}</text>`;

  let layout = "";
  if (plan.type === "2bhk" || plan.type === "225bhk") {
    const hasAlcove = plan.type === "225bhk";
    layout = `
      ${roomRect(90, 75, 195, 130, "LIVING & DINING", "16'0\" × 11'0\"")}
      ${roomRect(90, 205, 110, 95, "KITCHEN", "9'0\" × 8'0\"", "rgba(90,155,213,0.1)")}
      ${roomRect(200, 205, 85, 95, "BALCONY", "8'6\" × 5'0\"", "rgba(93,166,120,0.12)")}
      ${roomRect(285, 75, 165, 115, "MASTER BED", "13'0\" × 11'0\"")}
      ${roomRect(450, 75, 65, 65, "TOILET", "7'6\" × 5'0\"", "rgba(255,255,255,0.05)")}
      ${roomRect(285, 190, 145, 110, "BEDROOM 2", "11'0\" × 10'0\"")}
      ${hasAlcove ? roomRect(430, 190, 85, 110, "+0.25 NOOK", "7'0\" × 8'0\"", "rgba(196,149,45,0.22)") : roomRect(430, 190, 85, 110, "UTILITY", "5'6\" × 7'0\"", "rgba(255,255,255,0.04)")}
    `;
  } else if (plan.type === "3bhk") {
    layout = `
      ${roomRect(60, 70, 205, 135, "LIVING & DINING", "19'0\" × 12'0\"")}
      ${roomRect(60, 205, 120, 100, "KITCHEN", "10'6\" × 8'6\"", "rgba(90,155,213,0.1)")}
      ${roomRect(180, 205, 85, 100, "SKY DECK", "11'0\" × 6'0\"", "rgba(93,166,120,0.14)")}
      ${roomRect(265, 70, 155, 115, "MASTER SUITE", "14'0\" × 11'6\"")}
      ${roomRect(420, 70, 130, 115, "BEDROOM 2", "12'0\" × 10'6\"")}
      ${roomRect(265, 185, 155, 120, "BEDROOM 3", "12'0\" × 10'0\"")}
      ${roomRect(420, 185, 130, 120, "STUDY / FOYER", "9'0\" × 8'0\"", "rgba(196,149,45,0.18)")}
    `;
  } else if (plan.type === "retail" || plan.type === "office" || plan.type === "studio") {
    layout = `
      ${roomRect(80, 75, 290, 155, plan.type === "retail" ? "SHOWROOM FLOOR" : plan.type === "office" ? "OPEN WORKSTUDIO" : "STUDIO SUITE", plan.dim)}
      ${roomRect(370, 75, 145, 155, plan.type === "retail" ? "DISPLAY BAY" : plan.type === "office" ? "EXEC CABIN" : "LOUNGE DECK", "12'0\" × 14'0\"", "rgba(90,155,213,0.1)")}
      ${roomRect(80, 230, 435, 70, "DOUBLE-HEIGHT GLASS FRONTAGE & PROMENADE", "FULL VISIBILITY", "rgba(93,166,120,0.12)")}
    `;
  } else {
    layout = `
      ${roomRect(95, 75, 410, 170, plan.label.toUpperCase() + " — BUILDABLE ZONE", plan.dim, "rgba(196,149,45,0.12)")}
      ${roomRect(95, 245, 210, 60, "PRIVATE GARDEN", "LANDSCAPED", "rgba(93,166,120,0.16)")}
      ${roomRect(305, 245, 200, 60, "DRIVEWAY & PORCH", "2-CAR BAY", "rgba(90,155,213,0.1)")}
    `;
  }

  return `
    <svg viewBox="0 0 600 365" class="blueprint-svg" role="img" aria-label="${plan.label} floor plan blueprint for ${projectName}">
      <defs>
        <pattern id="cadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(196,149,45,0.08)" stroke-width="0.7"/>
        </pattern>
      </defs>
      <rect width="600" height="365" fill="#0B0E14"/>
      <rect width="600" height="365" fill="url(#cadGrid)"/>
      <!-- Outer Dimension Guide -->
      <line x1="60" y1="45" x2="550" y2="45" stroke="rgba(196,149,45,0.45)" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="305" y="38" text-anchor="middle" fill="#C4952D" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.6">${plan.label.toUpperCase()} • ${plan.area} • ${plan.dim}</text>
      ${layout}
      <!-- Compass Rose -->
      <g transform="translate(555, 325)">
        <circle r="18" fill="rgba(10,12,15,0.8)" stroke="#C4952D" stroke-width="1"/>
        <path d="M 0 -13 L 4 0 L 0 4 L -4 0 Z" fill="#C4952D"/>
        <text y="-22" text-anchor="middle" fill="#E6C97A" font-family="JetBrains Mono, monospace" font-size="8">N</text>
      </g>
      <text x="60" y="340" fill="rgba(245,242,235,0.5)" font-family="JetBrains Mono, monospace" font-size="8">INDICATIVE ARCHITECTURAL SCHEMATIC • NOT TO SCALE • ${plan.facing.toUpperCase()}</text>
    </svg>`;
}
