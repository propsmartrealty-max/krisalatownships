/* ============================================================================
   KRISALA DEVELOPERS — INTERACTIVE PORTFOLIO CONTROLLER (ES MODULE)
   Zero-dependency HTML5 + Canvas + SVG + <dialog> architecture
   ============================================================================ */

import {
  BRAND_STATS,
  TOWNSHIP_PHASES,
  PROJECTS,
  CORRIDOR_NODES,
  TIMELINE,
  LEADERSHIP,
} from "./data.js";
import { getProjectBlueprintData, renderFloorPlanSVG } from "./blueprints.js";
import { initWebMCP } from "./webmcp.js";

const state = {
  category: "All",
  status: "All",
  corridor: "All",
  search: "",
  view: "grid",
  activePhaseId: "everlyn",
  activeCorridorId: "Tathawade",
};

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const statusClass = (status) => {
  const s = status.toLowerCase();
  if (s.includes("new launch")) return "status-new-launch";
  if (s.includes("sold")) return "status-sold-out";
  if (s.includes("completed")) return "status-completed";
  if (s.includes("upcoming")) return "status-upcoming";
  return "status-ongoing";
};

/* ---------- 1. PRELOADER ---------- */
function initPreloader() {
  const el = $("#preloader");
  window.addEventListener("load", () => {
    setTimeout(() => el?.classList.add("hidden"), 650);
  });
  setTimeout(() => el?.classList.add("hidden"), 2200);
}

/* ---------- 2. CUSTOM ARCHITECTURAL CURSOR ---------- */
function initCursor() {
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });

  const tick = () => {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(tick);
  };
  tick();

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .project-card, .c-node, .mp-node, input, select")) {
      ring.classList.add("active");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .project-card, .c-node, .mp-node, input, select")) {
      ring.classList.remove("active");
    }
  });
}

