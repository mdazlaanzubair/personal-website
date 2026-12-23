"use client"

import * as React from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  cardClass,
  focusRing,
  IconBullet,
  mutedCardClass,
} from "@/components/system/primitives"
import { IDENTITY, VERIFIED_LINKS } from "@/content/general"
import {
  useInquiryOverlay,
  type InquiryTopicValue,
} from "@/components/inquiry/inquiry-context"
import { cn } from "@/lib/utils"

export function useCopyEmail() {
  const [copied, setCopied] = React.useState(false)

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email)
      setCopied(true)
      toast.success("Email address copied.")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`Copy failed. Email ${IDENTITY.email} directly.`)
    }
  }, [])

  return { copied, copy }
}

/** Row showing the full address; clicking anywhere on it copies the email. */
export function CopyEmailButton({ className }: { className?: string }) {
  const { copied, copy } = useCopyEmail()

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${IDENTITY.email}`}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-outline-variant/50 bg-surface-container-lowest px-3 py-2 text-left font-mono text-label-md text-on-surface transition-colors duration-200 hover:border-link",
        focusRing,
        className
      )}
    >
      <span className="truncate">{IDENTITY.email}</span>
      <Icon
        name={copied ? "check" : "content_copy"}
        size={16}
        className="shrink-0 text-link"
      />
    </button>
  )
}

export function RailCard({
  title,
  muted = false,
  size = "default",
  className,
  children,
}: {
  title: string
  muted?: boolean
  /** Research, inquiry and 404 rails use the larger Outfit heading. */
  size?: "default" | "lg"
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      className={cn(
        muted ? mutedCardClass : cardClass,
        size === "lg" ? "space-y-4 p-6" : "space-y-3.5 p-5",
        className
      )}
    >
      <h2
        className={cn(
          "text-on-surface",
          size === "lg"
            ? "text-headline-sm"
            : "font-sans text-title-md font-semibold"
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

export function QuickSnapshotCard() {
  return (
    <RailCard title="Quick snapshot" className="space-y-4">
      <ul className="space-y-3">
        <IconBullet icon="work">
          Open to remote / EU Product Engineer roles
        </IconBullet>
        <IconBullet icon="school">Open to funded EU PhD / RA tracks</IconBullet>
        <IconBullet icon="schedule">
          {IDENTITY.timezone} · EU, UK, US overlap
        </IconBullet>
      </ul>
    </RailCard>
  )
}

export function VerifiedLinksCard({
  showHandles = false,
  className,
}: {
  showHandles?: boolean
  className?: string
}) {
  return (
    <RailCard
      title="Find me on"
      muted
      className={cn("space-y-3", className)}
    >
      <div className={showHandles ? "space-y-1.5" : "space-y-2"}>
        {VERIFIED_LINKS.filter((link) => link.external).map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-on-surface transition-colors duration-200 hover:bg-surface-container-lowest",
              showHandles
                ? "text-label-md"
                : "bg-surface-container-lowest/70 text-label-lg",
              focusRing
            )}
          >
            <span className="shrink-0">{link.label}</span>
            {showHandles && link.shortHandle ? (
              <span className="truncate font-mono text-on-surface-variant">
                {link.shortHandle}
              </span>
            ) : (
              <Icon
                name={showHandles ? "open_in_new" : "arrow_outward"}
                size={showHandles ? 16 : 18}
                className="shrink-0 text-on-surface-variant"
              />
            )}
          </a>
        ))}
        <CopyEmailButton />
      </div>
    </RailCard>
  )
}

export function WorkWithMeRailCard({
  title = "Work with me",
  description = "Hiring for a team, scoping an audit, or exploring AI4SE collaboration?",
  ctaLabel = "Send an inquiry",
  topic = "role",
  variant = "default",
  muted = false,
  className,
  children,
}: {
  title?: string
  description?: string
  ctaLabel?: string
  topic?: InquiryTopicValue
  variant?: "default" | "gradient" | "accent"
  muted?: boolean
  className?: string
  children?: React.ReactNode
}) {
  const { openInquiry } = useInquiryOverlay()

  return (
    <RailCard
      title={title}
      muted={muted}
      className={cn("space-y-4", className)}
    >
      <p className="-mt-2.5 text-body-md text-on-surface-variant">
        {description}
      </p>
      <Button
        type="button"
        variant={variant}
        className="w-full"
        onClick={() => openInquiry(topic)}
      >
        {ctaLabel}
        <Icon name="arrow_forward" />
      </Button>
      {children}
    </RailCard>
  )
}
