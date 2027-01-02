/* ============================================================================
   KRISALA TOWNSHIPS — AI PROPERTY CONCIERGE WIDGET
   Calls server-side POST /api/concierge (ZERO API keys in client JS).
   Grounded on /ai-facts.json across all 26 projects, Nagpur Golf Township,
   floor plans, connectivity & MahaRERA guidance.
   ============================================================================ */

(function () {
  if (document.getElementById("kt-ai-btn")) return;

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function linkify(text) {
    return escapeHtml(text).replace(
      /(https:\/\/[^\s)]+)/g,
      (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer" style="color:#8c6818;text-decoration:underline;word-break:break-word;">${u}</a>`
    );
  }

  function mount() {
    const btn = document.createElement("button");
    btn.id = "kt-ai-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Ask AI Property Concierge");
    btn.style.cssText = [
      "position:fixed",
      "right:20px",
      "bottom:74px",
      "z-index:9991",
      "display:inline-flex",
      "align-items:center",
      "gap:8px",
      "padding:10px 16px",
      "border-radius:999px",
      "background:#151310",
      "color:#f5ecd8",
      "font-family:'Plus Jakarta Sans',system-ui,sans-serif",
      "font-size:13px",
      "font-weight:600",
      "cursor:pointer",
      "border:1px solid rgba(212,167,74,0.65)",
      "box-shadow:0 10px 26px rgba(0,0,0,0.3)",
    ].join(";");
    btn.innerHTML =
      '<span style="color:#d4a74a;font-size:15px;" aria-hidden="true">&#10022;</span><span>Ask AI</span>';

    const panel = document.createElement("div");
    panel.id = "kt-ai-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "AI Property Concierge");
    panel.style.cssText = [
      "position:fixed",
      "right:20px",
      "bottom:124px",
      "z-index:9992",
      "width:min(360px,calc(100vw - 32px))",
      "max-height:70vh",
      "display:none",
      "flex-direction:column",
      "background:#fffdf9",
      "color:#1f1b16",
      "border:1px solid #d9cbb3",
      "border-radius:14px",
      "box-shadow:0 20px 50px rgba(0,0,0,0.28)",
      "font-family:'Plus Jakarta Sans',system-ui,sans-serif",
      "overflow:hidden",
    ].join(";");

    panel.innerHTML = `
      <div style="background:#151310;color:#f5ecd8;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:14px;font-weight:700;">AI Property Concierge</div>
          <div style="font-size:11px;color:#d4c7ae;">26 Projects &bull; Nagpur &bull; Floor Plans &bull; MahaRERA</div>
        </div>
        <button id="kt-ai-close" type="button" aria-label="Close" style="background:none;border:none;color:#f5ecd8;font-size:20px;cursor:pointer;line-height:1;">&times;</button>
      </div>
      <div id="kt-ai-log" style="padding:14px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px;font-size:13px;line-height:1.5;">
        <div style="background:#f6f0e4;padding:10px 12px;border-radius:10px;">
          Ask about any of the 26 projects, the Nagpur Golf Township, configurations, connectivity, or MahaRERA verification.
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="kt-ai-q" data-q="Tell me about Krisala Hiranandani Nagpur Golf Township" style="font-size:11px;padding:6px 10px;border-radius:999px;border:1px solid #d9cbb3;background:#fff;cursor:pointer;color:#4a3d28;">Nagpur Golf Township</button>
          <button type="button" class="kt-ai-q" data-q="Which projects are in Tathawade and Wakad?" style="font-size:11px;padding:6px 10px;border-radius:999px;border:1px solid #d9cbb3;background:#fff;cursor:pointer;color:#4a3d28;">Tathawade &amp; Wakad</button>
          <button type="button" class="kt-ai-q" data-q="How do I verify MahaRERA registration?" style="font-size:11px;padding:6px 10px;border-radius:999px;border:1px solid #d9cbb3;background:#fff;cursor:pointer;color:#4a3d28;">MahaRERA guide</button>
        </div>
      </div>
      <form id="kt-ai-form" style="padding:10px;border-top:1px solid #e8dfd0;display:flex;gap:8px;background:#fff;">
        <input id="kt-ai-input" type="text" placeholder="Ask about a project, location, RERA..." required maxlength="500" style="flex:1;padding:9px 11px;border:1px solid #d7cbb8;border-radius:8px;font:inherit;font-size:13px;">
        <button type="submit" style="padding:9px 14px;border:none;border-radius:8px;background:#8c6818;color:#fff;font-weight:600;cursor:pointer;font-size:13px;">Ask</button>
      </form>
      <div style="padding:6px 12px;font-size:10px;color:#6e6356;background:#faf5ec;text-align:center;border-top:1px solid #eee5d6;">
        Informational AI &bull; Verify MahaRERA at maharera.mahaonline.gov.in &bull; Call <a href="tel:+917744009295" style="color:#8c6818;">+91 77440 09295</a>
      </div>
    `;

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    const log = panel.querySelector("#kt-ai-log");
    const form = panel.querySelector("#kt-ai-form");
    const input = panel.querySelector("#kt-ai-input");

    function addBubble(html, isUser) {
      const div = document.createElement("div");
      div.style.cssText = isUser
        ? "align-self:flex-end;background:#151310;color:#f5ecd8;padding:8px 12px;border-radius:10px 10px 2px 10px;max-width:86%;"
        : "align-self:flex-start;background:#f6f0e4;color:#1f1b16;padding:10px 12px;border-radius:10px 10px 10px 2px;max-width:94%;white-space:pre-line;";
      div.innerHTML = html;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
      return div;
    }

    async function ask(question) {
      addBubble(escapeHtml(question), true);
      const pending = addBubble("Thinking...", false);
      try {
        const res = await fetch("/api/concierge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question }),
        });
        const data = await res.json();
        if (data && data.ok && data.answer) {
          pending.innerHTML = linkify(data.answer);
        } else {
          pending.textContent = "Sorry, I couldn't answer right now. Call or WhatsApp +91 77440 09295.";
        }
      } catch {
        pending.textContent = "Network error. Please try again or WhatsApp +91 77440 09295.";
      }
      log.scrollTop = log.scrollHeight;
    }

    btn.addEventListener("click", () => {
      panel.style.display = panel.style.display === "flex" ? "none" : "flex";
      if (panel.style.display === "flex") input.focus();
    });
    panel.querySelector("#kt-ai-close").addEventListener("click", () => {
      panel.style.display = "none";
    });
    panel.querySelectorAll(".kt-ai-q").forEach((qb) => {
      qb.addEventListener("click", () => ask(qb.getAttribute("data-q")));
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      ask(q);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
