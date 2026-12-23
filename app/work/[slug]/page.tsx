import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Info,
  Send,
} from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { TocCard } from "@/components/system/toc-card"
import { MdxContent } from "@/components/mdx/mdx-content"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SITE_URL } from "@/content/general"
import { getAllWorkSlugs, getWorkItemBySlug } from "@/lib/content/loader"
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllWorkSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const found = getWorkItemBySlug(slug)
  if (!found) return {}

  const { title, description } = found.item.frontmatter
  const url = `${SITE_URL}/work/${slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
    },
  }
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const found = getWorkItemBySlug(slug)
  if (!found) notFound()

  const isCaseStudy = found.type === "case-study"
  const fm = found.item.frontmatter
  const statusLabel = isCaseStudy ? found.item.frontmatter.status : found.item.frontmatter.badgeLabel
  const metrics = isCaseStudy
    ? found.item.frontmatter.highlights
    : found.item.frontmatter.metrics
  const url = `${SITE_URL}/work/${slug}`

  return (
    <AppShell
      mobileTitle={fm.title}
      rightRail={
        <>
          <TocCard headings={found.item.toc} />
          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                {isCaseStudy ? "Engagement details" : "Project details"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {isCaseStudy && (
                <>
                  <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                    <span className="text-muted-foreground">Role</span>
                    <span className="text-right font-medium text-foreground">
                      {found.item.frontmatter.role}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                    <span className="text-muted-foreground">Organization</span>
                    {found.item.frontmatter.organizationUrl ? (
                      <a
                        href={found.item.frontmatter.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-end gap-1 text-right font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary dark:text-[#93C5FD] dark:decoration-[#93C5FD]/40"
                      >
                        <span>{found.item.frontmatter.organization}</span>
                        <ArrowUpRight className="size-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-right font-medium text-foreground">
                        {found.item.frontmatter.organization}
                      </span>
                    )}
                  </div>
                </>
              )}
              {!isCaseStudy && found.item.frontmatter.organization && (
                <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                  <span className="text-muted-foreground">Organization</span>
                  {found.item.frontmatter.organizationUrl ? (
                    <a
                      href={found.item.frontmatter.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-end gap-1 text-right font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary dark:text-[#93C5FD] dark:decoration-[#93C5FD]/40"
                    >
                      <span>{found.item.frontmatter.organization}</span>
                      <ArrowUpRight className="size-3 shrink-0" />
                    </a>
                  ) : (
                    <span className="text-right font-medium text-foreground">
                      {found.item.frontmatter.organization}
                    </span>
                  )}
                </div>
              )}
              <div className="flex justify-between gap-2 border-b border-border/70 pb-2">
                <span className="text-muted-foreground">Timeframe</span>
                <span className="font-mono text-right font-medium text-foreground">
                  {fm.timeframe}
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="text-muted-foreground">Stack</div>
                <div className="flex flex-wrap gap-1">
                  {fm.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="font-mono text-[10px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          <WorkWithMeRailCard
            title="Discuss a role or project"
            description="Want to dig into how this system was architected or discuss an engineering role?"
            ctaLabel="Discuss a role or project"
            topic="role"
          />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              type: "Article",
              title: fm.title,
              description: fm.description,
              url,
              tags: fm.stack,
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
              { name: "Work", url: `${SITE_URL}/work` },
              { name: fm.title, url },
            ])
          ),
        }}
      />

      <article className="space-y-7">
        <div className="space-y-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Back to Work
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{statusLabel}</Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {fm.timeframe}
            </span>
          </div>

          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {fm.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {fm.subtitle}
          </p>

          {(fm.liveUrl || fm.repoUrl) && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {fm.liveUrl && (
                <a
                  href={fm.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "default", size: "sm" }))}
                >
                  <ExternalLink className="size-3.5" />
                  Open interactive prototype
                </a>
              )}
              {fm.repoUrl && (
                <a
                  href={fm.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <GitBranch className="size-3.5 text-primary" />
                  View GitHub repository
                </a>
              )}
            </div>
          )}

          {metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-border bg-card px-3 py-2.5"
                >
                  <div className="text-[11px] text-muted-foreground">
                    {m.label}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-foreground">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {fm.ndaNote && (
            <div className="flex items-start gap-2.5 rounded-xl border border-border bg-secondary/60 px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{fm.ndaNote}</span>
            </div>
          )}

          {fm.coverImage && (
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={fm.coverImage}
                alt={fm.title}
                width={1600}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          )}
        </div>

        <Separator />

        <MdxContent source={found.item.content} />

        <Separator />

        <Card size="sm" className="border-primary/20 bg-secondary/60">
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Building something similar?
              </h2>
              <p className="text-xs text-muted-foreground">
                Open to remote global and EU-relocation Product, Frontend,
                Full-Stack, and AI Engineering roles.
              </p>
            </div>
            <InquiryCtaButton size="sm" topic="role">
              <Send className="size-3.5" />
              Discuss a role or project
            </InquiryCtaButton>
          </CardContent>
        </Card>
      </article>
    </AppShell>
  )
}
