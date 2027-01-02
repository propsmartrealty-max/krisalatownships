/* ============================================================================
   CLOUDFLARE PAGES MIDDLEWARE — MARKDOWN FOR AGENTS CONTENT NEGOTIATION
   Returns clean `text/markdown; charset=utf-8` when `Accept: text/markdown`
   is requested, while keeping HTML as the default for browsers.
   ============================================================================ */

export async function onRequest(context) {
  const { request, env, next } = context;
  const accept = (request.headers.get("accept") || "").toLowerCase();
  const url = new URL(request.url);
  const wantsMarkdown =
    accept.includes("text/markdown") || url.searchParams.get("format") === "markdown";

  const pathname = url.pathname;

  // Live Search for Agents: GET /.well-known/search?q=<term>
  if (pathname === "/.well-known/search" && request.method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const feedRes = await env.ASSETS.fetch(new Request(new URL("/projects-feed.json", url.origin).toString()));
    const feed = feedRes.ok ? await feedRes.json() : { items: [] };
    const matches = (feed.items || []).filter((item) => {
      if (!q || q === "about" || q === "all") return true;
      const hay = `${item.title} ${item.summary} ${item.content_text} ${(item.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
    if (accept.includes("application/json") && !accept.includes("text/markdown")) {
      return new Response(JSON.stringify({ query: q, count: matches.length, results: matches }, null, 2), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Accept-Query": "text/plain, application/json",
        },
      });
    }
    const mdLines = [
      `# Search results${q ? ` for "${q}"` : ""}`,
      "",
      matches.length
        ? matches.map((m) => `- **[${m.title}](${m.url})** — ${m.summary}`).join("\n")
        : "No matching projects found.",
      "",
    ];
    return new Response(mdLines.join("\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Accept-Query": "text/plain, application/json",
        "Vary": "Accept",
      },
    });
  }

  if (!wantsMarkdown || (request.method !== "GET" && request.method !== "HEAD")) {
    return next();
  }

  // Individual project page: /projects/<slug>/ or /projects/<slug>/index.html
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?(?:index\.html)?$/);
  if (projectMatch && projectMatch[1] !== "index.html") {
    const slug = projectMatch[1];
    const entityUrl = new URL(`/projects/${slug}/entity.json`, url.origin);
    const entityRes = await env.ASSETS.fetch(new Request(entityUrl.toString()));
    if (entityRes.ok) {
      const data = await entityRes.json();
      const graph = data["@graph"] || [];
      const proj = graph.find((n) => n["@type"] === "ApartmentComplex" || n["@type"] === "Place");
      const faqNode = graph.find((n) => n["@type"] === "FAQPage");
      if (proj) {
        const props = (proj.additionalProperty || [])
          .map((p) => `- **${p.name}:** ${p.value}`)
          .join("\n");
        const amenities = (proj.amenityFeature || [])
          .map((a) => `- ${a.name}`)
          .join("\n");
        const faqs = (faqNode?.mainEntity || [])
          .map((f) => `### ${f.name}\n\n${f.acceptedAnswer?.text || ""}`)
          .join("\n\n");

        const md = [
          `# ${proj.name}`,
          "",
          proj.description || "",
          "",
          "## Key Specifications",
          `- **Address:** ${proj.address?.streetAddress || ""}, ${proj.address?.addressLocality || ""}, Maharashtra, IN`,
          props,
          `- **Canonical URL:** https://krisalatownships.com/projects/${slug}/`,
          `- **Entity JSON-LD:** https://krisalatownships.com/projects/${slug}/entity.json`,
          `- **RSS Feed:** https://krisalatownships.com/projects/${slug}/feed.xml`,
          "",
          amenities ? `## Amenities\n\n${amenities}\n` : "",
          faqs ? `## Frequently Asked Questions\n\n${faqs}\n` : "",
        ]
          .filter(Boolean)
          .join("\n");

        return markdownResponse(md);
      }
    }
  }

  // Homepage (/) or Projects Hub (/projects/)
  if (pathname === "/" || pathname === "/index.html" || pathname === "/projects/" || pathname === "/projects/index.html") {
    const feedUrl = new URL("/projects-feed.json", url.origin);
    const feedRes = await env.ASSETS.fetch(new Request(feedUrl.toString()));
    if (feedRes.ok) {
      const feed = await feedRes.json();
      const lines = [
        "# Krisala Developers — Complete Architectural Portfolio (Pune & PCMC)",
        "",
        "Shaping West Pune's most admired residential, integrated township, commercial, and plotted communities.",
        "",
        "## Brand Snapshot",
        "- **Experience:** 15+ Years",
        "- **Delivered:** 21+ Projects (3.15M+ Sq. Ft.)",
        "- **Under Development:** 25M+ Sq. Ft.",
        "- **Homeowners:** 10,000+ Happy Families",
        "- **Headquarters:** Amar Business Zone, Baner, Pune – 411045",
        "- **Contact:** +91 77440 09295 | info@krisalatownships.com",
        "",
        `## All ${feed.items?.length || 25} Project Entities`,
        "",
      ];

      for (const item of feed.items || []) {
        const tags = (item.tags || []).join(" · ");
        lines.push(`### [${item.title}](${item.url})`);
        if (tags) lines.push(`*${tags}*`);
        lines.push("");
        lines.push(item.summary || item.content_text || "");
        if (item._krisala_entity) {
          lines.push(
            `- Entity: ${item._krisala_entity.json_ld} | RSS: ${item._krisala_entity.rss_feed}`
          );
        }
        lines.push("");
      }

      lines.push("## Machine-Readable Discovery");
      lines.push("- Sitemap: https://krisalatownships.com/sitemap.xml");
      lines.push("- Master RSS Feed: https://krisalatownships.com/feed.xml");
      lines.push("- JSON Feed v1.1: https://krisalatownships.com/projects-feed.json");
      lines.push("- API Catalog (RFC 9727): https://krisalatownships.com/.well-known/api-catalog");
      lines.push("- A2A Agent Card: https://krisalatownships.com/.well-known/agent-card.json");
      lines.push("");

      return markdownResponse(lines.join("\n"));
    }
  }

  return next();
}

function markdownResponse(body) {
  const approxTokens = Math.max(1, Math.round(body.length / 4));
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
      "x-markdown-tokens": String(approxTokens),
    },
  });
}
