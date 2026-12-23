import * as React from "react"
import { cardClass } from "@/components/system/primitives"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

interface EmptyStateCardProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  /** Optional second action, rendered next to the primary button. */
  secondary?: React.ReactNode
}

export function EmptyStateCard({
  title,
  description,
  actionLabel,
  onAction,
  secondary,
}: EmptyStateCardProps) {
  return (
    <div
      role="status"
      className={cn(
        cardClass,
        "flex flex-col items-center px-6 py-10 text-center lg:px-9 lg:py-12"
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-primary-fixed text-link">
        <Icon name="article" size={24} />
      </span>
      <h2 className="mt-4 text-headline-sm text-on-surface">{title}</h2>
      <p className="mt-1.5 max-w-md text-body-md text-on-surface-variant">
        {description}
      </p>
      {(actionLabel || secondary) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actionLabel && onAction && (
            <Button type="button" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondary}
        </div>
      )}
    </div>
  )
}
