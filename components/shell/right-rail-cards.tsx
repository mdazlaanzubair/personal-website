"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { IDENTITY, VERIFIED_LINKS } from "@/content/general"
import {
  useInquiryOverlay,
  type InquiryTopicValue,
} from "@/components/inquiry/inquiry-context"

export function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = React.useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(IDENTITY.email)
      setCopied(true)
      toast.success("Copied mdazlaanzubair@gmail.com")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`Copy failed. Email ${IDENTITY.email} directly.`)
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={className}
    >
      {copied ? <Check className="size-3.5 text-primary" /> : <Copy className="size-3.5" />}
      {copied ? "Copied email" : "Copy email"}
    </Button>
  )
}

export function QuickSnapshotCard() {
  return (
    <Card size="sm" className="bg-card">
      <CardHeader className="pb-1">
        <CardTitle className="text-sm font-semibold">Quick snapshot</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-xs leading-relaxed text-muted-foreground">
        <div className="flex items-start justify-between gap-2 border-b border-border/70 pb-2.5">
          <span>Primary Role</span>
          <span className="text-right font-medium text-foreground">
            {IDENTITY.role}
          </span>
        </div>
        <div className="flex items-start justify-between gap-2 border-b border-border/70 pb-2.5">
          <span>Experience</span>
          <span className="text-right font-mono font-medium text-foreground">
            5+ years
          </span>
        </div>
        <div className="flex items-start justify-between gap-2 border-b border-border/70 pb-2.5">
          <span>Published (2026)</span>
          <span className="text-right font-mono font-medium text-foreground">
            2 peer-reviewed
          </span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5 text-primary" />
            Base
          </span>
          <span className="text-right font-medium text-foreground">
            Karachi ({IDENTITY.timezone})
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function VerifiedLinksCard() {
  return (
    <Card size="sm" className="bg-card">
      <CardHeader className="pb-1">
        <CardTitle className="text-sm font-semibold">Verified links</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {VERIFIED_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors hover:bg-secondary"
          >
            <span className="font-medium text-foreground">{link.label}</span>
            <span className="inline-flex min-w-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
              <span className="truncate max-w-[140px]">{link.handle}</span>
              <ArrowUpRight className="size-3 shrink-0 text-primary" />
            </span>
          </a>
        ))}
      </CardContent>
    </Card>
  )
}

export function WorkWithMeRailCard({
  title = "Work with me",
  description = "Hiring for a remote or EU-relocation engineering role, PhD/RA lab, or focused product audit?",
  ctaLabel = "Send an inquiry",
  topic = "role",
}: {
  title?: string
  description?: string
  ctaLabel?: string
  topic?: InquiryTopicValue
}) {
  const { openInquiry } = useInquiryOverlay()

  return (
    <Card size="sm" className="border-primary/20 bg-secondary/70">
      <CardHeader className="pb-1">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            size="sm"
            className="w-full justify-center"
            onClick={() => openInquiry(topic)}
          >
            <Send className="size-3.5" />
            {ctaLabel}
          </Button>
          <Link
            href={`/work-with-me?topic=${topic}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail className="size-3.5 text-primary" />
            Direct email &amp; details
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
