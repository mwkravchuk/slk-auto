import vinextWorker from "vinext/server/fetch-handler";
import type { WorkerEnv } from "./cloudflare.config";

const worker = {
  async fetch(request: Request, env: WorkerEnv, ctx: Parameters<typeof vinextWorker.fetch>[2]) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path.startsWith("/_vinext/static-cache/")) {
      return new Response("Not found", { status: 404 });
    }

    if (request.method === "POST" && (path === "/api/quote" || path === "/api/quote/")) {
      const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const { success } = await env.QUOTE_RATE_LIMITER.limit({ key: `${url.hostname}/${ip}` });

      if (!success) {
        return Response.json(
          { error: "Too many quote requests. Please try again in a minute." },
          { status: 429, headers: { "Retry-After": "60" } },
        );
      }
    }

    return vinextWorker.fetch(request, env, ctx);
  },
};

export default worker;
