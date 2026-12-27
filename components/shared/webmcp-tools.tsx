"use client";

import { useEffect } from "react";
import { agentTools, emptyInputSchema } from "@/lib/agent-data";

type ModelContext = {
  registerTool: (tool: unknown, options?: { signal?: AbortSignal }) => unknown;
};

/** Registers read-only WebMCP tools in browsers that support navigator.modelContext. */
export function WebMcpTools() {
  useEffect(() => {
    const context = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;

    const controller = new AbortController();
    for (const { name, description, run } of agentTools) {
      try {
        context.registerTool(
          {
            name,
            description,
            inputSchema: emptyInputSchema,
            annotations: { readOnlyHint: true },
            execute: async () => ({ content: [{ type: "text", text: JSON.stringify(run()) }] }),
          },
          { signal: controller.signal }
        );
      } catch {
        // Already registered.
      }
    }
    return () => controller.abort();
  }, []);

  return null;
}
