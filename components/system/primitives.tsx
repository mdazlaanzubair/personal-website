import * as React from "react"
import Link from "next/link"
import { Icon, type IconName } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** White, softly elevated card. The default Stitch surface. */
export const cardClass =
  "rounded-card border border-outline-variant/50 bg-surface-container-lowest shadow-ambient"

/** Tinted, flat card used for secondary information. */
export const mutedCardClass =
  "rounded-card border border-outline-variant/40 bg-surface-container-low"

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"

export const textLinkClass = cn(
  "inline-flex items-center gap-1 rounded-sm text-link hover:underline",
  focusRing
)

interface ChipProps extends React.ComponentProps<"span"> {
  tone?: "accent" | "neutral"
}

export function Chip({ tone = "neutral", className, ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-lg px-2.5 py-1 font-mono text-label-md",
        tone === "accent"
          ? "bg-primary-fixed text-link"
          : "bg-surface-container-low text-on-surface-variant dark:bg-surface-container-high",
        className
      )}
      {...props}
    />
  )
}

export function SectionHeader({
  id,
  title,
  href,
  linkLabel,
}: {
  id: string
  title: string
  href: string
  linkLabel: string
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 id={id} className="text-headline-sm text-on-surface">
        {title}
      </h2>
      <Link
        href={href}
        className={cn(textLinkClass, "shrink-0 text-label-md lg:text-label-lg")}
      >
        {linkLabel}
        <Icon name="arrow_forward" className="size-[15px] lg:size-[18px]" />
      </Link>
    </div>
  )
}

/** Segmented filter pills shared by the Work and Writing catalogs. */
export function FilterPills<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  pillClassName,
}: {
  label: string
  options: ReadonlyArray<{ id: T; label: string }>
  value: T
  onChange: (value: T) => void
  className?: string
  pillClassName?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-5 flex [scrollbar-width:none] items-center gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {options.map((option) => {
        const active = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-label-md transition-colors duration-200 lg:text-label-lg",
              focusRing,
              active
                ? "bg-primary-fixed/60 text-link"
                : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
              pillClassName
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function IconBullet({
  icon,
  children,
}: {
  icon: IconName
  children: React.ReactNode
}) {
  return (
    <li className="flex items-start gap-2.5 text-body-md text-on-surface-variant">
      <Icon name={icon} className="mt-0.5 shrink-0 text-link" />
      <span>{children}</span>
    </li>
  )
}
