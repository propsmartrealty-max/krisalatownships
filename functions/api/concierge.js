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
  const matches = (facts?.projects || [])
    .filter((p) =>
      [p.name, p.corridor, p.location, p.category, p.status, p.configurations]
        .join(" ")
        .toLowerCase()
        .includes(q.split(/\s+/)[0] || "")
    )
    .slice(0, 5);

  return json({
    ok: true,
    provider: "grounded-facts",
    answer: matches.length
      ? `Matching projects on krisalatownships.com: ${matches.map((p) => `${p.name} (${p.corridor}, ${p.status} — ${p.url})`).join("; ")}. For full details call/WhatsApp +91 77440 09295.`
      : "Explore all 26 standalone project entities at https://krisalatownships.com/projects/ or WhatsApp +91 77440 09295.",
    matches,
  });
}
