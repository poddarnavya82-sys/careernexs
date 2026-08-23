import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/pingtest")({
  server: {
    handlers: {
      GET: async () => {
        const t = Date.now();
        const r = await fetch("https://example.com");
        return new Response(`status ${r.status} in ${Date.now() - t}ms`);
      },
    },
  },
});
