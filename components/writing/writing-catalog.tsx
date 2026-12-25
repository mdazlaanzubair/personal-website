"use client"

import * as React from "react"
import Link from "next/link"
import { AppShell } from "@/components/shell/app-shell"
import {
  CopyEmailButton,
  RailCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { cardClass, Chip } from "@/components/system/primitives"
import { EmptyStateCard } from "@/components/system/empty-state-card"
import { Button, buttonVariants } from "@/components/ui/button"
import { PostCover } from "@/components/writing/post-cover"
import { useWritingView } from "@/components/writing/use-writing-view"
import { WritingFilterBar } from "@/components/writing/writing-filter-bar"
import { WRITING_CATEGORIES } from "@/content/general"
import { categoryLabel, formatMonth } from "@/lib/content/format"
import { cn } from "@/lib/utils"

/** How far ahead of the reader the next articles are added. */
const LOAD_AHEAD = "800px"

export interface WritingPostSummary {
  slug: string
  category: string
  href: string
  frontmatter: {
    title: string
    description: string
    series?: string
    publishedAt: string
    readingTime: string
    tags: string[]
    coverImage?: string
  }
}

export function WritingCatalog({ posts }: { posts: WritingPostSummary[] }) {
  const { query, category, shown, setQuery, setCategory, showMore, reset } =
    useWritingView()
  const listRef = React.useRef<HTMLDivElement>(null)
  const moreRef = React.useRef<HTMLButtonElement>(null)
  const focusIndexRef = React.useRef<number | null>(null)

  const trimmedQuery = query.trim()

  const filtered = React.useMemo(() => {
    const terms = trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean)
    return posts.filter((post) => {
      if (category !== "all" && post.category !== category) return false
      const { title, description, series, tags } = post.frontmatter
      const haystack = [title, description, series ?? "", ...tags]
        .join(" ")
        .toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [posts, category, trimmedQuery])

  const visible = filtered.slice(0, shown)
  const hasMore = filtered.length > visible.length

  const loadNext = React.useEffectEvent(showMore)

  // Add the next articles before the reader reaches the end. Observing again
  // after each batch keeps going while the button is still within range.
  React.useEffect(() => {
    const button = moreRef.current
    if (!hasMore || !button) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadNext()
      },
      { rootMargin: `0px 0px ${LOAD_AHEAD} 0px` }
    )
    observer.observe(button)
    return () => observer.disconnect()
  }, [hasMore, shown])

  // After pressing the button, continue from the first article it added.
  React.useEffect(() => {
    if (focusIndexRef.current === null) return
    listRef.current?.children[focusIndexRef.current]
      ?.querySelector("a")
      ?.focus()
    focusIndexRef.current = null
  }, [shown])

  const topics = React.useMemo(
    () =>
      WRITING_CATEGORIES.map((cat) =>
        cat.id === "all"
          ? { id: cat.id, label: "All topics", count: posts.length }
          : {
              id: cat.id,
              label: cat.label,
              count: posts.filter((post) => post.category === cat.id).length,
            }
      ).filter((topic) => topic.id === "all" || topic.count > 0),
    [posts]
  )

  return (
    <AppShell
      mobileTitle="Writing"
      mainClassName="lg:py-9"
      railClassName="py-9"
      rightRail={
        <>
          <RailCard
            title="Editorial approach"
            muted
            className="space-y-2.5 p-6"
          >
            <p className="text-body-md text-on-surface-variant">
              Every piece focuses on mechanics, real trade-offs, and claims that
              hold up under review. No hype recaps.
            </p>
          </RailCard>

          <WorkWithMeRailCard
            title="Technical writing"
            description="Need practitioner-written engineering essays or documentation?"
            ctaLabel="Discuss technical writing"
            topic="writing"
            variant="accent"
            className="p-6"
          >
            <CopyEmailButton className="-mt-1 border-transparent bg-surface-container-low" />
          </WorkWithMeRailCard>
        </>
      }
    >
      <header className="mb-4 lg:mb-5">
        <h1 className="mb-2 text-headline-lg-mobile text-on-surface lg:mb-3 lg:text-headline-lg">
          Writing
        </h1>
        <p className="mb-5 max-w-2xl text-body-md text-on-surface-variant lg:mb-6 lg:text-body-lg">
          Field notes on shipping web products, evaluating AI systems honestly,
          and engineering trade-offs.
        </p>
        <WritingFilterBar
          query={query}
          onQueryChange={setQuery}
          topics={topics}
          topic={category}
          onTopicChange={setCategory}
        />
        <p
          aria-live="polite"
          className="mt-4 font-mono text-label-md text-on-surface-variant"
        >
          {filtered.length === posts.length
            ? `${posts.length} articles`
            : `${filtered.length} of ${posts.length} articles`}
        </p>
      </header>

      {filtered.length === 0 ? (
        <EmptyStateCard
          title={`No articles matching "${trimmedQuery}"${
            category === "all" ? "" : ` in ${categoryLabel(category)}`
          }`}
          description="Try a different keyword, or clear the search to see every article."
          actionLabel="Clear search"
          onAction={reset}
          secondary={
            <Link
              href="/research"
              className={buttonVariants({ variant: "outline" })}
            >
              Browse Research
            </Link>
          }
        />
      ) : (
        <div ref={listRef} className="space-y-4 lg:space-y-5">
          {visible.map((post) => (
            <article
              key={post.href}
              className={cn(
                cardClass,
                "group relative flex reveal flex-col gap-4 p-5 transition-colors duration-200 hover:border-outline-variant sm:flex-row-reverse sm:items-center sm:gap-6 lg:p-6"
              )}
            >
              {post.frontmatter.coverImage && (
                <PostCover
                  src={post.frontmatter.coverImage}
                  className="w-full sm:w-52"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <Chip
                    tone={
                      post.category === "ai-evaluation" ? "accent" : "neutral"
                    }
                    className={
                      post.category === "ai-evaluation"
                        ? undefined
                        : "bg-surface-container"
                    }
                  >
                    {categoryLabel(post.category)}
                  </Chip>
                  <span className="font-mono text-label-md text-on-surface-variant">
                    <time dateTime={post.frontmatter.publishedAt}>
                      {formatMonth(post.frontmatter.publishedAt)}
                    </time>{" "}
                    · {post.frontmatter.readingTime}
                  </span>
                </div>
                <h2 className="mb-2 text-headline-sm text-on-surface">
                  <Link
                    href={post.href}
                    className="transition-colors duration-200 outline-none group-hover:text-link after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {post.frontmatter.title}
                  </Link>
                </h2>
                <p className="line-clamp-3 text-body-md text-on-surface-variant">
                  {post.frontmatter.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-6 flex justify-center">
          <Button
            ref={moreRef}
            type="button"
            variant="outline"
            onClick={() => {
              focusIndexRef.current = visible.length
              showMore()
            }}
          >
            Show more articles
          </Button>
        </div>
      )}
    </AppShell>
  )
}
