/* ============================================================================
   KRISALA TOWNSHIPS — CONTEXT-AWARE WHATSAPP ENQUIRY HELPER
   Target: +91 77440 09295 (https://wa.me/917744009295)
   Builds hardened, URL-encoded prefilled messages reflecting the exact
   project, corridor, guide, or page URL the visitor is viewing.
   ============================================================================ */

(function () {
  const WA_NUMBER = "917744009295";
  const MAX_LEN = 700;

  function cleanText(s) {
    return String(s || "")
      .replace(/\s+/g, " ")
      .replace(/[^\x20-\x7E\u2013\u2014\u20B9\u00D7\u207A]/g, "")
      .trim();
  }

  function detectContext(el) {
    const dataProject = el && el.getAttribute("data-wa-project");
    const dataLocation = el && el.getAttribute("data-wa-location");
    const dataConfig = el && el.getAttribute("data-wa-config");

    const h1 = document.querySelector("h1");
    const pageTitle = dataProject || (h1 ? cleanText(h1.textContent) : cleanText(document.title.split("|")[0]));
    const url = window.location.href.split("#")[0];
    const path = window.location.pathname;

    let label = "Portfolio Enquiry";
    if (path.includes("/projects/") && path !== "/projects/" && path !== "/projects/index.html") {
      label = "Project Enquiry";
    } else if (path.includes("/locations/")) {
      label = "Corridor Enquiry";
    } else if (path.includes("/guides/")) {
      label = "Guide Enquiry";
    } else if (path.includes("/collections/")) {
      label = "Collection Enquiry";
    } else if (path.includes("/compare/")) {
      label = "Project Comparison Enquiry";
    } else if (path.includes("/emi-calculator/")) {
      label = "Cost Sheet & EMI Enquiry";
    }

    const lines = [
      `Hello, I am enquiring from krisalatownships.com (${label}).`,
      pageTitle ? `Page / Project: ${pageTitle}` : null,
      dataLocation ? `Location: ${cleanText(dataLocation)}` : null,
      dataConfig ? `Configurations: ${cleanText(dataConfig)}` : null,
      `Source URL: ${url}`,
      `Please share the indicative brochure, floor plans, pricing & site visit availability.`,
    ].filter(Boolean);

    return lines.join("\n").slice(0, MAX_LEN);
  }

  function buildUrl(el) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(detectContext(el))}`;
  }

  function hydrateLinks() {
    document.querySelectorAll("a[data-wa-enquiry]").forEach((a) => {
      a.setAttribute("href", buildUrl(a));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  function mountFloatingButton() {
    if (document.getElementById("wa-float-btn")) return;
    const btn = document.createElement("a");
    btn.id = "wa-float-btn";
    btn.href = buildUrl(null);
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("aria-label", "WhatsApp Enquiry (+91 77440 09295)");
    btn.setAttribute("title", "WhatsApp Enquiry — Prefilled for this page");
    btn.style.cssText = [
      "position:fixed",
      "right:20px",
      "bottom:20px",
      "z-index:9990",
      "display:inline-flex",
      "align-items:center",
      "gap:8px",
      "padding:12px 16px",
      "border-radius:999px",
      "background:#128c7e",
      "color:#ffffff",
      "font-family:'Plus Jakarta Sans',system-ui,sans-serif",
      "font-size:14px",
      "font-weight:600",
      "text-decoration:none",
      "box-shadow:0 10px 28px rgba(0,0,0,0.28)",
      "border:1px solid rgba(255,255,255,0.22)",
      "transition:transform .2s ease, background .2s ease",
    ].join(";");
    btn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38A9.86 9.86 0 0 1 2.16 11.9c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg>' +
      '<span>WhatsApp</span>';
    btn.addEventListener("mouseenter", () => {
      btn.style.background = "#0f766a";
      btn.style.transform = "translateY(-2px)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "#128c7e";
      btn.style.transform = "translateY(0)";
    });
    btn.addEventListener("click", () => {
      btn.href = buildUrl(null);
    });
    document.body.appendChild(btn);
  }

  function init() {
    hydrateLinks();
    mountFloatingButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
