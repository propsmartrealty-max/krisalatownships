/* ============================================================================
   KRISALA DEVELOPERS — LIVE STREAMABLE HTTP MCP SERVER (CLOUDFLARE PAGES)
   Endpoint: POST https://krisalatownships.com/mcp
   Implements MCP JSON-RPC 2.0 (initialize, tools/list, tools/call,
   resources/list, resources/read) backed by live static project entities.
   ============================================================================ */

const SERVER_INFO = {
  name: "krisala-developers-portfolio-mcp",
  version: "1.0.0",
};

const TOOLS = [
  {
    name: "list_projects",
    description:
      "List or filter all 25 Krisala Developers projects across Pune & PCMC by category, status, corridor, or keyword query.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["All", "Township", "Residential", "Commercial", "Plotted"],
        },
        status: {
          type: "string",
          enum: ["All", "New Launch", "Ongoing", "Completed", "Sold Out"],
        },
        corridor: {
          type: "string",
          description: "e.g., Tathawade, Hinjawadi, Punawale, Wakad, Ravet, Balewadi, Mamurdi, Hadapsar, Vadgaon-Lonavala",
        },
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
        slug: {
          type: "string",
          description: "Project slug (e.g., 'krisala-aventis', 'krisala-central-wakad', 'krisala-hiranandani-township')",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "search_projects",
    description:
      "Full-text search across all 25 Krisala Developers projects by name, location, tagline, or description.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
      },
      required: ["query"],
      additionalProperties: false,
    },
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
  });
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
        },
      },
    });
  }

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === "ping") {
    return json({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    return json({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }

  if (method === "resources/list") {
    return json({
      jsonrpc: "2.0",
      id,
      result: {
        resources: [
          {
            uri: "https://krisalatownships.com/projects-feed.json",
            name: "All 25 Krisala Projects (JSON Feed v1.1)",
            mimeType: "application/feed+json",
          },
          {
            uri: "https://krisalatownships.com/llms.txt",
            name: "Krisala Portfolio LLM Summary",
            mimeType: "text/plain",
          },
          {
            uri: "https://krisalatownships.com/sitemap.xml",
            name: "XML Sitemap (52 URLs)",
            mimeType: "application/xml",
          },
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
      if (!res.ok) {
        return json({ jsonrpc: "2.0", id, error: { code: -32002, message: "Resource not found" } });
      }
      const text = await res.text();
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [{ uri, mimeType: res.headers.get("content-type") || "text/plain", text }],
        },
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
        result: {
          content: [{ type: "text", text: JSON.stringify({ count: items.length, projects: items }, null, 2) }],
        },
      });
    }

    if (name === "get_project") {
      const slug = String(args.slug || "").replace(/[^a-z0-9-]/gi, "").toLowerCase();
      if (!slug) {
        return json({ jsonrpc: "2.0", id, error: { code: -32602, message: "Missing slug" } });
      }
      const res = await env.ASSETS.fetch(new Request(`${origin}/projects/${slug}/entity.json`));
      if (!res.ok) {
        return json({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Project not found for slug: ${slug}` }],
          },
        });
      }
      const entity = await res.json();
      return json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(entity, null, 2) }],
        },
      });
    }

    return json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } });
  }

  return json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}
