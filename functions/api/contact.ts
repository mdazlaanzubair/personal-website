import type { PagesFunction, Response as CfResponse } from "@cloudflare/workers-types"
import { handleContactRequest, type ContactEnv } from "../../lib/contact"

// Serves POST /api/contact on Cloudflare Pages.
export const onRequestPost: PagesFunction<ContactEnv> = async ({ request, env }) =>
  (await handleContactRequest(
    request as unknown as Request,
    env
  )) as unknown as CfResponse
