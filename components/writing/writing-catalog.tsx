"use client"

import * as React from "react"
import Link from "next/link"
import { AppShell } from "@/components/shell/app-shell"
import {
  CopyEmailButton,
  RailCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import {
  cardClass,
  Chip,
  FilterPills,
  focusRing,
} from "@/components/system/primitives"
import { EmptyStateCard } from "@/components/system/empty-state-card"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PostCover } from "@/components/writing/post-cover"
import { WRITING_CATEGORIES } from "@/content/general"
import { categoryLabel, formatMonth } from "@/lib/content/format"
import { cn } from "@/lib/utils"

type CategoryFilter = (typeof WRITING_CATEGORIES)[number]["id"]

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

/**
 * Renders the whole Writing screen because the filter pills in the main column
 * and the topic chips in the right rail share one selection.
 */
export function WritingCatalog({ posts }: { posts: WritingPostSummary[] }) {
  const [category, setCategory] = React.useState<CategoryFilter>("all")
  const [query, setQuery] = React.useState("")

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

  function reset() {
    setQuery("")
    setCategory("all")
  }

  const search = (
    <Input
      type="search"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search by title or topic"
      aria-label="Search articles by title or topic"
      className="px-3.5 py-2"
    />
  )

  return (
    <AppShell
      mobileTitle="Writing"
      mainClassName="lg:py-9"
      railClassName="py-9"
      rightRail={
        <>
          <RailCard title="Topics & series" className="space-y-4 p-6">
            <div className="flex flex-wrap gap-2">
              {WRITING_CATEGORIES.filter((cat) => cat.id !== "all").map(
                (cat) => {
                  const active = category === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(active ? "all" : cat.id)}
                      className={cn(
                        "cursor-pointer rounded-lg px-3 py-1.5 font-mono text-label-md transition-colors duration-200 hover:bg-primary-fixed hover:text-link",
                        focusRing,
                        active
                          ? "bg-primary-fixed text-link"
                          : "bg-surface-container-low text-on-surface-variant"
                      )}
                    >
                      {cat.label} (
                      {posts.filter((post) => post.category === cat.id).length})
                    </button>
                  )
                }
              )}
            </div>
            {search}
          </RailCard>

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
      <header className="mb-6 lg:mb-8">
        <h1 className="mb-2 text-headline-lg-mobile text-on-surface lg:mb-3 lg:text-headline-lg">
          Writing
        </h1>
        <p className="mb-5 max-w-2xl text-body-md text-on-surface-variant lg:mb-6 lg:text-body-lg">
          Field notes on shipping web products, evaluating AI systems honestly,
          and engineering trade-offs.
        </p>
        <FilterPills
          label="Article categories"
          options={WRITING_CATEGORIES}
          value={category}
          onChange={setCategory}
        />
        <div className="mt-4 xl:hidden">{search}</div>
      </header>

      {filtered.length === 0 ? (
        <EmptyStateCard
          title={
            trimmedQuery
              ? `No articles matching "${trimmedQuery}"`
              : `No essays in ${categoryLabel(category)} yet`
          }
          description={
            trimmedQuery
              ? "Try a different keyword, or clear the search to see every article."
              : "New essays are added here once experiments and write-ups are verified. Clear the active filter to view all writing."
          }
          actionLabel={trimmedQuery ? "Clear search" : "Clear filter"}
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
        <div className="space-y-4 lg:space-y-5">
          {filtered.map((post) => (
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
    </AppShell>
  )
}
