import * as React from "react"
import type { Metadata } from "next"
import { AppShell } from "@/components/shell/app-shell"
import { CopyEmailButton, RailCard } from "@/components/shell/right-rail-cards"
import {
  PrefilledTopicPill,
  WorkWithMeClient,
} from "@/components/inquiry/work-with-me-client"
import { cardClass, Chip, mutedCardClass } from "@/components/system/primitives"
import { Skeleton } from "@/components/ui/skeleton"
import { IDENTITY, SITE_URL } from "@/content/general"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Work with me",
  description:
    "Reach out to Muhammad Azlaan Zubair regarding Product/AI Engineering roles, technical advisory, research collaboration, or paid technical writing.",
  alternates: {
    canonical: `${SITE_URL}/work-with-me`,
  },
}

const VISITOR_TYPES = [
  {
    who: "Hiring managers",
    what: "Remote or EU-relocation Product, Frontend, Full-Stack, or AI roles",
  },
  {
    who: "Founders & CTOs",
    what: "Selective product audits and architecture advisory",
  },
  {
    who: "Professors & AI labs",
    what: "Funded PhD/RA opportunities and AI4SE/CV collaboration",
  },
]

export default function WorkWithMePage() {
  return (
    <AppShell
      mobileTitle="Work with me"
      mobileBackHref="/"
      mainClassName="lg:py-9"
      railClassName="py-9"
      rightRail={
        <>
          <RailCard title="Direct email" size="lg" className="space-y-3">
            <p className="text-body-md text-on-surface-variant">
              Prefer to write directly?
            </p>
            <CopyEmailButton className="bg-surface-container-low px-4 py-2.5" />
          </RailCard>

          <RailCard title="Location & overlap" size="lg" muted className="space-y-3">
            <Chip tone="accent" className="text-label-sm">
              {IDENTITY.timezone}
            </Chip>
            <p className="text-title-md text-on-surface">{IDENTITY.location}</p>
            <p className="text-body-md text-on-surface-variant">
              {IDENTITY.overlapNote}
            </p>
          </RailCard>

          <RailCard title="How visitors usually reach out" size="lg">
            <ul className="space-y-3.5 text-body-md text-on-surface-variant">
              {VISITOR_TYPES.map((item) => (
                <li key={item.who} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-link"
                  />
                  <span>
                    <strong className="font-medium text-on-surface">
                      {item.who}:
                    </strong>{" "}
                    {item.what}
                  </span>
                </li>
              ))}
            </ul>
          </RailCard>
        </>
      }
    >
      <div className="mx-auto max-w-[720px] space-y-6 lg:space-y-8">
        <header className="space-y-3 lg:space-y-4">
          <p className="font-mono text-label-md tracking-wider text-link uppercase">
            Inquiry · Reply within 24 to 48 hours
          </p>
          <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            Work with me
          </h1>
          <p className="text-body-md text-on-surface-variant lg:text-body-lg">
            Tell me what you are hiring for, building, or researching. Share a
            few lines of context below.
          </p>
          <React.Suspense fallback={null}>
            <PrefilledTopicPill />
          </React.Suspense>
        </header>

        <section
          aria-label="Inquiry form"
          className={cn(cardClass, "p-5 lg:p-8")}
        >
          <React.Suspense fallback={<Skeleton className="h-96 w-full" />}>
            <WorkWithMeClient />
          </React.Suspense>
        </section>

        <section className={cn(mutedCardClass, "space-y-3 p-5 xl:hidden")}>
          <h2 className="font-sans text-title-md font-semibold text-on-surface">
            Prefer email?
          </h2>
          <CopyEmailButton />
        </section>
      </div>
    </AppShell>
  )
}
