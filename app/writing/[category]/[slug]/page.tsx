import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Clock, PenLine } from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { TocCard } from "@/components/system/toc-card"
import { MdxContent } from "@/components/mdx/mdx-content"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IDENTITY, SITE_URL } from "@/content/general"
import { getAllWritingPosts, getWritingPost } from "@/lib/content/loader"
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld"

const CATEGORY_LABELS: Record<string, string> = {
  "ai-evaluation": "AI & Evaluation",
  "product-frontend": "Product & Frontend",
  "research-notes": "Research Notes",
}

export const dynamicParams = false

export function generateStaticParams() {
  return getAllWritingPosts().map((post) => ({
    category: post.category,
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { category, slug } = await params
  const post = getWritingPost(category, slug)
  if (!post) return {}

  const url = `${SITE_URL}${post.href}`
  const socialImage = post.frontmatter.ogImage || post.frontmatter.coverImage

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.publishedAt,
      modifiedTime: post.frontmatter.updatedAt || post.frontmatter.publishedAt,
      authors: [IDENTITY.fullName],
      tags: post.frontmatter.tags,
      ...(socialImage
        ? {
            images: [
              {
                url: socialImage,
                alt: post.frontmatter.title,
              },
            ],
          }
        : {}),
    },
  }
}

export default async function WritingArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const post = getWritingPost(category, slug)
  if (!post) notFound()

  const related = getAllWritingPosts()
    .filter((p) => p.href !== post.href)
    .slice(0, 2)

  const categoryLabel = CATEGORY_LABELS[post.category] ?? post.category
  const url = `${SITE_URL}${post.href}`

  return (
    <AppShell
      mobileTitle="Writing"
      rightRail={
        <>
          <TocCard headings={post.toc} />
          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Article details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                <span className="text-muted-foreground">Author</span>
                <span className="font-medium text-foreground">
                  {IDENTITY.fullName}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                <span className="text-muted-foreground">Published</span>
                <time
                  dateTime={post.frontmatter.publishedAt}
                  className="font-mono text-foreground"
                >
                  {post.frontmatter.publishedAt}
                </time>
              </div>
              <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                <span className="text-muted-foreground">Reading time</span>
                <span className="font-mono text-foreground">
                  {post.frontmatter.readingTime}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 pt-0.5">
                {post.frontmatter.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="font-mono text-[10px]"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <WorkWithMeRailCard
            title="Discuss technical writing"
            description="Commissioning deeply technical developer guides, evaluation write-ups, or architecture notes?"
            ctaLabel="Discuss technical writing"
            topic="writing"
          />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              type: "BlogPosting",
              title: post.frontmatter.title,
              description: post.frontmatter.description,
              url,
              publishedAt: post.frontmatter.publishedAt,
              updatedAt: post.frontmatter.updatedAt,
              tags: post.frontmatter.tags,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: SITE_URL },
              { name: "Writing", url: `${SITE_URL}/writing` },
              { name: post.frontmatter.title, url },
            ])
          ),
        }}
      />

      <article className="space-y-7">
        <header className="space-y-4">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Back to Writing
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{categoryLabel}</Badge>
            {post.frontmatter.series && (
              <Badge variant="secondary">{post.frontmatter.series}</Badge>
            )}
          </div>

          <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {post.frontmatter.title}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground">
            {post.frontmatter.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              {IDENTITY.fullName}
            </span>
            <time
              dateTime={post.frontmatter.publishedAt}
              className="font-mono"
            >
              Published {post.frontmatter.publishedAt}
            </time>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="size-3.5 text-primary" />
              {post.frontmatter.readingTime}
            </span>
          </div>

          {post.frontmatter.coverImage && (
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={post.frontmatter.coverImage}
                alt={post.frontmatter.title}
                width={1600}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          )}
        </header>

        <Separator />

        <MdxContent source={post.content} />

        <Separator />

        <Card size="sm" className="border-primary/20 bg-secondary/60">
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Want to discuss this topic or commission technical writing?
              </h2>
              <p className="text-xs text-muted-foreground">
                Reach out with your engineering team context or editorial brief.
              </p>
            </div>
            <InquiryCtaButton size="sm" topic="writing">
              <PenLine className="size-3.5" />
              Discuss technical writing
            </InquiryCtaButton>
          </CardContent>
        </Card>

        {related.length > 0 && (
          <section aria-labelledby="more-writing-heading" className="space-y-3">
            <h2
              id="more-writing-heading"
              className="font-heading text-lg font-semibold text-foreground"
            >
              More articles
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.href} href={item.href} className="group block">
                  <Card
                    size="sm"
                    className="h-full transition-colors group-hover:border-primary/45"
                  >
                    <CardContent className="space-y-1.5">
                      <div className="font-mono text-[11px] text-muted-foreground">
                        {item.frontmatter.publishedAt} · {item.frontmatter.readingTime}
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-heading text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
                          {item.frontmatter.title}
                        </span>
                        <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </AppShell>
  )
}
