import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  FlaskConical,
  Lock,
  MapPin,
  PenLine,
  Send,
} from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import {
  QuickSnapshotCard,
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  IDENTITY,
  PM_WORKBENCH_FEATURED,
  RESEARCH_PAPERS,
} from "@/content/general"
import { getAllCaseStudies, getAllWritingPosts } from "@/lib/content/loader"
import { personJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const caseStudies = getAllCaseStudies().filter(
    (cs) => cs.frontmatter.featured
  )
  const recentPosts = getAllWritingPosts().slice(0, 3)
  const publishedPapers = RESEARCH_PAPERS.filter(
    (p) => p.status === "published"
  )

  return (
    <AppShell
      mobileTitle={IDENTITY.shortName}
      rightRail={
        <>
          <QuickSnapshotCard />
          <VerifiedLinksCard />
          <WorkWithMeRailCard />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <div className="space-y-10">
        {/* Hero / 10-Second Clarity Block */}
        <section aria-labelledby="profile-heading" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src={IDENTITY.avatar}
                alt={IDENTITY.fullName}
                width={72}
                height={72}
                priority
                className="size-16 rounded-full border border-border object-cover sm:size-[72px]"
              />
              <div className="space-y-1">
                <Badge variant="default">{IDENTITY.role}</Badge>
                <h1
                  id="profile-heading"
                  className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  {IDENTITY.fullName}
                </h1>
                <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 text-primary" />
                  <span>
                    {IDENTITY.location} · {IDENTITY.timezone}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-base leading-relaxed text-foreground sm:text-lg">
              {IDENTITY.headline}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {IDENTITY.shortBio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <InquiryCtaButton topic="role">
              <Send className="size-3.5" />
              Work with me
            </InquiryCtaButton>
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              <Briefcase className="size-3.5 text-primary" />
              Selected work
            </Link>
            <Link
              href="/research"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              <FlaskConical className="size-3.5 text-primary" />
              Peer-reviewed research
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-xl border border-border bg-card px-3.5 py-3">
              <div className="font-mono text-base font-semibold text-foreground sm:text-lg">
                5+ yrs
              </div>
              <div className="text-[11px] text-muted-foreground">
                Web &amp; AI delivery
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card px-3.5 py-3">
              <div className="font-mono text-base font-semibold text-foreground sm:text-lg">
                2 DOIs
              </div>
              <div className="text-[11px] text-muted-foreground">
                Published in 2026
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card px-3.5 py-3">
              <div className="font-mono text-base font-semibold text-foreground sm:text-lg">
                3,682
              </div>
              <div className="text-[11px] text-muted-foreground">
                Open eval test cases
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* Selected Work */}
        <section aria-labelledby="selected-work-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="selected-work-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Selected work
            </h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline dark:text-[#93C5FD]"
            >
              All work
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {/* NDA-safe Current Role Card */}
          <Card size="sm" className="border-primary/25 bg-card">
            <CardHeader className="gap-1.5 pb-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="default" className="gap-1">
                  <Lock className="size-3" />
                  {PM_WORKBENCH_FEATURED.badge}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {PM_WORKBENCH_FEATURED.timeframe}
                </span>
              </div>
              <CardTitle className="text-base">
                <a
                  href={PM_WORKBENCH_FEATURED.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-primary dark:hover:text-[#93C5FD]"
                >
                  <span>{PM_WORKBENCH_FEATURED.company}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-primary dark:text-[#93C5FD]" />
                </a>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {PM_WORKBENCH_FEATURED.summary} Owned frontend architecture
                (Next.js App Router, React 19, TypeScript, TanStack Query,
                Zustand), SSE chat streaming, WebSocket job progress with REST
                fallback, and multi-source ingestion UI and API routes.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PM_WORKBENCH_FEATURED.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="font-mono text-[11px]"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {caseStudies.map((cs) => (
              <Link key={cs.slug} href={cs.href} className="group block">
                <Card
                  size="sm"
                  className="transition-colors group-hover:border-primary/45"
                >
                  <CardHeader className="gap-1.5 pb-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{cs.frontmatter.status}</Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {cs.frontmatter.timeframe}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle className="text-base transition-colors group-hover:text-primary">
                        {cs.frontmatter.title}
                      </CardTitle>
                      <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {cs.frontmatter.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.frontmatter.stack.slice(0, 4).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="font-mono text-[10px]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <Separator />

        {/* Peer-Reviewed Research */}
        <section
          aria-labelledby="research-preview-heading"
          className="space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="research-preview-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Peer-reviewed research
            </h2>
            <Link
              href="/research"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline dark:text-[#93C5FD]"
            >
              Full research hub
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {publishedPapers.map((paper) => (
              <Card key={paper.id} size="sm">
                <CardHeader className="gap-1.5 pb-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="default">{paper.statusLabel}</Badge>
                      <Badge variant="secondary">{paper.authorRole}</Badge>
                    </div>
                    {paper.doiUrl && (
                      <a
                        href={paper.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:underline dark:text-[#93C5FD]"
                      >
                        DOI
                        <ArrowUpRight className="size-3" />
                      </a>
                    )}
                  </div>
                  <CardTitle className="text-base leading-snug">
                    {paper.title}
                  </CardTitle>
                  <p className="text-xs font-medium text-muted-foreground">
                    {paper.venue}
                  </p>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {paper.summary}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Recent Writing */}
        <section aria-labelledby="recent-writing-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="recent-writing-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Recent writing
            </h2>
            <Link
              href="/writing"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline dark:text-[#93C5FD]"
            >
              All articles
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentPosts.map((post) => (
              <Link key={post.href} href={post.href} className="group block">
                <Card
                  size="sm"
                  className="transition-colors group-hover:border-primary/45"
                >
                  <CardContent className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                        {post.frontmatter.featured && (
                          <Badge
                            variant="primary"
                            className="font-sans text-[10px]"
                          >
                            Featured
                          </Badge>
                        )}
                        <time dateTime={post.frontmatter.publishedAt}>
                          {post.frontmatter.publishedAt}
                        </time>
                        <span>·</span>
                        <span>{post.frontmatter.readingTime}</span>
                      </div>
                      <h3 className="font-heading text-base leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                        {post.frontmatter.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {post.frontmatter.description}
                      </p>
                    </div>
                    <BookOpen className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Mobile/Tablet Bottom Quick Reach-out Card */}
        <section className="lg:hidden">
          <Card size="sm" className="border-primary/20 bg-secondary/60">
            <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="font-heading text-base font-semibold text-foreground">
                  Open to roles, research labs &amp; focused work
                </h2>
                <p className="text-xs text-muted-foreground">
                  {IDENTITY.availability}
                </p>
              </div>
              <div className="flex gap-2">
                <InquiryCtaButton size="sm" topic="role">
                  <PenLine className="size-3.5" />
                  Work with me
                </InquiryCtaButton>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  )
}
