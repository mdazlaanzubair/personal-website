"use client"

import * as React from "react"
import Link from "next/link"
import { AlertCircle, ArrowLeft, RotateCcw } from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { VerifiedLinksCard, WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error("[GlobalError]", error)
  }, [error])

  return (
    <AppShell
      mobileTitle="Error"
      rightRail={
        <>
          <VerifiedLinksCard />
          <WorkWithMeRailCard />
        </>
      }
    >
      <div className="space-y-6 py-6">
        <Badge variant="destructive" className="font-mono">
          Unexpected error
        </Badge>
        <div className="space-y-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Something failed to load cleanly.
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Try reloading this view or return to the homepage. If the issue
            repeats, feel free to send a note to mdazlaanzubair@gmail.com.
          </p>
        </div>

        <Card size="sm" className="border-destructive/20 bg-secondary/60">
          <CardContent className="flex items-start gap-3 text-xs text-muted-foreground">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-foreground" />
            <span className="font-mono break-all">
              {error.message || "An unexpected client rendering error occurred."}
            </span>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={() => reset()}>
            <RotateCcw className="size-4" />
            Try again
          </Button>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            <ArrowLeft className="size-4" />
            Return home
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
