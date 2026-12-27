import { agentTools, emptyInputSchema } from "@/lib/agent-data";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      name: "msmirza-profile",
      version: "1.0.0",
      serverInfo: { name: "msmirza-profile", version: "1.0.0" },
      description: "Read-only public profile, services and certifications.",
      endpoint: `${siteUrl}/mcp`,
      transport: { type: "streamable-http", endpoint: `${siteUrl}/mcp` },
      capabilities: { tools: {} },
      tools: agentTools.map(({ name, description }) => ({
        name,
        description,
        inputSchema: emptyInputSchema,
      })),
    },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
