import { z } from "zod"

export interface ContactEnv {
  TURNSTILE_SECRET_KEY?: string
  RESEND_API_KEY?: string
  RESEND_FROM_NAME?: string
  RESEND_FROM_EMAIL?: string
  RESEND_TO_EMAIL?: string
  NEXT_PUBLIC_SITE_URL?: string
}

const REQUIRED_SETTINGS = [
  "RESEND_API_KEY",
  "RESEND_FROM_NAME",
  "RESEND_FROM_EMAIL",
  "RESEND_TO_EMAIL",
  "NEXT_PUBLIC_SITE_URL",
] as const

const TOPIC_LABELS: Record<string, string> = {
  role: "Product / AI Engineering Role",
  advisory: "Technical Advisory / Product Audit",
  research: "Research Collaboration",
  writing: "Paid Technical Writing",
  other: "Other",
}

const contactSchema = z.object({
  topic: z.enum(["role", "advisory", "research", "writing", "other"]),
  name: z.string().trim().min(2, "Please provide your name.").max(120, "Please keep your name to at most 120 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  context: z
    .string()
    .trim()
    .min(15, "Please share a short summary (at least 15 characters).")
    .max(4000, "Please keep your message to at most 4,000 characters."),
  turnstileToken: z.string().optional().default(""),
})

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  })
}

/**
 * Validates an inquiry and emails it through Resend. Shared by the Cloudflare
 * Worker (worker/index.ts) and the Next.js route (app/api/contact/route.server.ts),
 * so keep it free of host-specific APIs.
 */
export async function handleContactRequest(
  request: Request,
  env: ContactEnv
): Promise<Response> {
  const emailDirectly = env.RESEND_TO_EMAIL
    ? `Please email ${env.RESEND_TO_EMAIL} directly.`
    : "Please email me directly."

  try {
    const contentType = request.headers.get("content-type") || ""
    if (!contentType.includes("application/json")) {
      return jsonResponse({ ok: false, error: "Expected JSON request body." }, 415)
    }

    const body = await request.json().catch(() => null)
    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid submission fields."
      return jsonResponse({ ok: false, error: firstIssue }, 400)
    }

    const { topic, name, email, context, turnstileToken } = parsed.data

    // Verify Cloudflare Turnstile token when secret is configured
    if (env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) {
        return jsonResponse(
          { ok: false, error: "Spam verification failed. Please retry or email directly." },
          400
        )
      }

      const verifyBody = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
      })
      const ip = request.headers.get("CF-Connecting-IP")
      if (ip) verifyBody.set("remoteip", ip)

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: verifyBody,
        }
      )

      const verifyJson = (await verifyRes.json().catch(() => null)) as {
        success?: boolean
        "error-codes"?: string[]
      } | null

      if (!verifyRes.ok || !verifyJson?.success) {
        console.error(
          `[contact] Turnstile rejected the token: ${verifyJson?.["error-codes"]?.join(", ") || verifyRes.status}`
        )
        return jsonResponse(
          { ok: false, error: "Verification check did not pass. Please try again." },
          403
        )
      }
    }

    const missing = REQUIRED_SETTINGS.filter((key) => !env[key])
    if (missing.length > 0) {
      console.error(`[contact] Missing environment variables: ${missing.join(", ")}`)
      return jsonResponse(
        { ok: false, error: `Email delivery is not configured yet. ${emailDirectly}` },
        503
      )
    }

    const topicLabel = TOPIC_LABELS[topic] || "Inquiry"
    const siteUrl = new URL(env.NEXT_PUBLIC_SITE_URL as string)

    const textBody = [
      `Topic: ${topicLabel}`,
      `From: ${name} <${email}>`,
      "",
      "Context:",
      context,
      "",
      `Sent from ${siteUrl.origin}/work-with-me`,
    ].join("\n")

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${env.RESEND_FROM_NAME} <${env.RESEND_FROM_EMAIL}>`,
        to: [env.RESEND_TO_EMAIL],
        reply_to: email,
        subject: `[${siteUrl.host}] ${topicLabel} - ${name}`,
        text: textBody,
      }),
    })

    if (!resendRes.ok) {
      // Resend's reason (for example an unverified domain) goes to the server log only.
      const reason = (await resendRes.json().catch(() => null)) as {
        name?: string
        message?: string
      } | null
      console.error(
        `[contact] Resend rejected the email: ${resendRes.status} ${reason?.name ?? ""} ${reason?.message ?? ""}`
      )
      return jsonResponse(
        {
          ok: false,
          error: `Could not deliver message right now. ${emailDirectly}`,
        },
        502
      )
    }

    return jsonResponse({ ok: true }, 200)
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: `Unexpected server error. ${emailDirectly}`,
      },
      500
    )
  }
}
