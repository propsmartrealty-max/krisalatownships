/* ============================================================================
   KRISALA DEVELOPERS — ADVANCED STREAMABLE HTTP MCP SERVER (CLOUDFLARE PAGES)
   Endpoint: POST https://krisalatownships.com/mcp
   Full MCP JSON-RPC 2.0: initialize, tools/list, tools/call (5 tools),
   resources/list, resources/read, prompts/list, prompts/get
   ============================================================================ */

const SERVER_INFO = {
  name: "krisala-developers-portfolio-mcp",
  version: "2.0.0",
};

const TOOLS = [
  {
    name: "list_projects",
    description:
      "List or filter all 26 Krisala Developers projects across Pune, PCMC & Nagpur by category, status, corridor, or keyword query.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", enum: ["All", "Township", "Residential", "Commercial", "Plotted"] },
        status: { type: "string", enum: ["All", "New Launch", "Ongoing", "Completed", "Sold Out"] },
        corridor: { type: "string", description: "e.g., Tathawade, Hinjawadi, Punawale, Wakad, Ravet, Balewadi, Mamurdi, Hadapsar, Vadgaon-Lonavala" },
        query: { type: "string" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_project",
    description:
      "Retrieve complete Schema.org JSON-LD entity data, MahaRERA specs, amenities, carpet range, and FAQs for a specific Krisala project.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Project slug (e.g., 'krisala-aventis', 'krisala-central-wakad')" },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "search_projects",
    description: "Full-text search across all 26 Krisala Developers projects across Pune, PCMC & Nagpur by name, location, tagline, or description.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" } },
      required: ["query"],
      additionalProperties: false,
    },
  },
  {
    name: "compare_projects",
    description: "Side-by-side comparison of 2 to 4 Krisala Developers projects (status, configs, carpet range, MahaRERA, address).",
    inputSchema: {
      type: "object",
      properties: {
        slugs: {
          type: "array",
          items: { type: "string" },
          minItems: 2,
          maxItems: 4,
          description: "Array of project slugs to compare",
        },
      },
      required: ["slugs"],
      additionalProperties: false,
    },
  },
  {
    name: "calculate_emi",
    description: "Compute monthly home loan EMI, total interest, and total payable amount in INR.",
    inputSchema: {
      type: "object",
      properties: {
        loanAmountInr: { type: "number", description: "Principal loan amount in INR (e.g., 9500000)" },
        annualRatePercent: { type: "number", description: "Annual interest rate percentage (default: 8.5)" },
        tenureYears: { type: "number", description: "Loan tenure in years (default: 20)" },
      },
      required: ["loanAmountInr"],
      additionalProperties: false,
    },
  },
];

const PROMPTS = [
  {
    name: "buyer_shortlist",
    description: "Generate a tailored shortlist of Krisala Developers projects for a Pune homebuyer or investor.",
    arguments: [
      { name: "corridor", description: "Preferred Pune locality (e.g., Tathawade, Hinjawadi, Wakad)", required: false },
      { name: "category", description: "Township, Residential, Commercial, or Plotted", required: false },
    ],
  },
  {
    name: "compare_flagships",
    description: "Compare Krisala × Hiranandani Township, Krisala Central Wakad, Krisala Aventis, and Krisala ZOY⁺.",
    arguments: [],
  },
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
};

const json = (payload, status = 200) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet() {
  return json({
    name: SERVER_INFO.name,
    version: SERVER_INFO.version,
    protocol: "MCP Streamable HTTP (JSON-RPC 2.0)",
    endpoint: "https://krisalatownships.com/mcp",
    serverCard: "https://krisalatownships.com/.well-known/mcp/server-card.json",
    tools: TOOLS.map((t) => t.name),
    prompts: PROMPTS.map((p) => p.name),
  });
}

