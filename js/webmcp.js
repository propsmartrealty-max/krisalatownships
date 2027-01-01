/* ============================================================================
   KRISALA DEVELOPERS — WEBMCP BROWSER AGENT TOOLS
   Exposes live portfolio discovery, search & navigation tools via WebMCP API
   ============================================================================ */

import { PROJECTS } from "./data.js";
import { getProjectBlueprintData } from "./blueprints.js";

export function initWebMCP({ applyFilters } = {}) {
  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== "function") {
    return;
  }

  const controller = new AbortController();
  const { signal } = controller;

  const tools = [
    {
      name: "list_projects",
      description:
        "List or filter Krisala Developers' 25 real estate projects across Pune & PCMC by category, status, or corridor.",
      inputSchema: {
        type: "object",
        properties: {
          category: {
            type: "string",
            enum: ["All", "Township", "Residential", "Commercial", "Plotted"],
            description: "Asset category filter",
          },
          status: {
            type: "string",
            enum: ["All", "New Launch", "Ongoing", "Completed", "Sold Out"],
            description: "Project status filter",
          },
          corridor: {
            type: "string",
            description: "Micro-market corridor such as Tathawade, Hinjawadi, Punawale, Wakad, Ravet, Balewadi, Mamurdi, Hadapsar, or Vadgaon-Lonavala",
          },
          query: {
            type: "string",
            description: "Optional keyword search across project name, configurations, or description",
          },
        },
        additionalProperties: false,
      },
      execute: async (input = {}) => {
        const q = (input.query || "").trim().toLowerCase();
        const matches = PROJECTS.filter((p) => {
          if (input.category && input.category !== "All" && p.category !== input.category) return false;
          if (input.status && input.status !== "All" && p.status !== input.status) return false;
          if (input.corridor && p.corridor.toLowerCase() !== input.corridor.toLowerCase()) return false;
          if (q) {
            const hay = `${p.name} ${p.location} ${p.configs} ${p.tagline} ${p.series}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        }).map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          status: p.status,
          corridor: p.corridor,
          location: p.location,
          configs: p.configs,
          url: `https://krisalatownships.com/projects/${p.id}/`,
          feed: `https://krisalatownships.com/projects/${p.id}/feed.xml`,
          entity: `https://krisalatownships.com/projects/${p.id}/entity.json`,
        }));
        return {
          content: [{ type: "text", text: JSON.stringify({ count: matches.length, projects: matches }, null, 2) }],
        };
      },
    },
    {
      name: "get_project_details",
      description:
        "Retrieve detailed specifications, MahaRERA registration, carpet range, connectivity, highlights, and standalone URLs for a Krisala Developers project.",
      inputSchema: {
        type: "object",
        properties: {
          project: {
            type: "string",
            description: "Project slug (e.g. 'krisala-aventis') or project name (e.g. 'Krisala Central Wakad')",
          },
        },
        required: ["project"],
        additionalProperties: false,
      },
      execute: async ({ project } = {}) => {
        const needle = (project || "").trim().toLowerCase();
        const p = PROJECTS.find((item) => item.id === needle || item.name.toLowerCase().includes(needle));
        if (!p) {
          return {
            content: [{ type: "text", text: JSON.stringify({ error: `Project not found: ${project}` }) }],
            isError: true,
          };
        }
        const bp = getProjectBlueprintData(p);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  id: p.id,
                  name: p.name,
                  series: p.series,
                  category: p.category,
                  status: p.status,
                  location: p.location,
                  corridor: p.corridor,
                  configs: p.configs,
                  carpetRange: bp.carpet,
                  registration: bp.rera,
                  tagline: p.tagline,
                  description: p.description,
                  highlights: p.highlights,
                  connectivity: p.connectivity,
                  url: `https://krisalatownships.com/projects/${p.id}/`,
                  entityJson: `https://krisalatownships.com/projects/${p.id}/entity.json`,
                  rssFeed: `https://krisalatownships.com/projects/${p.id}/feed.xml`,
                  officialUrl: p.officialUrl || null,
                },
                null,
                2
              ),
            },
          ],
        };
      },
    },
    {
      name: "filter_portfolio_ui",
      description:
        "Filter the visible Krisala Developers portfolio grid on the page and scroll directly to the results.",
      inputSchema: {
        type: "object",
        properties: {
          category: { type: "string", enum: ["All", "Township", "Residential", "Commercial", "Plotted"] },
          status: { type: "string", enum: ["All", "New Launch", "Ongoing", "Completed", "Sold Out"] },
          corridor: { type: "string" },
          search: { type: "string" },
        },
        additionalProperties: false,
      },
      execute: async (input = {}) => {
        if (typeof applyFilters === "function") {
          const count = applyFilters(input);
          document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
          return {
            content: [{ type: "text", text: JSON.stringify({ displayedCount: count, applied: input }) }],
          };
        }
        return { content: [{ type: "text", text: "UI filter handler unavailable on this page." }], isError: true };
      },
    },
  ];

  for (const tool of tools) {
    try {
      modelContext.registerTool(tool, { signal });
    } catch (err) {
      console.warn(`WebMCP registerTool failed for ${tool.name}:`, err);
    }
  }

  window.addEventListener("pagehide", () => controller.abort(), { once: true });
}
