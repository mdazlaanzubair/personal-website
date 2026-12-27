import * as React from "react"
import { cn } from "@/lib/utils"

/** Tinted strip of label and value pairs. */
export function Facts({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-low p-4",
        className
      )}
      {...props}
    />
  )
}

export function Fact({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1">
      <dt className="text-label-sm tracking-wider text-on-surface-variant uppercase">
        {label}
      </dt>
      <dd className="font-mono text-[12px] leading-snug font-medium text-on-surface">
        {children}
      </dd>
    </div>
  )
}