/* ---------- 3. HTML5 CANVAS ARCHITECTURAL BLUEPRINT (AUTO-PAUSES OFF-SCREEN) ---------- */
function initBlueprintCanvas() {
  const canvas = $("#blueprintCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");

  let w = 0, h = 0, motes = [], rafId = null, running = true;
  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    motes = Array.from({ length: 30 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.6,
    }));
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(196, 149, 45, 0.05)";
    ctx.lineWidth = 1;
    const step = 90;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += m.vx;
      m.y += m.vy;
      if (m.x < 0 || m.x > w) m.vx *= -1;
      if (m.y < 0 || m.y > h) m.vy *= -1;

      ctx.fillStyle = "rgba(230, 201, 122, 0.48)";
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < motes.length; j++) {
        const n = motes[j];
        const dist = Math.hypot(m.x - n.x, m.y - n.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(196, 149, 45, ${(1 - dist / 130) * 0.14})`;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  // Pause canvas loop automatically when hero scrolls off-screen
  const io = new IntersectionObserver((entries) => {
    const visible = entries[0].isIntersecting;
    if (visible && !running) {
      running = true;
      draw();
    } else if (!visible && running) {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    }
  });
  io.observe(canvas);
  draw();
}

/* ---------- 4. HEADER, SCROLL PROGRESS & REVEALS ---------- */
function initScrollChrome() {
  const header = $("#siteHeader");
  const bar = $("#scrollProgress");
  const navLinks = $$(".nav-links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);

  const onScroll = () => {
    const sy = window.scrollY;
    header.classList.toggle("scrolled", sy > 48);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${maxScroll > 0 ? (sy / maxScroll) * 100 : 0}%`;

    let activeId = "";
    sections.forEach((sec) => {
      if (sy >= sec.offsetTop - 220) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const toggle = $("#menuToggle");
  const list = $("#navLinks");
  toggle?.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      list.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Intersection Observer for reveals
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- 5. ANIMATED BRAND STATS ---------- */
function renderStats() {
  const grid = $("#statsGrid");
  grid.innerHTML = BRAND_STATS.map(
    (s, i) => `
    <div class="stat-item">
      <div class="stat-num" data-target="${s.value}" data-decimals="${s.decimals || 0}" data-suffix="${s.suffix}" id="statNum${i}">0${s.suffix}</div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-sub">${s.sub}</div>
    </div>`
  ).join("");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$(".stat-num").forEach((el) => {
          const target = parseFloat(el.dataset.target);
          const decimals = parseInt(el.dataset.decimals, 10);
          const suffix = el.dataset.suffix;
          const dur = 1400;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        io.disconnect();
      });
    },
    { threshold: 0.3 }
  );
  io.observe($("#statsStrip"));
}

/* ---------- 6. TOWNSHIP PHASE SWITCHER & SVG MASTER PLAN ---------- */
function renderTownship() {
  const tabsEl = $("#phaseTabs");
  const nodesEl = $("#mpNodes");
  const cardEl = $("#townshipCard");

  tabsEl.innerHTML = TOWNSHIP_PHASES.map(
    (p) => `
    <button type="button" class="phase-tab ${p.id === state.activePhaseId ? "active" : ""}" data-phase="${p.id}" role="tab" aria-selected="${p.id === state.activePhaseId}">
      <span class="pt-num">${p.phase}</span>
      <span class="pt-name">${p.name}</span>
    </button>`
  ).join("");

  nodesEl.innerHTML = TOWNSHIP_PHASES.map((p) => {
    const active = p.id === state.activePhaseId;
    return `
      <g class="mp-node ${active ? "active" : ""}" data-phase="${p.id}" transform="translate(${p.pos.cx}, ${p.pos.cy})">
        <circle class="pulse" r="14"></circle>
        <circle r="${active ? 11 : 7}" fill="${active ? "#c8a46b" : "#181c24"}" stroke="#c8a46b" stroke-width="2"></circle>
        <text y="${active ? -18 : -14}" text-anchor="middle" fill="${active ? "#e0c28f" : "#f5f2eb"}" font-family="Cormorant Garamond, serif" font-size="16" font-weight="600">${p.name}</text>
        <text y="${active ? 26 : 22}" text-anchor="middle" fill="rgba(200,164,107,0.85)" font-family="JetBrains Mono, monospace" font-size="8">${p.status.toUpperCase()}</text>
      </g>`;
  }).join("");

  const active = TOWNSHIP_PHASES.find((p) => p.id === state.activePhaseId) || TOWNSHIP_PHASES[0];
  cardEl.innerHTML = `
    <div class="township-card-media">
      <img src="${active.image}" onerror="this.onerror=null;this.src='${active.fallback || "assets/hero-township.jpg"}'" alt="${active.name} precinct at Krisala x Hiranandani Township" decoding="async">
      <span class="status-badge ${statusClass(active.status)}">${active.status}</span>
    </div>
    <div class="township-card-body">
      <div class="township-phase-sub">${active.phase} &bull; ${active.tagline}</div>
      <h3 class="township-phase-title">${active.name}</h3>
      <p class="township-desc">${active.description}</p>
      <div class="township-metrics">
        ${active.metrics.map((m) => `<div><div class="tm-k">${m.k}</div><div class="tm-v">${m.v}</div></div>`).join("")}
      </div>
      <div style="margin-top:24px; display:flex; gap:12px; flex-wrap:wrap;">
        <button type="button" class="btn btn-solid btn-sm" data-inquire-project="Krisala × Hiranandani — ${active.name}">Enquire for ${active.name}</button>
        <button type="button" class="btn btn-outline btn-sm" data-open-dossier="krisala-hiranandani-township">Township Dossier</button>
      </div>
    </div>`;

  $$("[data-phase]").forEach((el) =>
    el.addEventListener("click", () => {
      state.activePhaseId = el.dataset.phase;
      renderTownship();
    })
  );
  bindActionTriggers(cardEl);
}

/* ---------- 7. PORTFOLIO EXPLORER ---------- */
function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    if (state.category !== "All" && p.category !== state.category) return false;
    if (state.status !== "All" && p.status !== state.status) return false;
    if (state.corridor !== "All" && p.corridor !== state.corridor) return false;
    if (q) {
      const hay = `${p.name} ${p.series} ${p.location} ${p.configs} ${p.category} ${p.corridor} ${p.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProjects() {
  const grid = $("#projectsGrid");
  const countEl = $("#projectCount");
  const summaryEl = $("#activeFilterSummary");
  const resetBtn = $("#resetFiltersBtn");

  const filtered = getFilteredProjects();
  countEl.textContent = filtered.length;
  grid.classList.toggle("list-view", state.view === "list");

  const parts = [];
  if (state.category !== "All") parts.push(state.category);
  if (state.status !== "All") parts.push(state.status);
  if (state.corridor !== "All") parts.push(state.corridor);
  if (state.search.trim()) parts.push(`"${state.search.trim()}"`);

  summaryEl.textContent = parts.length
    ? `Filtered by: ${parts.join(" • ")}`
    : "Showing entire Krisala Developers collection";
  resetBtn.classList.toggle("visible", parts.length > 0);

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No matching projects found</h3>
        <p style="color:var(--ink-dark-muted); margin-top:8px;">Try clearing one of the filters or searching a different locality.</p>
        <button type="button" class="btn btn-dark btn-sm" style="margin-top:20px;" id="emptyReset">Show All ${PROJECTS.length} Projects</button>
      </div>`;
    $("#emptyReset")?.addEventListener("click", resetFilters);
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-open-dossier="${p.id}" tabindex="0" role="button" aria-label="Open dossier for ${p.name}">
        <div class="pc-media">
          <img src="${p.image}" onerror="this.onerror=null;this.src='${p.fallback || "assets/aventis-luxovert.jpg"}'" alt="${p.name} — ${p.location}" loading="lazy" decoding="async" width="800" height="500">
          <span class="status-badge ${statusClass(p.status)}">${p.status}</span>
          <span class="pc-index">${p.index}</span>
        </div>
        <div class="pc-body">
          <div>
            <div class="pc-meta">
              <span>${p.category}</span>
              <span>${p.corridor}</span>
            </div>
            <h3 class="pc-title">${p.name}</h3>
            <div class="pc-location">${p.location}</div>
          </div>
          <p class="pc-tagline">${p.tagline}</p>
          <div class="pc-footer">
            <span class="pc-config">${p.configs}</span>
            <a href="projects/${p.id}/index.html" class="pc-arrow" onclick="event.stopPropagation()" aria-label="Open full SEO page for ${p.name}">Full Page &rarr;</a>
          </div>
        </div>
      </article>`
    )
    .join("");

  $$("[data-open-dossier]", grid).forEach((card) => {
    card.addEventListener("click", () => openDossier(card.dataset.openDossier));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDossier(card.dataset.openDossier);
      }
    });
  });
}

function resetFilters() {
  state.category = "All";
  state.status = "All";
  state.corridor = "All";
  state.search = "";
  $("#statusFilter").value = "All";
  $("#corridorFilter").value = "All";
  $("#searchInput").value = "";
  $$(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === "All"));
  renderProjects();
}

function initFilters() {
  $$(".cat-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      $$(".cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    })
  );
  $("#statusFilter").addEventListener("change", (e) => {
    state.status = e.target.value;
    renderProjects();
  });
  $("#corridorFilter").addEventListener("change", (e) => {
    state.corridor = e.target.value;
    renderProjects();
  });
  let searchTimer;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.search = e.target.value;
      renderProjects();
    }, 120);
  });
  $("#viewGridBtn").addEventListener("click", () => {
    state.view = "grid";
    $("#viewGridBtn").classList.add("active");
    $("#viewListBtn").classList.remove("active");
    renderProjects();
  });
  $("#viewListBtn").addEventListener("click", () => {
    state.view = "list";
    $("#viewListBtn").classList.add("active");
    $("#viewGridBtn").classList.remove("active");
    renderProjects();
  });
  $("#resetFiltersBtn").addEventListener("click", resetFilters);

  // Footer shortcut links
  $$("[data-footer-cat]").forEach((btn) =>
    btn.addEventListener("click", () => {
      resetFilters();
      state.category = btn.dataset.footerCat;
      $$(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === state.category));
      renderProjects();
      $("#portfolio").scrollIntoView({ behavior: "smooth" });
    })
  );
}

/* ---------- 8. INTERACTIVE CORRIDOR MAP ---------- */
function renderCorridorMap() {
  const nodesEl = $("#corridorNodes");
  const infoEl = $("#corridorInfoCard");

  nodesEl.innerHTML = CORRIDOR_NODES.map((n) => {
    const active = n.id === state.activeCorridorId;
    const count = PROJECTS.filter((p) => p.corridor === n.id).length;
    const labelOffset = n.x > 700 ? -18 : 0;
    const anchor = n.x > 700 ? "end" : "middle";
    return `
      <g class="c-node ${active ? "active" : ""}" data-corridor="${n.id}" transform="translate(${n.x}, ${n.y})">
        <circle class="outer" r="${active ? 16 : 11}"></circle>
        <circle class="inner" r="4"></circle>
        <text x="${labelOffset}" y="-20" text-anchor="${anchor}">${n.label}</text>
        <text class="sub" x="${labelOffset}" y="26" text-anchor="${anchor}">${count} ${count === 1 ? "PROJECT" : "PROJECTS"}</text>
      </g>`;
  }).join("");

  const activeNode = CORRIDOR_NODES.find((n) => n.id === state.activeCorridorId) || CORRIDOR_NODES[0];
  const nodeProjects = PROJECTS.filter((p) => p.corridor === activeNode.id);

  infoEl.innerHTML = `
    <div class="ci-label">Selected Micro-Market</div>
    <h3 class="ci-title">${activeNode.label}</h3>
    <p style="font-size:0.88rem; color:var(--ink-light-muted); margin-top:6px;">${activeNode.sub} &bull; ${nodeProjects.length} ${nodeProjects.length === 1 ? "landmark" : "landmarks"} in portfolio</p>
    <div class="ci-projects">
      ${nodeProjects
        .map(
          (p) => `
        <button type="button" class="ci-proj-btn" data-open-dossier="${p.id}">
          <span>${p.name}</span>
          <span class="meta">${p.status} &rarr;</span>
        </button>`
        )
        .join("")}
    </div>
    <button type="button" class="btn btn-outline btn-sm" style="margin-top:22px; width:100%;" id="filterByCorridorBtn">
      Filter Portfolio to ${activeNode.label}
    </button>`;

  $$("[data-corridor]", nodesEl).forEach((el) =>
    el.addEventListener("click", () => {
      state.activeCorridorId = el.dataset.corridor;
      renderCorridorMap();
    })
  );
  $("#filterByCorridorBtn")?.addEventListener("click", () => {
    resetFilters();
    state.corridor = activeNode.id;
    $("#corridorFilter").value = activeNode.id;
    renderProjects();
    $("#portfolio").scrollIntoView({ behavior: "smooth" });
  });
  bindActionTriggers(infoEl);
}

/* ---------- 9. TIMELINE & LEADERSHIP ---------- */
function renderTimeline() {
  $("#timelineList").innerHTML = TIMELINE.map(
    (t) => `
    <div class="timeline-row">
      <div class="tl-year">${t.year}</div>
      <div class="tl-title">${t.title}</div>
      <p class="tl-text">${t.text}</p>
    </div>`
  ).join("");
}

function renderLeadership() {
  $("#leadershipGrid").innerHTML = LEADERSHIP.map(
    (l) => `
    <article class="leader-card">
      <div class="leader-monogram">${l.monogram}</div>
      <div>
        <div class="leader-role">${l.role}</div>
        <h3 class="leader-name">${l.name}</h3>
      </div>
      <p class="leader-bio">${l.bio}</p>
    </article>`
  ).join("");
}

/* ---------- 10. 5-TAB ARCHITECTURAL PROJECT DOSSIER <dialog> ---------- */
function openDossier(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;

  const bp = getProjectBlueprintData(p);
  let activeGalleryIdx = 0;
  let activeZone = bp.zones[0];
  let activePlan = bp.plans[0];

  const dialog = $("#dossierDialog");
  const content = $("#dossierContent");

  content.innerHTML = `
    <div class="dossier-hero">
      <img src="${p.image}" onerror="this.onerror=null;this.src='${p.fallback || "assets/hero-township.jpg"}'" alt="${p.name} architectural showcase" decoding="async">
      <div class="dossier-hero-overlay">
        <span class="status-badge ${statusClass(p.status)}" style="align-self:flex-start; margin-bottom:12px;">${p.status} &bull; ${bp.rera}</span>
        <h2 id="dossierTitle" style="font-family:var(--font-display); font-size:clamp(2.1rem, 4.4vw, 3.2rem); line-height:1.05;">${p.name}</h2>
        <p style="font-size:0.9rem; color:var(--gold-light); margin-top:4px;">${p.location} &bull; ${bp.carpet}</p>
      </div>
    </div>

    <div class="dossier-tabs" role="tablist" aria-label="Project Dossier Sections">
      <button type="button" class="d-tab active" data-dtab="overview" role="tab">Overview</button>
      <button type="button" class="d-tab" data-dtab="gallery" role="tab">Gallery (${bp.gallery.length})</button>
      <button type="button" class="d-tab" data-dtab="masterplan" role="tab">Master Layout</button>
      <button type="button" class="d-tab" data-dtab="floorplans" role="tab">Floor Plans (${bp.plans.length})</button>
      <button type="button" class="d-tab" data-dtab="amenities" role="tab">Amenities</button>
    </div>

    <div class="dossier-body">
      <!-- TAB 1: OVERVIEW -->
      <div class="dossier-pane active" data-dpane="overview">
        <div class="dossier-specs">
          <div><div class="ds-k">Typology</div><div class="ds-v">${p.category}</div></div>
          <div><div class="ds-k">Carpet Range</div><div class="ds-v">${bp.carpet}</div></div>
          <div><div class="ds-k">Scale / USP</div><div class="ds-v">${p.scale}</div></div>
          <div><div class="ds-k">Registration</div><div class="ds-v" style="font-size:0.78rem;">${bp.rera}</div></div>
        </div>

        <div class="dossier-columns">
          <div>
            <div class="eyebrow" style="margin-bottom:10px;">Architectural Narrative</div>
            <p style="font-size:0.96rem; color:rgba(245,242,235,0.86); line-height:1.7;">${p.description}</p>
            <div class="eyebrow" style="margin-top:26px; margin-bottom:6px;">Key Highlights</div>
            <ul class="dossier-highlights">
              ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <div style="margin-top:28px; display:flex; gap:14px; flex-wrap:wrap;">
              <button type="button" class="btn btn-solid" id="dossierInquireBtn">Schedule Private Visit &rarr;</button>
              <a href="projects/${p.id}/index.html" class="btn btn-outline">Open Full Project Page &rarr;</a>
              ${p.officialUrl ? `<a href="${p.officialUrl}" target="_blank" rel="noopener" class="btn btn-outline">Official krisala.com &nearr;</a>` : ``}
            </div>
          </div>

          <div>
            <div class="eyebrow" style="margin-bottom:8px;">Connectivity</div>
            <div class="connectivity-list">
              ${p.connectivity.map((c) => `<div class="conn-item"><span>${c.place}</span><span class="conn-time">${c.time}</span></div>`).join("")}
            </div>
            <div class="emi-box">
              <div class="emi-title">Indicative EMI Estimator</div>
              <div class="emi-row">
                <label>Loan Amount <span id="emiAmtLabel">₹ 95 Lakh</span></label>
                <input type="range" id="emiAmount" min="35" max="400" step="5" value="95">
              </div>
              <div class="emi-row">
                <label>Tenure <span id="emiTenureLabel">20 Years</span></label>
                <input type="range" id="emiTenure" min="5" max="30" step="1" value="20">
              </div>
              <div class="emi-result">
                <span style="font-size:0.74rem; color:var(--ink-light-muted);">Est. Monthly @ 8.5%</span>
                <strong id="emiOutput">₹ 82,443</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 2: GALLERY -->
      <div class="dossier-pane" data-dpane="gallery">
        <div class="gallery-stage">
          <img id="galleryMainImg" src="${bp.gallery[0].src}" onerror="this.onerror=null;this.src='${bp.gallery[0].fallback || "assets/hero-township.jpg"}'" alt="${bp.gallery[0].caption}" decoding="async">
          <div class="gallery-caption" id="galleryCaption">${bp.gallery[0].caption}</div>
        </div>
        <div class="gallery-thumbs" id="galleryThumbs">
          ${bp.gallery.map((g, idx) => `
            <button type="button" class="g-thumb ${idx === 0 ? "active" : ""}" data-gidx="${idx}" aria-label="View image ${idx + 1}">
              <img src="${g.src}" onerror="this.onerror=null;this.src='${g.fallback || "assets/aventis-luxovert.jpg"}'" alt="${g.caption}" loading="lazy" decoding="async">
            </button>`).join("")}
        </div>
      </div>

      <!-- TAB 3: MASTER LAYOUT -->
      <div class="dossier-pane" data-dpane="masterplan">
        <svg viewBox="0 0 740 390" class="blueprint-svg" id="dossierMasterSvg" role="img" aria-label="Interactive master layout blueprint for ${p.name}">
          <defs>
            <pattern id="mpCadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(196,149,45,0.07)" stroke-width="0.7"/>
            </pattern>
          </defs>
          <rect width="740" height="390" fill="#0B0E14"/>
          <rect width="740" height="390" fill="url(#mpCadGrid)"/>
          <rect x="65" y="65" width="620" height="305" fill="none" stroke="rgba(196,149,45,0.3)" stroke-width="1.2" stroke-dasharray="6 4"/>
          <text x="80" y="48" fill="#C4952D" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="1.6">${p.name.toUpperCase()} — SCHEMATIC MASTER LAYOUT (CLICK ANY ZONE)</text>
          ${bp.zones.map((z) => `
            <g class="mp-zone-block" data-zone="${z.id}" style="cursor:pointer;">
              <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="${z.color}" fill-opacity="${z.id === activeZone.id ? 0.28 : 0.12}" stroke="${z.color}" stroke-width="${z.id === activeZone.id ? 2.2 : 1.2}"/>
              <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 - 4}" text-anchor="middle" fill="#F5F2EB" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">${z.name}</text>
              <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 13}" text-anchor="middle" fill="#E6C97A" font-family="JetBrains Mono, monospace" font-size="10">${z.pct} SHARE</text>
            </g>`).join("")}
        </svg>
        <div class="zone-detail-bar" id="zoneDetailBar">
          <div>
            <div class="ds-k">${activeZone.pct} Site Allocation</div>
            <div style="font-family:var(--font-display); font-size:1.55rem; color:var(--ink-light);">${activeZone.name}</div>
            <p style="font-size:0.86rem; color:var(--ink-light-muted);">${activeZone.desc}</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="zoneInquireBtn">Request Official Site Map</button>
        </div>
      </div>

      <!-- TAB 4: FLOOR PLANS -->
      <div class="dossier-pane" data-dpane="floorplans">
        <div class="plan-switcher" id="planSwitcher">
          ${bp.plans.map((pl, idx) => `
            <button type="button" class="plan-btn ${idx === 0 ? "active" : ""}" data-planid="${pl.id}">
              ${pl.label} &bull; ${pl.area}
            </button>`).join("")}
        </div>
        <div id="floorPlanStage">${renderFloorPlanSVG(activePlan, p.name)}</div>
        <div class="zone-detail-bar">
          <div>
            <div class="ds-k" id="fpMetaLabel">${activePlan.facing} &bull; ${activePlan.dim}</div>
            <div style="font-family:var(--font-display); font-size:1.5rem;" id="fpTitleLabel">${activePlan.label} — ${activePlan.area}</div>
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Print Blueprint</button>
            <button type="button" class="btn btn-solid btn-sm" id="fpBrochureBtn">Get Full CAD Brochure</button>
          </div>
        </div>
      </div>

      <!-- TAB 5: AMENITIES -->
      <div class="dossier-pane" data-dpane="amenities">
        <div class="amenity-groups">
          ${bp.amenities.map((ag) => `
            <div class="amenity-col">
              <h4>${ag.group}</h4>
              <ul>${ag.items.map((it) => `<li>${it}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
      </div>
    </div>`;

  // Tab switching
  $$(".d-tab", content).forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.dtab;
      $$(".d-tab", content).forEach((t) => t.classList.toggle("active", t === tab));
      $$(".dossier-pane", content).forEach((pane) => pane.classList.toggle("active", pane.dataset.dpane === target));
    });
  });

  // Gallery thumbnails
  $$(".g-thumb", content).forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGalleryIdx = parseInt(btn.dataset.gidx, 10);
      const item = bp.gallery[activeGalleryIdx];
      $("#galleryMainImg", content).src = item.src;
      $("#galleryMainImg", content).alt = item.caption;
      $("#galleryCaption", content).textContent = item.caption;
      $$(".g-thumb", content).forEach((t) => t.classList.toggle("active", t === btn));
    });
  });

  // Master Layout zone click
  $$(".mp-zone-block", content).forEach((g) => {
    g.addEventListener("click", () => {
      const z = bp.zones.find((item) => item.id === g.dataset.zone);
      if (!z) return;
      activeZone = z;
      $$(".mp-zone-block rect", content).forEach((r) => {
        const isSel = r.parentElement.dataset.zone === z.id;
        r.setAttribute("fill-opacity", isSel ? "0.28" : "0.12");
        r.setAttribute("stroke-width", isSel ? "2.2" : "1.2");
      });
      $("#zoneDetailBar", content).innerHTML = `
        <div>
          <div class="ds-k">${z.pct} Site Allocation</div>
          <div style="font-family:var(--font-display); font-size:1.55rem; color:var(--ink-light);">${z.name}</div>
          <p style="font-size:0.86rem; color:var(--ink-light-muted);">${z.desc}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="zoneInquireBtn">Request Official Site Map</button>`;
      $("#zoneInquireBtn", content)?.addEventListener("click", () => {
        dialog.close();
        openInquiryDrawer(p.name);
      });
    });
  });

  // Floor Plan switcher
  $$(".plan-btn", content).forEach((btn) => {
    btn.addEventListener("click", () => {
      const pl = bp.plans.find((item) => item.id === btn.dataset.planid);
      if (!pl) return;
      activePlan = pl;
      $$(".plan-btn", content).forEach((b) => b.classList.toggle("active", b === btn));
      $("#floorPlanStage", content).innerHTML = renderFloorPlanSVG(pl, p.name);
      $("#fpMetaLabel", content).textContent = `${pl.facing} • ${pl.dim}`;
      $("#fpTitleLabel", content).textContent = `${pl.label} — ${pl.area}`;
    });
  });

  // Wire EMI calculator
  const calcEMI = () => {
    const P = parseFloat($("#emiAmount").value) * 100000;
    const years = parseInt($("#emiTenure").value, 10);
    const r = 8.5 / 12 / 100;
    const n = years * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    $("#emiAmtLabel").textContent = P >= 10000000 ? `₹ ${(P / 10000000).toFixed(2)} Cr` : `₹ ${Math.round(P / 100000)} Lakh`;
    $("#emiTenureLabel").textContent = `${years} Years`;
    $("#emiOutput").textContent = `₹ ${Math.round(emi).toLocaleString("en-IN")}`;
  };
  $("#emiAmount").addEventListener("input", calcEMI);
  $("#emiTenure").addEventListener("input", calcEMI);
  calcEMI();

  const wireInquire = (sel) =>
    $(sel, content)?.addEventListener("click", () => {
      dialog.close();
      openInquiryDrawer(p.name);
    });
  wireInquire("#dossierInquireBtn");
  wireInquire("#zoneInquireBtn");
  wireInquire("#fpBrochureBtn");

  $("#dossierCopyBtn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    navigator.clipboard?.writeText(`${window.location.href.split("#")[0]}#${p.id}`).catch(() => {});
    btn.textContent = "Link Copied";
    setTimeout(() => (btn.textContent = "Share Link"), 1800);
  });

  dialog.showModal();
}

function initDossierDialog() {
  const dialog = $("#dossierDialog");
  $("#dossierClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* ---------- 11. PRIVATE CONSULTATION DRAWER ---------- */
function populateProjectSelect() {
  const select = $("#inqProject");
  select.innerHTML = [
    `<option value="General Portfolio Advisory">General Portfolio Advisory</option>`,
    ...PROJECTS.map((p) => `<option value="${p.name}">${p.name} (${p.corridor})</option>`),
  ].join("");
}

function openInquiryDrawer(projectName = "") {
  const select = $("#inqProject");
  if (projectName) {
    let found = [...select.options].some((o) => o.value === projectName);
    if (!found) {
      const opt = new Option(projectName, projectName);
      select.add(opt, 1);
    }
    select.value = projectName;
  }
  $("#inquiryForm").style.display = "block";
  $("#formConfirm").classList.remove("show");
  $("#drawerBackdrop").classList.add("open");
  $("#drawerPanel").classList.add("open");
}

function closeInquiryDrawer() {
  $("#drawerBackdrop").classList.remove("open");
  $("#drawerPanel").classList.remove("open");
}

function initDrawer() {
  populateProjectSelect();
  $("#openInquiryNav").addEventListener("click", () => openInquiryDrawer());
  $("#openInquiryFooter").addEventListener("click", () => openInquiryDrawer());
  $("#drawerClose").addEventListener("click", closeInquiryDrawer);
  $("#drawerBackdrop").addEventListener("click", closeInquiryDrawer);
  $("#confirmDoneBtn").addEventListener("click", closeInquiryDrawer);

  $("#inquiryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    const origText = btn?.textContent || "Request Private Callback";
    const name = $("#inqName").value.trim();
    const phone = $("#inqPhone").value.trim();
    const email = $("#inqEmail").value.trim();
    const project = $("#inqProject").value;
    const visitMode = $("#inqSlot").value;

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Submitting…";
    }

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project, name, phone, email, visitMode, sourcePage: window.location.pathname }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Request failed");

      form.style.display = "none";
      const refText = data.leadId ? ` (Ref #${data.leadId})` : "";
      $("#confirmMessage").textContent = `Thank you, ${name}. Your ${visitMode.toLowerCase()} request for ${project} has been registered${refText}. Our advisory desk will contact you shortly.`;
      $("#formConfirm").classList.add("show");
      form.reset();
    } catch (err) {
      alert(err.message || "Could not submit request. Please call +91 91721 74141.");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = origText;
      }
    }
  });
}

function bindActionTriggers(root = document) {
  $$("[data-open-dossier]", root).forEach((el) =>
    el.addEventListener("click", () => openDossier(el.dataset.openDossier))
  );
  $$("[data-inquire-project]", root).forEach((el) =>
    el.addEventListener("click", () => openInquiryDrawer(el.dataset.inquireProject))
  );
}

/* ---------- BOOT ---------- */
initPreloader();
initCursor();
initBlueprintCanvas();
initScrollChrome();
renderStats();
renderTownship();
initFilters();
renderProjects();
renderCorridorMap();
renderTimeline();
renderLeadership();
initDossierDialog();
initDrawer();
initWebMCP({
  applyFilters: ({ category, status, corridor, search } = {}) => {
    if (category) {
      state.category = category;
      $$(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === category));
    }
    if (status) {
      state.status = status;
      const el = $("#statusFilter");
      if (el) el.value = status;
    }
    if (corridor) {
      state.corridor = corridor;
      const el = $("#corridorFilter");
      if (el) el.value = corridor;
    }
    if (typeof search === "string") {
      state.search = search;
      const el = $("#searchInput");
      if (el) el.value = search;
    }
    renderProjects();
    return getFilteredProjects().length;
  },
});
