import Link from "next/link"
import { AppShell } from "@/components/shell/app-shell"
import {
  CopyEmailButton,
  RailCard,
  VerifiedLinksCard,
} from "@/components/shell/right-rail-cards"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import {
  cardClass,
  focusRing,
  mutedCardClass,
} from "@/components/system/primitives"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

const DESTINATIONS = [
  {
    href: "/work",
    title: "Selected Work",
    description: "PM Workbench AI, Banking Copilot, Cobone, YallaCompare",
  },
  {
    href: "/research",
    title: "Research Hub",
    description: "Published 2026 papers and Academic CV",
  },
  {
    href: "/writing",
    title: "Writing",
    description: "Technical essays on production AI systems",
  },
  {
    href: "/about",
    title: "About & Resume",
    description: "Experience timeline and Resume PDF",
  },
]

export default function NotFound() {
  return (
    <AppShell
      mobileTitle="404"
      mainClassName="lg:flex lg:flex-col lg:justify-center"
      rightRail={
        <>
          <RailCard title="Need a specific link?" size="lg">
            <p className="text-body-md text-on-surface-variant">
              If you followed a broken link from a resume, paper, or LinkedIn
              post, let me know.
            </p>
            <CopyEmailButton className="bg-surface-container-low" />
          </RailCard>
          <VerifiedLinksCard />
        </>
      }
    >
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <section className={cn(cardClass, "p-6 text-center lg:p-10")}>
          <p className="mb-6 inline-flex rounded-full bg-primary-fixed px-3 py-1 font-mono text-label-md tracking-wide text-link">
            404 · PAGE NOT FOUND
          </p>
          <h1 className="mb-4 text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            This page does not exist
          </h1>
          <p className="mx-auto mb-8 max-w-lg text-body-md text-on-surface-variant lg:text-body-lg">
            The link may be outdated or moved during the site consolidation.
            Here are the main places to continue.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/" className={buttonVariants()}>
              Return home
              <Icon name="arrow_forward" />
            </Link>
            <InquiryCtaButton variant="outline">Work with me</InquiryCtaButton>
          </div>
        </section>

        <section aria-labelledby="destinations-heading" className="space-y-4">
          <h2
            id="destinations-heading"
            className="px-1 font-sans text-label-md tracking-wider text-on-surface-variant uppercase"
          >
            Popular destinations
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
            {DESTINATIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  mutedCardClass,
                  "group space-y-3 p-5 transition-colors duration-200 hover:border-link/50 hover:bg-surface-container lg:p-6",
                  focusRing
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="font-heading text-headline-sm text-on-surface transition-colors group-hover:text-link">
                    {item.title}
                  </span>
                  <Icon
                    name="arrow_outward"
                    size={20}
                    className="shrink-0 text-on-surface-variant group-hover:text-link"
                  />
                </span>
                <span className="block text-body-md text-on-surface-variant">
                  {item.description}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
