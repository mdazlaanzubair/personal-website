"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { IDENTITY } from "@/content/general"

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

/** Cloudflare's smallest width for the "flexible" size. */
const FLEXIBLE_MIN_WIDTH = 300

export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          theme?: "light" | "dark" | "auto"
          size?: "normal" | "flexible" | "compact"
          callback?: (token: string) => void
          "error-callback"?: () => void
          "expired-callback"?: () => void
          "timeout-callback"?: () => void
        }
      ) => string
      remove: (widgetId: string) => void
    }
  }
}

function loadScript(onReady: () => void, onError: () => void) {
  if (window.turnstile) {
    onReady()
    return
  }
  let script = document.querySelector<HTMLScriptElement>(
    `script[src="${SCRIPT_SRC}"]`
  )
  if (!script) {
    script = document.createElement("script")
    script.src = SCRIPT_SRC
    script.async = true
    document.head.appendChild(script)
  }
  const element = script
  element.addEventListener("load", onReady, { once: true })
  element.addEventListener(
    "error",
    () => {
      // Drop the failed tag so the next mount can try again.
      element.remove()
      onError()
    },
    { once: true }
  )
}

/**
 * Cloudflare Turnstile check. Tokens work once, so give this a new `key` after
 * every failed send to get a fresh one.
 */
export function TurnstileWidget({
  onToken,
}: {
  onToken: (token: string) => void
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const [failed, setFailed] = React.useState(false)
  const { resolvedTheme } = useTheme()

  React.useEffect(() => {
    let cancelled = false
    let widgetId: string | null = null

    const clearToken = () => onToken("")
    const fail = () => {
      if (cancelled) return
      clearToken()
      setFailed(true)
    }

    loadScript(() => {
      const container = containerRef.current
      if (cancelled || !container || !window.turnstile) return
      widgetId = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: resolvedTheme === "dark" ? "dark" : "light",
        size:
          container.clientWidth < FLEXIBLE_MIN_WIDTH ? "compact" : "flexible",
        callback: (token) => {
          setFailed(false)
          onToken(token)
        },
        "error-callback": fail,
        "expired-callback": clearToken,
        "timeout-callback": clearToken,
      })
    }, fail)

    return () => {
      cancelled = true
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [onToken, resolvedTheme])

  return (
    <div className="space-y-2">
      <div ref={containerRef} />
      {failed && (
        <p role="alert" className="text-label-md text-on-surface">
          The spam check could not load. Refresh the page, or email{" "}
          {IDENTITY.email} directly.
        </p>
      )}
    </div>
  )
}
