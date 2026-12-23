"use client"

import * as React from "react"
import { ViewTransition } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { IDENTITY } from "@/content/general"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Icon, type IconName } from "@/components/ui/icon"
import { focusRing } from "@/components/system/primitives"
import { useInquiryOverlay } from "@/components/inquiry/inquiry-context"
import { ThemeToggle } from "./theme-toggle"

interface NavItem {
  href: string
  label: string
  icon: IconName
  activeIcon?: IconName
  mobileIcon?: IconName
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home", activeIcon: "home-fill" },
  { href: "/work", label: "Work", icon: "work" },
  { href: "/research", label: "Research", icon: "science" },
  {
    href: "/writing",
    label: "Writing",
    icon: "edit_note",
    mobileIcon: "article",
  },
  { href: "/about", label: "About", icon: "person", activeIcon: "person-fill" },
]

function isActive(href: string, pathname: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`)
}

function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary shadow-cobalt",
        className
      )}
    >
      <Image
        src={IDENTITY.logoLight}
        alt="AZ monogram"
        width={24}
        height={24}
        priority
        className="size-[72%] object-contain"
      />
    </span>
  )
}

function DockLink({ href, pathname }: { href: string; pathname: string }) {
  const item = NAV_ITEMS.find((entry) => entry.href === href)
  if (!item) return null

  const active = isActive(href, pathname)
  const icon = item.mobileIcon ?? item.icon

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl py-1.5 transition duration-150 active:scale-95",
        focusRing,
        active
          ? "font-semibold text-link"
          : "font-medium text-on-surface-variant hover:text-on-surface"
      )}
    >
      <Icon name={active ? (item.activeIcon ?? icon) : icon} size={24} />
      <span className="text-[0.6875rem] leading-4 min-[360px]:text-[0.75rem]">
        {item.label}
      </span>
    </Link>
  )
}

interface AppShellProps {
  children: React.ReactNode
  rightRail?: React.ReactNode
  /** Current section, shown after the AZ mark on small screens. */
  mobileTitle?: string
  /** When set, the small-screen header shows a back arrow to this route. */
  mobileBackHref?: string
  mainClassName?: string
  railClassName?: string
}

export function AppShell({
  children,
  rightRail,
  mobileTitle,
  mobileBackHref,
  mainClassName,
  railClassName,
}: AppShellProps) {
  const pathname = usePathname() || "/"
  const { openInquiry } = useInquiryOverlay()

  return (
    // Must stay the outermost element: React only runs enter/exit on a page
    // change when no DOM node sits above it in the page.
    <ViewTransition default="none" enter="page-enter" exit="page-exit">
      <div className="min-h-screen bg-surface text-on-surface">
        {/* Small-screen top bar */}
        <header className="sticky top-0 z-40 border-b border-outline-variant/30 bg-surface/95 backdrop-blur-md [view-transition-name:site-header] lg:hidden">
          <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between gap-2 px-5">
            {mobileBackHref ? (
              <Link
                href={mobileBackHref}
                className={cn(
                  "flex min-w-0 items-center gap-4 rounded-lg",
                  focusRing
                )}
              >
                <Icon name="arrow_back" size={20} className="shrink-0" />
                <span className="truncate text-title-lg font-semibold tracking-tight">
                  {mobileTitle}
                </span>
              </Link>
            ) : (
              <Link
                href="/"
                className={cn(
                  "flex min-w-0 items-center gap-2.5 rounded-lg",
                  focusRing
                )}
              >
                <BrandMark className="size-8 rounded-lg shadow-none" />
                {mobileTitle ? (
                  <span className="flex min-w-0 items-center gap-2.5">
                    {/* <span className="text-title-lg font-semibold">AZ</span> */}
                    <span aria-hidden="true" className="text-outline-variant">
                      /
                    </span>
                    <span className="truncate text-title-md">
                      {mobileTitle}
                    </span>
                  </span>
                ) : (
                  <span className="truncate text-title-lg font-semibold tracking-tight">
                    {IDENTITY.shortName}
                  </span>
                )}
              </Link>
            )}

            <div className="flex shrink-0 items-center gap-1">
              <ThemeToggle />
              <Button
                type="button"
                variant="gradient"
                size="sm"
                onClick={() => openInquiry("role")}
              >
                Work with me
              </Button>
            </div>
          </div>
        </header>

        {/* One column, then sidebar + content (lg), then the full three columns (xl) */}
        <div className="mx-auto max-w-[680px] lg:grid lg:max-w-[1440px] lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:px-8 xl:grid-cols-[240px_minmax(0,1fr)_320px]">
          <aside
            aria-label="Primary sidebar"
            className="sticky top-0 hidden h-screen w-60 flex-col justify-between overflow-y-auto px-6 py-8 [view-transition-name:site-sidebar] lg:flex"
          >
            <div className="space-y-8">
              <Link
                href="/"
                className={cn("flex items-center gap-3 rounded-xl", focusRing)}
              >
                <BrandMark />
                <span className="min-w-0">
                  <span className="block truncate text-label-lg font-semibold">
                    {IDENTITY.fullName}
                  </span>
                  <span className="block text-label-md text-on-surface-variant">
                    {IDENTITY.role}
                  </span>
                </span>
              </Link>

              <nav aria-label="Primary" className="space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href, pathname)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-label-lg transition-colors duration-200 active:scale-[0.98]",
                        focusRing,
                        active
                          ? "bg-primary-fixed/30 font-semibold text-link"
                          : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                      )}
                    >
                      <Icon
                        name={
                          active ? (item.activeIcon ?? item.icon) : item.icon
                        }
                        size={20}
                        className="shrink-0"
                      />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              <Button
                type="button"
                variant={pathname === "/" ? "gradient" : "default"}
                className={cn(
                  "w-full",
                  pathname === "/" && "py-2.75",
                  pathname === "/work-with-me" &&
                    "ring-2 ring-primary-fixed ring-offset-2 ring-offset-surface"
                )}
                onClick={() => openInquiry("role")}
              >
                Work with me
              </Button>
            </div>

            <div className="flex items-center justify-between pl-3 text-label-md text-on-surface-variant">
              <span className="flex items-center gap-1">
                <Icon name="alternate_email" size={12} />
                {IDENTITY.handle}
              </span>
              <ThemeToggle />
            </div>
          </aside>

          <main
            className={cn(
              "min-w-0 px-5 pt-6 pb-32 lg:min-h-screen lg:border-x lg:border-outline-variant/60 lg:px-9 lg:py-10",
              mainClassName
            )}
          >
            {children}
          </main>

          <aside
            aria-label="Contextual sidebar"
            className={cn(
              "sticky top-0 hidden h-screen [scrollbar-width:thin] space-y-5 overflow-y-auto py-10 xl:block",
              railClassName
            )}
          >
            {rightRail}
          </aside>
        </div>

        {/* Small-screen floating dock: two links, the AZ mark (About), two links */}
        <nav
          aria-label="Mobile"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] [view-transition-name:site-dock] lg:hidden"
        >
          <div className="pointer-events-auto mx-auto max-w-[440px] rounded-[2rem] border border-surface-container-lowest bg-surface-container/80 p-1.5 shadow-[0_8px_32px_rgba(26,27,35,0.14)] backdrop-blur-xl dark:border-outline-variant/40 dark:shadow-overlay">
            <div className="grid grid-cols-5 items-center rounded-[1.625rem] bg-surface-container-lowest px-1.5 py-2">
              <DockLink href="/" pathname={pathname} />
              <DockLink href="/work" pathname={pathname} />
              <Link
                href="/about"
                aria-label="About"
                aria-current={isActive("/about", pathname) ? "page" : undefined}
                className={cn(
                  "justify-self-center rounded-full transition-transform duration-150 active:scale-95",
                  focusRing
                )}
              >
                <BrandMark
                  className={cn(
                    "size-12 rounded-full shadow-[0_8px_20px_rgba(0,55,176,0.32)] min-[360px]:size-14 dark:shadow-cobalt",
                    isActive("/about", pathname) &&
                      "ring-2 ring-link ring-offset-2 ring-offset-surface-container-lowest"
                  )}
                />
              </Link>
              <DockLink href="/research" pathname={pathname} />
              <DockLink href="/writing" pathname={pathname} />
            </div>
          </div>
        </nav>
      </div>
    </ViewTransition>
  )
}
