"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Briefcase,
  FlaskConical,
  Home,
  PenLine,
  Send,
  User,
} from "lucide-react"
import { IDENTITY } from "@/content/general"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useInquiryOverlay } from "@/components/inquiry/inquiry-context"
import { ThemeToggle } from "./theme-toggle"

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  match: (pathname: string) => boolean
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Home",
    icon: Home,
    match: (p) => p === "/",
  },
  {
    href: "/work",
    label: "Work",
    icon: Briefcase,
    match: (p) => p === "/work" || p.startsWith("/work/"),
  },
  {
    href: "/research",
    label: "Research",
    icon: FlaskConical,
    match: (p) => p === "/research",
  },
  {
    href: "/writing",
    label: "Writing",
    icon: PenLine,
    match: (p) => p === "/writing" || p.startsWith("/writing/"),
  },
  {
    href: "/about",
    label: "About",
    icon: User,
    match: (p) => p === "/about",
  },
]

function BrandMark() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border">
      <Image
        src={IDENTITY.logoLight}
        alt="AZ monogram"
        width={24}
        height={24}
        priority
        className="hidden size-5 object-contain dark:block"
      />
      <Image
        src={IDENTITY.logoDark}
        alt="AZ monogram"
        width={24}
        height={24}
        priority
        className="size-5 object-contain dark:hidden"
      />
    </span>
  )
}

interface AppShellProps {
  children: React.ReactNode
  rightRail?: React.ReactNode
  mobileTitle?: string
}

export function AppShell({ children, rightRail, mobileTitle }: AppShellProps) {
  const pathname = usePathname() || "/"
  const { openInquiry } = useInquiryOverlay()

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile & Tablet Sticky Top Bar (<1024px) */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between gap-2 px-4 sm:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-85"
          >
            <BrandMark />
            <span className="truncate font-heading text-sm font-semibold tracking-tight text-foreground">
              {mobileTitle || IDENTITY.shortName}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle compact />
            <Button
              type="button"
              size="sm"
              className="rounded-full px-3.5 text-xs font-medium"
              onClick={() => openInquiry("role")}
            >
              Work with me
            </Button>
          </div>
        </div>
      </header>

      {/* Responsive Container: Centered 680px on Mobile/Tablet, 3-Column 1440px on Desktop */}
      <div className="mx-auto max-w-[680px] lg:grid lg:max-w-[1440px] lg:grid-cols-[240px_minmax(0,1fr)_320px] lg:items-start lg:gap-6 lg:px-6 xl:gap-8 xl:px-8">
        {/* LEFT COLUMN: Sticky 240px Desktop Sidebar */}
        <aside
          aria-label="Primary sidebar"
          className="sticky top-0 hidden h-screen w-[240px] flex-col justify-between py-7 lg:flex"
        >
          <div className="space-y-7">
            <Link
              href="/"
              className="group flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-secondary/70"
            >
              <BrandMark />
              <div className="min-w-0">
                <div className="truncate font-heading text-sm leading-tight font-semibold text-foreground">
                  {IDENTITY.shortName}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {IDENTITY.role}
                </div>
              </div>
            </Link>

            <nav aria-label="Primary navigation" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname)
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-accent font-semibold text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="space-y-2.5 pt-1">
              <Button
                type="button"
                className="w-full justify-center"
                onClick={() => openInquiry("role")}
              >
                <Send className="size-3.5" />
                Work with me
              </Button>
              <Link
                href="/work-with-me"
                className="block text-center text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                Open full inquiry page
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <Separator />
            <ThemeToggle />
            <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
              <span className="font-mono">{IDENTITY.handle}</span>
              <span>{IDENTITY.timezone.split(" ")[0]}</span>
            </div>
          </div>
        </aside>

        {/* CENTER COLUMN: Primary Editorial Reading & Content Stream */}
        <main className="min-h-[calc(100vh-3.5rem)] min-w-0 px-4 pt-6 pb-28 sm:px-6 lg:min-h-screen lg:border-x lg:border-border lg:px-6 lg:py-8 xl:px-9">
          {children}
        </main>

        {/* RIGHT COLUMN: Sticky 320px Context-Aware Rail */}
        <aside
          aria-label="Contextual sidebar"
          className="sticky top-0 hidden max-h-screen w-[320px] space-y-5 overflow-y-auto py-7 lg:block"
        >
          {rightRail}
        </aside>
      </div>

      {/* Mobile & Tablet Floating Pill Bottom Navigation Dock (<1024px) */}
      <nav
        aria-label="Mobile navigation"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 lg:hidden"
      >
        <div className="pointer-events-auto mx-auto grid h-16 max-w-[440px] grid-cols-5 items-center rounded-full border border-border/80 bg-card/95 px-2 shadow-[0_10px_30px_-8px_rgba(26,27,35,0.18)] backdrop-blur-md dark:border-border dark:bg-card/95 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]">
          {[
            NAV_ITEMS[0], // Home
            NAV_ITEMS[1], // Work
            NAV_ITEMS[4], // About (Center Logo Button)
            NAV_ITEMS[2], // Research
            NAV_ITEMS[3], // Writing
          ].map((item) => {
            const active = item.match(pathname)
            const isCenterAbout = item.href === "/about"

            if (isCenterAbout) {
              return (
                <div
                  key={item.href}
                  className="flex items-center justify-center"
                >
                  <Link
                    href={item.href}
                    aria-label="About"
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex size-[52px] items-center justify-center rounded-full transition-all duration-200 active:scale-95",
                      active
                        ? "bg-gradient-to-b from-[#1D4ED8] to-[#0037B0] shadow-[0_8px_20px_-4px_rgba(0,55,176,0.55)] ring-2 ring-primary/35"
                        : "bg-gradient-to-b from-[#2B2D3A] to-[#11131B] shadow-[0_8px_18px_-4px_rgba(17,19,27,0.45)] ring-1 ring-white/15 ring-inset hover:opacity-90 dark:from-[#FFFFFF] dark:to-[#E2E1ED] dark:shadow-[0_8px_22px_-4px_rgba(255,255,255,0.28)] dark:ring-white/80"
                    )}
                  >
                    {active ? (
                      <Image
                        src={IDENTITY.logoLight}
                        alt="About Muhammad Azlaan Zubair"
                        width={26}
                        height={26}
                        priority
                        className="size-6 object-contain"
                      />
                    ) : (
                      <>
                        <Image
                          src={IDENTITY.logoLight}
                          alt="About Muhammad Azlaan Zubair"
                          width={26}
                          height={26}
                          priority
                          className="size-6 object-contain dark:hidden"
                        />
                        <Image
                          src={IDENTITY.logoDark}
                          alt="About Muhammad Azlaan Zubair"
                          width={26}
                          height={26}
                          priority
                          className="hidden size-6 object-contain dark:block"
                        />
                      </>
                    )}
                    <span className="sr-only">About</span>
                  </Link>
                </div>
              )
            }

            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium transition-colors",
                  active
                    ? "font-semibold text-primary dark:text-[#93C5FD]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-[18px]" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
