import * as React from "react"
import { Inbox } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface EmptyStateCardProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  compact?: boolean
}

export function EmptyStateCard({
  title,
  description,
  actionLabel,
  onAction,
  compact = false,
}: EmptyStateCardProps) {
  return (
    <Card
      size="sm"
      className="border-dashed border-border bg-secondary/40 text-center"
    >
      <CardContent
        className={
          compact
            ? "flex flex-col items-center gap-2 py-4"
            : "flex flex-col items-center gap-3 py-10"
        }
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
          <Inbox className="size-5" />
        </span>
        <div className="max-w-sm space-y-1">
          <h3 className="font-heading text-sm font-semibold text-foreground">
            {title}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {actionLabel && onAction && (
          <Button type="button" variant="outline" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
