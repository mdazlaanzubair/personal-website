"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Clock, Pin, Search, X } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { EmptyStateCard } from "@/components/system/empty-state-card"
import { WRITING_CATEGORIES } from "@/content/general"

type CategoryFilter = (typeof WRITING_CATEGORIES)[number]["id"]

const CATEGORY_LABELS: Record<string, string> = {
  "ai-evaluation": "AI & Evaluation",
  "product-frontend": "Product & Frontend",
  "research-notes": "Research Notes",
}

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
    featured: boolean
  }
}

interface WritingCatalogProps {
  posts: WritingPostSummary[]
}

export function WritingCatalog({ posts }: WritingCatalogProps) {
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilter>("all")
  const [query, setQuery] = React.useState("")

  const normalizedQuery = query.trim().toLowerCase()

  const matchesQuery = React.useCallback(
    (post: WritingPostSummary) => {
      if (!normalizedQuery) return true
      const terms = normalizedQuery.split(/\s+/).filter(Boolean)
      const haystack = [
        post.frontmatter.title,
        post.frontmatter.description,
        post.frontmatter.series ?? "",
        ...post.frontmatter.tags,
      ]
        .join(" ")
        .toLowerCase()

      return terms.every((term) => haystack.includes(term))
    },
    [normalizedQuery]
  )

  const searchFiltered = React.useMemo(
    () => posts.filter(matchesQuery),
    [posts, matchesQuery]
  )

  const filtered = React.useMemo(
    () =>
      activeCategory === "all"
        ? searchFiltered
        : searchFiltered.filter((post) => post.category === activeCategory),
    [searchFiltered, activeCategory]
  )

  return (
    <div className="space-y-6">
      {/* Static Client-Side Search + Category Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, tag, or topic..."
            aria-label="Search articles by title or tags"
            className="pr-9 pl-9"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 -translate-y-1/2"
            >
              <X className="size-3.5" />
            </Button>
          )}
        </div>

        <Tabs
          value={activeCategory}
          onValueChange={(value) => {
            if (
              value === "all" ||
              value === "ai-evaluation" ||
              value === "product-frontend" ||
              value === "research-notes"
            ) {
              setActiveCategory(value)
            }
          }}
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 sm:w-fit">
            {WRITING_CATEGORIES.map((cat) => {
              const count =
                cat.id === "all"
                  ? searchFiltered.length
                  : searchFiltered.filter((p) => p.category === cat.id).length
              return (
                <TabsTrigger key={cat.id} value={cat.id} className="flex-none">
                  {cat.label} ({count})
                </TabsTrigger>
              )
            })}
          </TabsList>
        </Tabs>
      </div>

      {filtered.length === 0 ? (
        normalizedQuery ? (
          <EmptyStateCard
            title={`No articles matching "${query.trim()}"`}
            description="Try a different keyword or tag, or clear your search filter to see all published articles."
            actionLabel="Clear search & filters"
            onAction={() => {
              setQuery("")
              setActiveCategory("all")
            }}
          />
        ) : (
          <EmptyStateCard
            title="No essays in this category yet"
            description="Research notes are being migrated and drafted from active 2026 manuscripts. Browse all published articles or check the Research page in the meantime."
            actionLabel="View all articles"
            onAction={() => setActiveCategory("all")}
          />
        )
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => (
            <Link key={post.href} href={post.href} className="group block">
              <Card
                size="sm"
                className="transition-colors group-hover:border-primary/45"
              >
                {post.frontmatter.coverImage && (
                  <div className="overflow-hidden border-b border-border bg-secondary/40">
                    <Image
                      src={post.frontmatter.coverImage}
                      alt={post.frontmatter.title}
                      width={1200}
                      height={630}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </div>
                )}
                <CardHeader className="gap-2 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {post.frontmatter.featured && (
                        <Badge variant="primary" className="gap-1">
                          <Pin className="size-3" />
                          Featured
                        </Badge>
                      )}
                      <Badge variant="default">
                        {CATEGORY_LABELS[post.category] ?? post.category}
                      </Badge>
                      {post.frontmatter.series && (
                        <Badge variant="secondary" className="text-[11px]">
                          {post.frontmatter.series}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                      <time dateTime={post.frontmatter.publishedAt}>
                        {post.frontmatter.publishedAt}
                      </time>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3" />
                        {post.frontmatter.readingTime}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg leading-snug transition-colors group-hover:text-primary dark:group-hover:text-[#93C5FD]">
                      {post.frontmatter.title}
                    </CardTitle>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary dark:group-hover:text-[#93C5FD]" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {post.frontmatter.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.frontmatter.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="font-mono text-[10px]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
