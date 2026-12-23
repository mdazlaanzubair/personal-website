import { handleContactRequest } from "@/lib/contact"

// Serves POST /api/contact in `next dev` and on Vercel. The ".server.ts" suffix
// keeps it out of the static export (see next.config.ts), where the Cloudflare
// function in functions/api/contact.ts answers instead.
export async function POST(request: Request) {
  return handleContactRequest(request, {
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_NAME: process.env.RESEND_FROM_NAME,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
    RESEND_TO_EMAIL: process.env.RESEND_TO_EMAIL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  })
}
