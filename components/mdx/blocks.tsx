import * as React from "react"
import { cardClass } from "@/components/system/primitives"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** Blocks available inside case study and article MDX. */

export function Metrics({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      {children}
    </div>
  )
}

export function Metric({
  value,
  note,
  label,
}: {
  value: string
  note?: string
  label: string
}) {
  return (
    <div className={cn(cardClass, "space-y-2 p-5")}>
      <div className="font-mono text-[24px] leading-tight font-medium text-link">
        {value}
      </div>
      {note && (
        <div className="font-mono text-[11px] leading-4 text-on-surface-variant">
          ({note})
        </div>
      )}
      <p className="text-body-md text-on-surface">{label}</p>
    </div>
  )
}

export function Cards({
  children,
  columns = "1",
}: {
  children: React.ReactNode
  columns?: "1" | "2"
}) {
  return (
    <div
      className={cn(
        "not-prose my-6 grid grid-cols-1 gap-4",
        columns === "2" && "md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
      )}
    >
      {children}
    </div>
  )
}

export function InfoCard({
  title,
  badge,
  children,
}: {
  title?: string
  badge?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn(cardClass, "space-y-2 p-5 lg:p-6")}>
      {badge && (
        <span className="mb-1 inline-block rounded-lg bg-primary-fixed px-2.5 py-1 font-mono text-label-md text-link">
          {badge}
        </span>
      )}
      {title && <h3 className="text-headline-sm text-on-surface">{title}</h3>}
      <div
        className={cn(
          "space-y-2 text-on-surface-variant",
          badge ? "text-body-md" : "text-body-md lg:text-body-lg"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function CheckList({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(cardClass, "not-prose my-6 p-5 lg:p-6")}>
      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">{children}</ul>
    </div>
  )
}

export function Check({
  children,
  wide,
}: {
  children: React.ReactNode
  wide?: boolean
}) {
  return (
    <li
      className={cn(
        "flex items-start gap-2.5 text-body-md text-on-surface",
        wide && "sm:col-span-2"
      )}
    >
      <Icon name="check_circle" className="mt-0.5 shrink-0 text-link" />
      <span className="[&>p]:inline">{children}</span>
    </li>
  )
}

export function Layers({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(cardClass, "not-prose my-6 p-4 lg:p-6")}>{children}</div>
  )
}

const LAYER_TONES = {
  plain: {
    box: "bg-surface border-outline-variant/60",
    title: "text-link",
    badge: "bg-primary-fixed text-link",
  },
  gate: {
    box: "bg-primary-fixed/40 border-link/30",
    title: "text-link",
    badge: "bg-primary text-primary-foreground",
  },
  muted: {
    box: "bg-surface-container-low border-outline-variant/60",
    title: "text-on-surface",
    badge:
      "bg-surface-container-lowest border border-outline-variant text-on-surface-variant",
  },
} as const

export function Layer({
  title,
  badge,
  tone = "plain",
  items,
  children,
}: {
  title: string
  badge: string
  tone?: keyof typeof LAYER_TONES
  /** Pipe-separated steps, numbered in order. */
  items?: string
  children: React.ReactNode
}) {
  const styles = LAYER_TONES[tone]

  return (
    <div className="group/layer">
      <div className={cn("space-y-3 rounded-2xl border p-4 lg:p-5", styles.box)}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-label-md tracking-wider uppercase",
              styles.title
            )}
          >
            {title}
          </span>
          <span
            className={cn(
              "rounded-lg px-2.5 py-0.5 font-mono text-[11px] leading-4",
              styles.badge
            )}
          >
            {badge}
          </span>
        </div>
        <div className="text-body-md text-on-surface-variant">{children}</div>
        {items && (
          <ol className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
            {items.split("|").map((item, index) => (
              <li
                key={item}
                className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest px-3 py-2 font-mono text-[11px] leading-4 text-on-surface"
              >
                {String(index + 1).padStart(2, "0")}. {item.trim()}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div
        aria-hidden="true"
        className="mx-auto h-5 w-px bg-outline-variant group-last/layer:hidden"
      />
    </div>
  )
}
