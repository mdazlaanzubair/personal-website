"use client"

import * as React from "react"
import { Icon } from "@/components/ui/icon"
import { focusRing } from "@/components/system/primitives"
import { cn } from "@/lib/utils"

interface PaperFooterProps {
  title: string
  /** Primary links for the paper. */
  children: React.ReactNode
  /** Citation details, collapsed by default but always present in the HTML. */
  details: React.ReactNode
}

export function PaperFooter({ title, children, details }: PaperFooterProps) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {children}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`Details: ${title}`}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "ml-auto inline-flex cursor-pointer items-center gap-1 rounded-sm text-label-lg text-on-surface-variant transition-colors duration-200 hover:text-on-surface",
            focusRing
          )}
        >
          Details
          <Icon
            name="chevron_right"
            size={18}
            className={cn(
              "transition-transform duration-200",
              open ? "-rotate-90" : "rotate-90"
            )}
          />
        </button>
      </div>
      <div id={id} hidden={!open}>
        {details}
      </div>
    </>
  )
}
