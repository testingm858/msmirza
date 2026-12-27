import { homeMarkdown } from "@/lib/agent-content";

// Also served for "/" when a client asks for text/markdown (see next.config.ts).
// Never cached, so a shared cache cannot hand Markdown to a browser.
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(homeMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "private, no-store",
      Vary: "Accept",
    },
  });
}
