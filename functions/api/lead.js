/* ============================================================================
   CLOUDFLARE PAGES FUNCTION — REAL LEAD CAPTURE API (CLOUDFLARE D1)
   Endpoint: POST https://krisalatownships.com/api/lead
   Persists consultation & private site visit inquiries into env.DB (`leads`)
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
  if (!env.DB) {
    return json({ ok: false, error: "Lead storage is not bound." }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  const project = String(body.project || "General Portfolio Advisory").trim().slice(0, 160);
  const name = String(body.name || "").trim().slice(0, 120);
  const phone = String(body.phone || "").trim().slice(0, 40);
  const email = String(body.email || "").trim().slice(0, 160);
  const visitMode = String(body.visitMode || "Private Site Tour (In-Person)").trim().slice(0, 100);
  const sourcePage = String(body.sourcePage || request.headers.get("referer") || "/").trim().slice(0, 240);

  if (!name || !phone || !email || !email.includes("@")) {
    return json({ ok: false, error: "Please provide a valid name, phone number, and email address." }, 400);
  }

  try {
    const result = await env.DB.prepare(
      `INSERT INTO leads (project, name, phone, email, visit_mode, source_page)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(project, name, phone, email, visitMode, sourcePage)
      .run();

    return json({
      ok: true,
      leadId: result.meta?.last_row_id ?? null,
      message: "Your private consultation request has been saved.",
    }, 201);
  } catch (err) {
    return json({ ok: false, error: "Unable to save inquiry right now. Please call +91 91721 74141." }, 500);
  }
}
