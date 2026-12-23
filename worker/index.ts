import { handleContactRequest, type ContactEnv } from "../lib/contact"

interface Env extends ContactEnv {
  ASSETS: { fetch: (request: Request) => Promise<Response> }
}

// Cloudflare Worker entry. Static pages from out/ are served without running
// this code; only /api/* reaches it (see run_worker_first in wrangler.jsonc).
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === "/api/contact") {
      return request.method === "POST"
        ? handleContactRequest(request, env)
        : new Response(null, { status: 405, headers: { Allow: "POST" } })
    }
    return env.ASSETS.fetch(request)
  },
}

export default worker
