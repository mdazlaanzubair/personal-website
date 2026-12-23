"use client"

import * as React from "react"
import { Check, Copy, Loader2, Mail, Send, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { IDENTITY, INQUIRY_TOPICS } from "@/content/general"
import type { InquiryTopicValue } from "./inquiry-context"

interface InquiryFormProps {
  initialTopic?: InquiryTopicValue
  onSuccess?: () => void
  compact?: boolean
}

interface FieldErrors {
  topic?: string
  name?: string
  email?: string
  context?: string
  form?: string
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          size?: "invisible" | "compact" | "normal"
          callback?: (token: string) => void
          "error-callback"?: () => void
          "expired-callback"?: () => void
        }
      ) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

const VALID_TOPICS = new Set<InquiryTopicValue>([
  "role",
  "advisory",
  "research",
  "writing",
  "other",
])

export function parseInquiryTopic(raw: string | null | undefined): InquiryTopicValue {
  if (raw && VALID_TOPICS.has(raw as InquiryTopicValue)) {
    return raw as InquiryTopicValue
  }
  return "role"
}

export function InquiryForm({
  initialTopic = "role",
  onSuccess,
  compact = false,
}: InquiryFormProps) {
  const [topic, setTopic] = React.useState<InquiryTopicValue>(initialTopic)
  const [prevInitialTopic, setPrevInitialTopic] =
    React.useState<InquiryTopicValue>(initialTopic)
  if (prevInitialTopic !== initialTopic) {
    setPrevInitialTopic(initialTopic)
    setTopic(initialTopic)
  }
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [context, setContext] = React.useState("")
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [turnstileToken, setTurnstileToken] = React.useState<string>("")
  const turnstileRef = React.useRef<HTMLDivElement | null>(null)
  const widgetIdRef = React.useRef<string | null>(null)

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""

  React.useEffect(() => {
    if (!siteKey || !turnstileRef.current) return

    let cancelled = false
    const renderWidget = () => {
      if (cancelled || !turnstileRef.current || !window.turnstile) return
      if (widgetIdRef.current) return
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        size: "invisible",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      })
    }

    if (window.turnstile) {
      renderWidget()
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile"]'
      )
      if (!existing) {
        const script = document.createElement("script")
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        script.async = true
        script.defer = true
        script.onload = renderWidget
        document.head.appendChild(script)
      } else {
        existing.addEventListener("load", renderWidget)
      }
    }

    return () => {
      cancelled = true
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [siteKey])

  const selectedTopicObj =
    INQUIRY_TOPICS.find((t) => t.value === topic) ?? INQUIRY_TOPICS[0]

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Enter your name (at least 2 characters)."
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address so I can reply."
    }
    if (!context.trim() || context.trim().length < 15) {
      next.context = "Share a short summary (at least 15 characters) about the role, lab, or project."
    }
    return next
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(IDENTITY.email)
      setCopied(true)
      toast.success("Email address copied to clipboard.")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`Copy failed. Write directly to ${IDENTITY.email}.`)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setErrors({})

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          context: context.trim(),
          turnstileToken,
        }),
      })

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean
        error?: string
      } | null

      if (!res.ok || !data?.ok) {
        setErrors({
          form:
            data?.error ||
            `Delivery unavailable right now. You can email ${IDENTITY.email} directly.`,
        })
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current)
        }
        return
      }

      setSubmitted(true)
      toast.success("Inquiry sent. I will reply within 24 to 48 hours.")
      onSuccess?.()
    } catch {
      setErrors({
        form: `Could not reach the submission endpoint. Email ${IDENTITY.email} directly instead.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-primary/25 bg-accent/60 p-5 text-foreground"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Check className="size-4" />
          </span>
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-semibold text-foreground">
              Message received
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Thanks, {name.trim()}. Your note on{" "}
              <span className="font-medium text-foreground">
                {selectedTopicObj.label}
              </span>{" "}
              was routed to {IDENTITY.email}. I reply within 24 to 48 hours during{" "}
              {IDENTITY.timezone} business hours.
            </p>
            <div className="pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSubmitted(false)
                  setContext("")
                }}
              >
                Send another message
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="inquiry-topic">What are you reaching out about?</Label>
        <Select
          value={topic}
          onValueChange={(val) => {
            if (val) setTopic(parseInquiryTopic(val))
          }}
        >
          <SelectTrigger id="inquiry-topic" aria-label="Inquiry topic">
            <SelectValue>{selectedTopicObj.label}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {INQUIRY_TOPICS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!compact && (
          <p className="text-xs text-muted-foreground">{selectedTopicObj.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="inquiry-name">Your name</Label>
          <Input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          />
          {errors.name && (
            <p
              id="inquiry-name-error"
              role="alert"
              className="rounded-md bg-destructive/10 px-2.5 py-1.5 text-xs font-medium text-destructive"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="inquiry-email">Work or academic email</Label>
          <Input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
          />
          {errors.email && (
            <p
              id="inquiry-email-error"
              role="alert"
              className="rounded-md bg-destructive/10 px-2.5 py-1.5 text-xs font-medium text-destructive"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inquiry-context">Context &amp; timeline</Label>
        <Textarea
          id="inquiry-context"
          name="context"
          rows={compact ? 4 : 5}
          placeholder="Share the role, team, research lab focus, or problem you are working on..."
          value={context}
          onChange={(e) => setContext(e.target.value)}
          aria-invalid={Boolean(errors.context)}
          aria-describedby={errors.context ? "inquiry-context-error" : undefined}
        />
        {errors.context && (
          <p
            id="inquiry-context-error"
            role="alert"
            className="rounded-md bg-destructive/10 px-2.5 py-1.5 text-xs font-medium text-destructive"
          >
            {errors.context}
          </p>
        )}
      </div>

      {errors.form && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive text-destructive-foreground px-3.5 py-2.5 text-xs leading-relaxed"
        >
          {errors.form}
        </div>
      )}

      <div ref={turnstileRef} className="hidden" aria-hidden="true" />

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="size-4" />
              Send inquiry
            </>
          )}
        </Button>

        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground sm:justify-end">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-primary" />
            Protected by Turnstile
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Mail className="size-3.5 text-primary" />
          Prefer direct email?{" "}
          <a
            href={`mailto:${IDENTITY.email}`}
            className="font-mono font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            {IDENTITY.email}
          </a>
        </span>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </form>
  )
}