async function fetchEntitySummary(env, origin, slug) {
  const safe = String(slug || "").replace(/[^a-z0-9-]/gi, "").toLowerCase();
  if (!safe) return null;
  const res = await env.ASSETS.fetch(new Request(`${origin}/projects/${safe}/entity.json`));
  if (!res.ok) return null;
  const data = await res.json();
  const node = (data["@graph"] || []).find((n) => n["@type"] === "ApartmentComplex" || n["@type"] === "Place");
  if (!node) return null;
  const props = Object.fromEntries((node.additionalProperty || []).map((p) => [p.name, p.value]));
  return {
    slug: safe,
    name: node.name,
    address: node.address?.streetAddress,
    corridor: node.address?.addressLocality,
    url: node.url,
    ...props,
  };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = new URL(request.url).origin;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }

  const { id = null, method, params = {} } = body || {};

  if (method === "initialize") {
    return json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-03-26",
        serverInfo: SERVER_INFO,
        capabilities: {
          tools: { listChanged: false },
          resources: { listChanged: false },
          prompts: { listChanged: false },
        },
      },
    });
  }

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === "ping") return json({ jsonrpc: "2.0", id, result: {} });
  if (method === "tools/list") return json({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  if (method === "prompts/list") return json({ jsonrpc: "2.0", id, result: { prompts: PROMPTS } });

  if (method === "prompts/get") {
    const name = params?.name;
    const args = params?.arguments || {};
    if (name === "buyer_shortlist") {
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          description: "Tailored Krisala Developers shortlist",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Use list_projects (corridor: ${args.corridor || "any"}, category: ${args.category || "All"}) and get_project to recommend the best Krisala Developers properties in Pune with MahaRERA IDs, carpet ranges, and canonical links.`,
              },
            },
          ],
        },
      });
    }
    if (name === "compare_flagships") {
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          description: "Flagship Krisala comparison",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Call compare_projects with slugs ["krisala-hiranandani-township", "krisala-central-wakad", "krisala-aventis", "krisala-zoy-plus"] and summarize the best fit for families vs investors.`,
              },
            },
          ],
        },
      });
    }
    return json({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown prompt: ${name}` } });
  }

  if (method === "resources/list") {
    return json({
      jsonrpc: "2.0",
      id,
      result: {
        resources: [
          { uri: "https://krisalatownships.com/projects-feed.json", name: "All 26 Krisala Projects (JSON Feed v1.1)", mimeType: "application/feed+json" },
          { uri: "https://krisalatownships.com/llms.txt", name: "Krisala Portfolio LLM Summary", mimeType: "text/plain" },
          { uri: "https://krisalatownships.com/llms-full.txt", name: "Krisala Full LLM Knowledge Base", mimeType: "text/plain" },
          { uri: "https://krisalatownships.com/sitemap.xml", name: "XML Sitemap (52 URLs)", mimeType: "application/xml" },
        ],
      },
    });
  }

  if (method === "resources/read") {
    const uri = params?.uri || "";
    try {
      const target = new URL(uri);
      if (target.hostname !== "krisalatownships.com") {
        return json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Only krisalatownships.com resources allowed" } });
      }
      const res = await env.ASSETS.fetch(new Request(`${origin}${target.pathname}`));
      if (!res.ok) return json({ jsonrpc: "2.0", id, error: { code: -32002, message: "Resource not found" } });
      const text = await res.text();
      return json({
        jsonrpc: "2.0",
        id,
        result: { contents: [{ uri, mimeType: res.headers.get("content-type") || "text/plain", text }] },
      });
    } catch {
      return json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Invalid resource URI" } });
    }
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};

    if (name === "list_projects" || name === "search_projects") {
      const feedRes = await env.ASSETS.fetch(new Request(`${origin}/projects-feed.json`));
      const feed = await feedRes.json();
      const q = (args.query || "").trim().toLowerCase();
      const items = (feed.items || []).filter((item) => {
        const tags = (item.tags || []).map((t) => t.toLowerCase());
        if (args.category && args.category !== "All" && !tags.includes(args.category.toLowerCase())) return false;
        if (args.status && args.status !== "All" && !tags.includes(args.status.toLowerCase())) return false;
        if (args.corridor && !tags.includes(args.corridor.toLowerCase())) return false;
        if (q) {
          const hay = `${item.title} ${item.summary} ${item.content_text} ${(item.tags || []).join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      return json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ count: items.length, projects: items }, null, 2) }] },
      });
    }

    if (name === "get_project") {
      const slug = String(args.slug || "").replace(/[^a-z0-9-]/gi, "").toLowerCase();
      if (!slug) return json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Missing slug" } });
      const res = await env.ASSETS.fetch(new Request(`${origin}/projects/${slug}/entity.json`));
      if (!res.ok) {
        return json({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: `Project not found: ${slug}` }] } });
      }
      const entity = await res.json();
      return json({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(entity, null, 2) }] } });
    }

    if (name === "compare_projects") {
      const slugs = Array.isArray(args.slugs) ? args.slugs.slice(0, 4) : [];
      const results = (await Promise.all(slugs.map((s) => fetchEntitySummary(env, origin, s)))).filter(Boolean);
      return json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ compared: results.length, projects: results }, null, 2) }] },
      });
    }

    if (name === "calculate_emi") {
      const P = Number(args.loanAmountInr);
      const rate = Number(args.annualRatePercent ?? 8.5);
      const years = Number(args.tenureYears ?? 20);
      if (!(P > 0) || !(rate > 0) || !(years > 0)) {
        return json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Invalid positive numeric arguments required" } });
      }
      const r = rate / 12 / 100;
      const n = Math.round(years * 12);
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = emi * n;
      const totalInterest = totalPayment - P;
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  loanAmountInr: Math.round(P),
                  annualRatePercent: rate,
                  tenureYears: years,
                  months: n,
                  monthlyEmiInr: Math.round(emi),
                  totalInterestInr: Math.round(totalInterest),
                  totalPaymentInr: Math.round(totalPayment),
                },
                null,
                2
              ),
            },
          ],
        },
      });
    }

    return json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } });
  }

  return json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}
