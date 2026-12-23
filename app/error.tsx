"use client"

import * as React from "react"
import Link from "next/link"
import { AppShell } from "@/components/shell/app-shell"
import {
  CopyEmailButton,
  RailCard,
  VerifiedLinksCard,
} from "@/components/shell/right-rail-cards"
import { cardClass, Chip } from "@/components/system/primitives"
import { Button, buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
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
          <RailCard title="Form or page unavailable?">
            <p className="text-body-md text-on-surface-variant">
              Write directly and I will pick it up from there.
            </p>
            <CopyEmailButton className="bg-surface-container-low" />
          </RailCard>
          <VerifiedLinksCard />
        </>
      }
    >
      <section
        role="alert"
        className={cn(cardClass, "space-y-4 p-6 lg:p-8")}
      >
        <Chip className="bg-surface-container text-on-surface">
          ERROR · DATA UNAVAILABLE
        </Chip>
        <h1 className="text-headline-sm text-on-surface lg:text-headline-md">
          Unable to load this section
        </h1>
        <p className="max-w-lg text-body-md text-on-surface-variant">
          Try loading it again or return to the homepage. If the issue repeats,
          send me a note by email.
        </p>
        <p className="rounded-xl bg-surface-container-low px-4 py-3 font-mono text-label-md break-words text-on-surface-variant">
          {error.message || "An unexpected client rendering error occurred."}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button type="button" onClick={() => reset()}>
            <Icon name="refresh" />
            Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Return home
          </Link>
        </div>
      </section>
    </AppShell>
  )
}
