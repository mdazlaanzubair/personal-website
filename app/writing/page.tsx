import type { Metadata } from "next"
import { AppShell } from "@/components/shell/app-shell"
import { WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { WritingCatalog } from "@/components/writing/writing-catalog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE_URL } from "@/content/general"
import { getAllWritingPosts } from "@/lib/content/loader"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Pragmatic technical essays on production LLM systems, prompt structure, token pricing, local AI economics, and engineering reliability.",
  alternates: {
    canonical: `${SITE_URL}/writing`,
  },
}

export default function WritingPage() {
  const posts = getAllWritingPosts()
  const postSummaries = posts.map((post) => ({
    slug: post.slug,
    category: post.category,
    href: post.href,
    frontmatter: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      series: post.frontmatter.series,
      publishedAt: post.frontmatter.publishedAt,
      readingTime: post.frontmatter.readingTime,
      tags: post.frontmatter.tags,
      coverImage: post.frontmatter.coverImage,
      featured: post.frontmatter.featured,
    },
  }))
  const seriesSet = Array.from(
    new Set(posts.map((p) => p.frontmatter.series).filter(Boolean) as string[])
  )

  return (
    <AppShell
      mobileTitle="Writing"
      rightRail={
        <>
          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Topics &amp; series
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {seriesSet.map((series) => (
                <div
                  key={series}
                  className="flex items-center justify-between rounded-lg bg-secondary/60 px-2.5 py-2"
                >
                  <span className="font-medium text-foreground">{series}</span>
                  <span className="font-mono text-[11px] text-primary">
                    {posts.filter((p) => p.frontmatter.series === series).length}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Editorial approach
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-muted-foreground">
              Every article focuses on mechanics, real trade-offs, and claims
              that hold up under scrutiny from senior engineers. Zero hype
              recaps, zero filler, and explicit boundaries on every estimate.
            </CardContent>
          </Card>

          <WorkWithMeRailCard
            title="Technical writing"
            description="Need a deeply researched technical guide, benchmark breakdown, or engineering article for developers?"
            ctaLabel="Discuss technical writing"
            topic="writing"
          />
        </>
      }
    >
      <div className="space-y-6">
        <header className="space-y-2">
          <Badge variant="default">Technical Notes &amp; Guides</Badge>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            Writing
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Notes from shipping production web and AI interfaces: prompt
            structure, token economics, local model sizing, and CI/CD
            reliability.
          </p>
        </header>

        <WritingCatalog posts={postSummaries} />
      </div>
    </AppShell>
  )
}
