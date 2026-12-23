import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { AppShell } from "@/components/shell/app-shell"
import {
  RailCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { TocCard } from "@/components/system/toc-card"
import { cardClass, Chip, focusRing } from "@/components/system/primitives"
import { MdxContent } from "@/components/mdx/mdx-content"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { IDENTITY, SITE_URL } from "@/content/general"
import { categoryLabel, formatMonth } from "@/lib/content/format"
import { getAllWritingPosts, getWritingPost } from "@/lib/content/loader"
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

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

  const url = `${SITE_URL}${post.href}`

  const meta = (
    <span className="font-mono text-label-md text-on-surface-variant">
      <time dateTime={post.frontmatter.publishedAt}>
        {formatMonth(post.frontmatter.publishedAt)}
      </time>{" "}
      · {post.frontmatter.readingTime}
    </span>
  )

  return (
    <AppShell
      mobileTitle="Writing"
      mobileBackHref="/writing"
      railClassName="space-y-6 py-8"
      rightRail={
        <>
          <TocCard headings={post.toc} className="p-6" />

          {related.length > 0 && (
            <RailCard title="More articles" muted className="p-6">
              <ul className="space-y-3">
                {related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block space-y-1 rounded-sm text-label-lg text-link hover:underline",
                        focusRing
                      )}
                    >
                      {item.frontmatter.title}
                    </Link>
                    <p className="mt-1 font-mono text-label-sm font-normal text-on-surface-variant">
                      {categoryLabel(item.category)} ·{" "}
                      {item.frontmatter.readingTime}
                    </p>
                  </li>
                ))}
              </ul>
            </RailCard>
          )}

          <WorkWithMeRailCard
            title="Technical writing"
            description="Need an engineering evaluation or technical deep dive for your team?"
            ctaLabel="Discuss technical writing"
            topic="writing"
            variant="accent"
            className="p-6"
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

      <article className="mx-auto max-w-[720px] space-y-6 lg:space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <Link
            href="/writing"
            className={cn(
              "hidden items-center gap-1.5 rounded-sm text-label-lg text-on-surface-variant transition-colors hover:text-link lg:inline-flex",
              focusRing
            )}
          >
            <Icon name="arrow_back" />
            Back to Writing
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Chip tone="accent" className="px-3">
              {categoryLabel(post.category)}
            </Chip>
            {meta}
          </div>
        </div>

        <header className="space-y-4 border-b border-outline-variant/40 pb-5 lg:space-y-5 lg:border-0 lg:pb-0">
          <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            {post.frontmatter.title}
          </h1>
          <div className="flex items-center gap-3 lg:pt-1">
            <Image
              src={IDENTITY.avatar}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full object-cover"
            />
            <p className="text-body-md text-on-surface-variant">
              <span className="font-medium text-on-surface">
                {IDENTITY.fullName}
              </span>{" "}
              · {IDENTITY.role}
            </p>
          </div>
        </header>

        <p className="text-body-lg text-on-surface">
          {post.frontmatter.description}
        </p>

        {post.frontmatter.coverImage && (
          <Image
            src={post.frontmatter.coverImage}
            alt={post.frontmatter.title}
            width={1600}
            height={900}
            priority
            className="h-auto w-full rounded-card border border-outline-variant/50 object-cover"
          />
        )}

        <MdxContent source={post.content} />

        <section
          aria-label="About the author"
          className={cn(
            cardClass,
            "flex reveal flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center lg:p-6"
          )}
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary">
              <Image
                src={IDENTITY.logoLight}
                alt=""
                width={34}
                height={34}
                className="size-[72%] object-contain"
              />
            </span>
            <div className="min-w-0">
              <h2 className="text-headline-sm text-on-surface">
                {IDENTITY.fullName}
              </h2>
              <p className="text-body-md text-on-surface-variant">
                {IDENTITY.role} and AI4SE researcher
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/writing"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              All writing
            </Link>
            <Link href="/research" className={buttonVariants({ size: "md" })}>
              View research
            </Link>
          </div>
        </section>
      </article>
    </AppShell>
  )
}
