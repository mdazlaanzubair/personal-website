import type { PagesFunction, Response as CfResponse } from "@cloudflare/workers-types"
import { z } from "zod"

interface Env {
  TURNSTILE_SECRET_KEY?: string
  RESEND_API_KEY?: string
  RESEND_FROM_EMAIL?: string
}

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

function jsonResponse(payload: Record<string, unknown>, status = 200): CfResponse {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  }) as unknown as CfResponse
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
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
      } | null

      if (!verifyRes.ok || !verifyJson?.success) {
        return jsonResponse(
          { ok: false, error: "Verification check did not pass. Please try again." },
          403
        )
      }
    }

    if (!env.RESEND_API_KEY) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Email delivery is not configured yet. Please write directly to mdazlaanzubair@gmail.com.",
        },
        503
      )
    }

    const topicLabel = TOPIC_LABELS[topic] || "Inquiry"
    const fromEmail = env.RESEND_FROM_EMAIL || "portfolio@mdazlaanzubair.com"

    const textBody = [
      `Topic: ${topicLabel}`,
      `From: ${name} <${email}>`,
      "",
      "Context:",
      context,
      "",
      "Sent from https://mdazlaanzubair.com/work-with-me",
    ].join("\n")

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Azlaan Website <${fromEmail}>`,
        to: ["mdazlaanzubair@gmail.com"],
        reply_to: email,
        subject: `[mdazlaanzubair.com] ${topicLabel} - ${name}`,
        text: textBody,
      }),
    })

    if (!resendRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Could not deliver message right now. Please email mdazlaanzubair@gmail.com directly.",
        },
        502
      )
    }

    return jsonResponse({ ok: true }, 200)
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          "Unexpected server error. Please email mdazlaanzubair@gmail.com directly.",
      },
      500
    )
  }
}
