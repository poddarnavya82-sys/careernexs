import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/pingtest")({
  server: {
    handlers: {
      GET: async () => {
        const t = Date.now();
        const r = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Lovable-API-Key": process.env["LOVABLE_API_KEY"] ?? "",
            "X-Lovable-AIG-SDK": "fetch",
          },
          body: JSON.stringify({
            model: "openai/gpt-5.6-sol",
            stream: true,
            store: false,
            input: [{ role: "user", content: [{ type: "input_text", text: "say hi" }] }],
          }),
        });
        const txt = await r.text();
        return new Response(`status ${r.status} in ${Date.now() - t}ms len ${txt.length}\n${txt.slice(0, 300)}`);
      },
    },
  },
});
