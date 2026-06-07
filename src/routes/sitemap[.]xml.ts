import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/experience", priority: "0.9", changefreq: "monthly" },
          { path: "/gallery", priority: "0.8", changefreq: "monthly" },
          { path: "/blog", priority: "0.9", changefreq: "weekly" },
          { path: "/curiosity", priority: "0.7", changefreq: "weekly" },
          { path: "/inquire", priority: "0.8", changefreq: "monthly" },
          { path: "/blog/the-cathedral-and-the-card-trick", priority: "0.6", changefreq: "monthly" },
          { path: "/blog/ai-the-newest-old-magician", priority: "0.6", changefreq: "monthly" },
          { path: "/blog/the-vegas-tell", priority: "0.6", changefreq: "monthly" },
          { path: "/blog/miracles-and-machines", priority: "0.6", changefreq: "monthly" },
        ];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...entries.map((e) => `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
