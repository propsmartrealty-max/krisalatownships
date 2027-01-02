/* ============================================================================
   CLOUDFLARE PAGES FUNCTION — AI PROPERTY CONCIERGE (SERVER-SIDE ONLY)
   Endpoint: POST https://krisalatownships.com/api/concierge
   Reads GEMINI_API_KEY or OPENAI_API_KEY strictly from encrypted Cloudflare
   secrets (NEVER exposed in client JS or git). Grounds every answer on the
   live canonical fact sheet: https://krisalatownships.com/ai-facts.json
   ============================================================================ */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS },
  });

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  const question = String(body.question || "").trim().slice(0, 600);
  if (!question) {
    return json({ ok: false, error: "Please provide a question." }, 400);
  }

  // Load canonical fact sheet for zero-hallucination grounding
  let facts = null;
  try {
    const fr = await fetch("https://krisalatownships.com/ai-facts.json");
    if (fr.ok) facts = await fr.json();
  } catch {
    facts = null;
  }

  const systemPrompt = [
    "You are an informational real estate research assistant for krisalatownships.com (an independent portal, NOT the official developer website).",
    "Answer concisely using ONLY the verified project facts provided below. Never invent prices, availability, or MahaRERA numbers.",
    "Always remind buyers to verify phase-wise MahaRERA details on https://maharera.mahaonline.gov.in/.",
    "Contact for brochures/site visits: +91 77440 09295 or https://wa.me/917744009295.",
    facts ? `FACT SHEET:\n${JSON.stringify(facts)}` : "",
  ].join("\n\n");

  // 1. Prefer Gemini API (server-side secret)
  if (env.GEMINI_API_KEY) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nUSER QUESTION: ${question}` }] }],
          }),
        }
      );
      if (r.ok) {
        const d = await r.json();
        const answer = d?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (answer) return json({ ok: true, provider: "gemini", answer });
      }
    } catch {
      // fall through
    }
  }

  // 2. Fallback: OpenAI ChatGPT API (server-side secret)
  if (env.OPENAI_API_KEY) {
    try {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: question },
          ],
          max_tokens: 450,
        }),
      });
      if (r.ok) {
        const d = await r.json();
        const answer = d?.choices?.[0]?.message?.content || "";
        if (answer) return json({ ok: true, provider: "openai", answer });
      }
    } catch {
      // fall through
    }
  }

  // 3. Zero-key grounded fallback using canonical fact sheet
  const q = question.toLowerCase();
  const stop = new Set(["the","and","for","are","with","from","what","which","tell","about","show","how","does","this","that","near","in","of","to","is","on","a","i","me","my","you","do"]);
  const terms = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !stop.has(w));
  const scored = (facts?.projects || [])
    .map((p) => {
      const hay = [p.name, p.corridor, p.location, p.category, p.status, p.configurations, p.summary].join(" ").toLowerCase();
      const score = terms.reduce((s, t) => s + (hay.includes(t) ? 1 : 0), 0);
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.p);

  let answer;
  if (q.includes("rera") || q.includes("maharera")) {
    answer = "Every active/new-launch project page lists its MahaRERA/regulatory reference. Always verify phase-wise registrations independently on https://maharera.mahaonline.gov.in/. Read our 6-step guide: https://krisalatownships.com/guides/maharera-verification-checklist-pune/";
  } else if (q.includes("emi") || q.includes("stamp duty") || q.includes("loan")) {
    answer = "Model monthly EMI and Maharashtra stamp duty (7% male / 6% women concession) at https://krisalatownships.com/emi-calculator/ and read https://krisalatownships.com/guides/home-loan-emi-stamp-duty-guide-maharashtra-2027/";
  } else if (q.includes("compare")) {
    answer = "Compare any 3 projects side-by-side at https://krisalatownships.com/compare/ (e.g., North Hinjawadi vs. Nagpur Golf Township).";
  } else if (scored.length) {
    answer = `Here are the matching projects on krisalatownships.com:\n` +
      scored.map((p) => `• ${p.name} — ${p.corridor} (${p.status})\n  Configs: ${p.configurations}\n  ${p.url}`).join("\n") +
      `\n\nFor brochures, floor plans, or site visits, call/WhatsApp +91 77440 09295.`;
  } else {
    answer = "Explore all 26 standalone project entities at https://krisalatownships.com/projects/ or Nagpur Golf Township at https://krisalatownships.com/projects/krisala-hiranandani-nagpur-township/. For direct help, WhatsApp +91 77440 09295.";
  }

  return json({
    ok: true,
    provider: "grounded-facts",
    answer,
    matches: scored,
  });
}
