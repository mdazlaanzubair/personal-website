"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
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
import { cn } from "@/lib/utils"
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
        className="space-y-3 rounded-card border border-link/20 bg-primary-fixed/60 p-6"
      >
        <Icon name="check_circle" size={28} className="text-link" />
        <h3 className="text-headline-sm text-on-surface">Message received</h3>
        <p className="text-body-md text-on-surface-variant">
          Thanks, {name.trim()}. Your note on{" "}
          <span className="font-medium text-on-surface">
            {selectedTopicObj.label}
          </span>{" "}
          was routed to {IDENTITY.email}. I reply within 24 to 48 hours during{" "}
          {IDENTITY.timezone} business hours.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSubmitted(false)
            setContext("")
          }}
        >
          Send another message
        </Button>
      </div>
    )
  }

  const hasFieldErrors = Boolean(errors.name || errors.email || errors.context)
  const fieldSpacing = compact ? "space-y-1.5" : "space-y-2"
  const controlClass = compact ? "px-3.5 py-2.25" : undefined

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-5" : "space-y-6"}
    >
      {hasFieldErrors && (
        <p
          role="alert"
          className="rounded-xl border-l-[3px] border-on-surface bg-surface-container px-4 py-3 text-body-md text-on-surface"
        >
          Please complete the highlighted fields before sending.
        </p>
      )}

      <div className={fieldSpacing}>
        <Label htmlFor="inquiry-topic">What are you reaching out about?</Label>
        <Select
          value={topic}
          onValueChange={(val) => {
            if (val) setTopic(parseInquiryTopic(val))
          }}
        >
          <SelectTrigger
            id="inquiry-topic"
            aria-label="Inquiry topic"
            className={controlClass}
          >
            <SelectValue>{selectedTopicObj.label}</SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {INQUIRY_TOPICS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!compact && (
          <p className="text-body-md text-on-surface-variant">
            {selectedTopicObj.description}
          </p>
        )}
      </div>

      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2",
          compact ? "gap-4" : "gap-5"
        )}
      >
        <div className={fieldSpacing}>
          <Label htmlFor="inquiry-name">Your name</Label>
          <Input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Rivera"
            className={controlClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          />
          <FieldError id="inquiry-name-error" message={errors.name} />
        </div>

        <div className={fieldSpacing}>
          <Label htmlFor="inquiry-email">Your email</Label>
          <Input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={controlClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
          />
          <FieldError id="inquiry-email-error" message={errors.email} />
        </div>
      </div>

      <div className={fieldSpacing}>
        <Label htmlFor="inquiry-context">Brief context</Label>
        <Textarea
          id="inquiry-context"
          name="context"
          rows={compact ? 3 : 5}
          placeholder="Role details, product scope, timeline, or paper topic..."
          className={controlClass}
          value={context}
          onChange={(e) => setContext(e.target.value)}
          aria-invalid={Boolean(errors.context)}
          aria-describedby={errors.context ? "inquiry-context-error" : undefined}
        />
        <FieldError id="inquiry-context-error" message={errors.context} />
      </div>

      {errors.form && (
        <p
          role="alert"
          className="rounded-xl border-l-[3px] border-on-surface bg-surface-container px-4 py-3 text-body-md text-on-surface"
        >
          {errors.form}
        </p>
      )}

      <div ref={turnstileRef} className="hidden" aria-hidden="true" />

      <div
        className={
          compact
            ? "space-y-2.5 pt-1 text-center"
            : "flex flex-col items-center gap-3 pt-2 sm:flex-row sm:gap-4"
        }
      >
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className={compact ? "w-full" : "w-full sm:w-auto"}
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send message
              {!compact && <Icon name="arrow_forward" />}
            </>
          )}
        </Button>
        <p
          className={cn(
            "text-on-surface-variant",
            compact
              ? "text-label-md"
              : "text-center text-body-md sm:text-left"
          )}
        >
          If a call makes sense, I will reply with a Google Meet link.
        </p>
      </div>
    </form>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p
      id={id}
      className="flex items-start gap-1.5 text-label-md text-on-surface"
    >
      <Icon name="error" size={16} className="shrink-0" />
      {message}
    </p>
  )
}
