"use client"

import * as React from "react"
import { RailCard } from "@/components/shell/right-rail-cards"
import { focusRing } from "@/components/system/primitives"
import type { TocHeading } from "@/lib/content/schemas"
import { cn } from "@/lib/utils"

interface TocCardProps {
  headings: TocHeading[]
  /** Case studies number their sections and highlight the active row. */
  numbered?: boolean
  className?: string
}

function useActiveHeading(ids: string[]) {
  const [active, setActive] = React.useState(ids[0])
  const key = ids.join("|")

  React.useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const update = () => {
      // The last heading above the reading line is the section in view.
      const passed = elements.filter(
        (el) => el.getBoundingClientRect().top <= 140
      )
      setActive((passed.at(-1) ?? elements[0]).id)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [key])

  return active
}

export function TocCard({
  headings,
  numbered = false,
  className,
}: TocCardProps) {
  // Sub-sections would make the rail taller than the article, so list h2s only.
  const sections = headings.filter((heading) => heading.level === 2)
  const active = useActiveHeading(sections.map((heading) => heading.id))

  if (sections.length === 0) return null

  return (
    <RailCard title="On this page" className={className}>
      <nav aria-label="Table of contents">
        <ul className={numbered ? "space-y-1.5" : "space-y-2.5"}>
          {sections.map((heading, index) => {
            const isActive = heading.id === active
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-lg text-body-md transition-colors duration-200",
                    focusRing,
                    numbered && "-mx-1 px-3 py-1.5",
                    isActive
                      ? "font-medium text-link"
                      : "text-on-surface-variant hover:text-on-surface",
                    numbered &&
                      (isActive
                        ? "bg-primary-fixed/60"
                        : "hover:bg-surface-container-low")
                  )}
                >
                  {numbered && `${index + 1}. `}
                  {heading.text}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </RailCard>
  )
}
