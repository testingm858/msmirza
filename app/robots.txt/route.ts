import { siteUrl } from "@/data/site";

// A route handler, because Next's robots.ts cannot emit Content-Signal.
export const dynamic = "force-static";

export function GET() {
  const body = `User-Agent: *
Content-Signal: search=yes, ai-train=no
Allow: /
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
