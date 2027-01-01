/* ============================================================================
   CLOUDFLARE PAGES FUNCTION — LEAD CAPTURE (D1 BACKUP + EMAIL SENDING)
   Endpoint: POST https://krisalatownships.com/api/lead
   1. Stores every enquiry backup in Cloudflare D1 (`env.DB` -> `leads` table)
   2. Sends notification email to propsmartrealty@gmail.com via Cloudflare
      Email Sending binding (`env.EMAIL`) when configured
   ============================================================================ */

const RECIPIENT_EMAIL = "propsmartrealty@gmail.com";
const SENDER_EMAIL = "leads@krisalatownships.com";
const FALLBACK_PHONE = "+91 77440 09295";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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
  const visitMode = String(body.visitMode || body.source || "Website Enquiry").trim().slice(0, 100);
  const message = String(body.message || "").trim().slice(0, 1000);
  const sourcePage = String(body.sourcePage || request.headers.get("referer") || "/").trim().slice(0, 240);

  if (!name || !phone) {
    return json({ ok: false, error: "Please provide a valid name and phone number." }, 400);
  }
  if (email && !email.includes("@")) {
    return json({ ok: false, error: "Please provide a valid email address." }, 400);
  }

  // 1. Always persist enquiry backup in Cloudflare D1 first
  let leadId = null;
  try {
    const dbEmail = email || "not-provided";
    const dbMode = message ? `${visitMode} | ${message.slice(0, 80)}` : visitMode;
    const result = await env.DB.prepare(
      `INSERT INTO leads (project, name, phone, email, visit_mode, source_page)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(project, name, phone, dbEmail, dbMode, sourcePage)
      .run();
    leadId = result.meta?.last_row_id ?? null;
  } catch (err) {
    return json(
      { ok: false, error: `Unable to save inquiry right now. Please call ${FALLBACK_PHONE}.` },
      500
    );
  }

  // 2. Send email notification to propsmartrealty@gmail.com via Cloudflare Email Sending
  let emailSent = false;
  let emailStatus = "binding-not-configured";

  const recipient = env.LEADS_TO_EMAIL || RECIPIENT_EMAIL;
  const sender = env.LEADS_FROM_EMAIL || SENDER_EMAIL;

  if (env.EMAIL && typeof env.EMAIL.send === "function") {
    const subject = `[New Lead #${leadId ?? "NEW"}] ${project} — ${name} (${phone})`;
    const textLines = [
      "New Property Enquiry — krisalatownships.com",
      "-------------------------------------------",
      `Lead ID: ${leadId ?? "N/A"}`,
      `Project / Interest: ${project}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Mode / Source: ${visitMode}`,
      `Page: ${sourcePage}`,
      message ? `Message: ${message}` : null,
      `Timestamp (UTC): ${new Date().toISOString()}`,
    ].filter(Boolean);

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;color:#1f1b16;">
        <h2 style="margin:0 0 12px;color:#8c6818;">New Property Enquiry — krisalatownships.com</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Lead ID</td><td style="padding:8px;border:1px solid #e6dfd5;">#${esc(leadId ?? "N/A")}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Project</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(project)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(name)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #e6dfd5;"><a href="tel:${esc(phone)}">${esc(phone)}</a></td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(email || "Not provided")}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Mode / Source</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(visitMode)}</td></tr>
          <tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Page</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(sourcePage)}</td></tr>
          ${message ? `<tr><td style="padding:8px;border:1px solid #e6dfd5;font-weight:bold;">Message</td><td style="padding:8px;border:1px solid #e6dfd5;">${esc(message)}</td></tr>` : ""}
        </table>
        <p style="font-size:12px;color:#6b6258;margin-top:12px;">Backup saved in Cloudflare D1 database (leads table).</p>
      </div>
    `;

    try {
      const mailPayload = {
        to: recipient,
        from: { email: sender, name: "krisalatownships.com Leads" },
        subject,
        text: textLines.join("\n"),
        html,
        ...(email ? { replyTo: email } : {}),
      };
      await env.EMAIL.send(mailPayload);
      emailSent = true;
      emailStatus = "sent";
    } catch (err) {
      emailStatus = `send-error: ${err?.message || "unknown"}`;
    }
  }

  return json(
    {
      ok: true,
      leadId,
      backupStored: true,
      emailSent,
      emailStatus,
      message: "Your enquiry has been received and backed up securely.",
    },
    201
  );
}
