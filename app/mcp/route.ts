/** Minimal stateless MCP server (Streamable HTTP) exposing public, read-only profile tools. */
import { agentTools, emptyInputSchema } from "@/lib/agent-data";
import { siteUrl } from "@/data/site";

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26"];
const MAX_BODY = 4096;

type RpcMessage = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: { name?: string; protocolVersion?: string };
};

const reply = (id: RpcMessage["id"], result: unknown) =>
  Response.json({ jsonrpc: "2.0", id, result });

const fail = (id: RpcMessage["id"], code: number, message: string, status = 200) =>
  Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status });

export async function POST(request: Request) {
  // Browsers send Origin; reject other sites (DNS-rebinding protection).
  const origin = request.headers.get("origin");
  if (origin && origin !== siteUrl) return new Response(null, { status: 403 });

  const text = await request.text();
  if (text.length > MAX_BODY) return fail(null, -32600, "Request too large", 413);

  let message: RpcMessage;
  try {
    message = JSON.parse(text);
  } catch {
    return fail(null, -32700, "Parse error", 400);
  }
  if (!message || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return fail(null, -32600, "Invalid request", 400);
  }

  const { id, method, params } = message;
  // Notifications carry no id and get no response body.
  if (id === undefined) return new Response(null, { status: 202 });

  switch (method) {
    case "initialize": {
      const asked = params?.protocolVersion ?? "";
      return reply(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "msmirza-profile", version: "1.0.0" },
      });
    }
    case "ping":
      return reply(id, {});
    case "tools/list":
      return reply(id, {
        tools: agentTools.map(({ name, description }) => ({
          name,
          description,
          inputSchema: emptyInputSchema,
          annotations: { readOnlyHint: true },
        })),
      });
    case "tools/call": {
      const tool = agentTools.find((t) => t.name === params?.name);
      if (!tool) return fail(id, -32602, "Unknown tool");
      return reply(id, { content: [{ type: "text", text: JSON.stringify(tool.run()) }] });
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}
