import type { Metadata } from "next"
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  GraduationCap,
} from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RESEARCH_PAPERS, SITE_URL } from "@/content/general"
import { scholarlyArticlesJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Research",
  description:
    "Peer-reviewed 2026 publications in Applied Soft Computing and Cureus (Springer Nature), ready-to-submit computer vision manuscripts, and Academic CV.",
  alternates: {
    canonical: `${SITE_URL}/research`,
  },
}

export default function ResearchPage() {
  const published = RESEARCH_PAPERS.filter((p) => p.status === "published")
  const prepared = RESEARCH_PAPERS.filter((p) => p.status === "ready-to-submit")

  return (
    <AppShell
      mobileTitle="Research"
      rightRail={
        <>
          <Card size="sm" className="border-primary/25 bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <FileText className="size-4 text-primary" />
                <span>Academic CV</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground">
              <p className="leading-relaxed">
                ATS-clean vector PDF compiled from Markdown for PhD advisors,
                principal investigators, and AI research labs.
              </p>
              <a
                href="/academic-cv.pdf"
                download="Muhammad-Azlaan-Zubair-Academic-CV.pdf"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "w-full justify-center"
                )}
              >
                <Download className="size-3.5" />
                Download Academic CV (PDF)
              </a>
            </CardContent>
          </Card>

          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Academic profiles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 text-xs">
              <a
                href="https://scholar.google.com/citations?user=K7XC7-MAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg px-2.5 py-2 hover:bg-secondary"
              >
                <span className="font-medium text-foreground">Google Scholar</span>
                <ArrowUpRight className="size-3.5 text-primary" />
              </a>
              <a
                href="https://github.com/mdazlaanzubair/8x7b-nexus-test-gen"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg px-2.5 py-2 hover:bg-secondary"
              >
                <span className="font-medium text-foreground">
                  8x7b-nexus-test-gen
                </span>
                <ArrowUpRight className="size-3.5 text-primary" />
              </a>
            </CardContent>
          </Card>

          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Research focus
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5">
              {[
                "AI4SE",
                "LLM Evaluation",
                "Prompt Engineering",
                "Efficient YOLO",
                "Multimodal CV",
                "AI Governance",
              ].map((topic) => (
                <Badge key={topic} variant="secondary" className="font-mono text-[10px]">
                  {topic}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <WorkWithMeRailCard
            title="PhD / RA collaboration"
            description="Looking for a motivated researcher with production systems craft for a funded European PhD or AI lab RA opening?"
            ctaLabel="Discuss research"
            topic="research"
          />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(scholarlyArticlesJsonLd()),
        }}
      />

      <div className="space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="gap-1">
              <GraduationCap className="size-3" />
              AI4SE &amp; Computer Vision
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              MS Software Engineering,{" "}
              <a
                href="https://khi.nu.edu.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary dark:text-[#93C5FD] dark:decoration-[#93C5FD]/40"
              >
                FAST-NUCES
                <ArrowUpRight className="size-3 shrink-0" />
              </a>
            </span>
          </div>

          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            Research
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Empirical research spanning LLM evaluation for automated software
            testing, algorithmic governance, and lightweight real-time computer
            vision. Targeting funded European PhD contracts and AI research
            assistantships.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="/academic-cv.pdf"
              download="Muhammad-Azlaan-Zubair-Academic-CV.pdf"
              className={cn(buttonVariants({ variant: "default" }))}
            >
              <Download className="size-4" />
              Download Academic CV (PDF)
            </a>
            <a
              href="https://scholar.google.com/citations?user=K7XC7-MAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              <ExternalLink className="size-3.5 text-primary" />
              Google Scholar
            </a>
            <a
              href="https://github.com/mdazlaanzubair/8x7b-nexus-test-gen"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              <GitBranch className="size-3.5 text-primary" />
              8x7b-nexus-test-gen
            </a>
          </div>
        </header>

        <Separator />

        {/* Published 2026 */}
        <section aria-labelledby="published-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="published-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Peer-reviewed publications (2026)
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {published.length} published
            </span>
          </div>

          <div className="space-y-4">
            {published.map((paper) => (
              <Card key={paper.id} size="sm" className="border-primary/20">
                <CardHeader className="gap-2 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="default">{paper.statusLabel}</Badge>
                      <Badge variant="secondary">{paper.authorRole}</Badge>
                    </div>
                    {paper.doi && paper.doiUrl && (
                      <a
                        href={paper.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline dark:text-[#93C5FD]"
                      >
                        DOI: {paper.doi}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                  <CardTitle className="text-lg leading-snug">
                    {paper.title}
                  </CardTitle>
                  <div className="space-y-0.5 text-xs text-muted-foreground">
                    <p>{paper.authors}</p>
                    <p className="font-medium text-foreground">{paper.venue}</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {paper.summary}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {paper.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-border/70 bg-secondary/50 px-2.5 py-2"
                      >
                        <div className="text-[10px] text-muted-foreground">
                          {metric.label}
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-foreground">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                  {paper.repoUrl && (
                    <div>
                      <a
                        href={paper.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline dark:text-[#93C5FD]"
                      >
                        <GitBranch className="size-3.5" />
                        Open reproducible benchmark (MIT)
                        <ArrowUpRight className="size-3" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Ready to Submit */}
        <section aria-labelledby="manuscripts-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="manuscripts-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Manuscripts ready to submit (2026)
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {prepared.length} prepared
            </span>
          </div>

          <div className="space-y-4">
            {prepared.map((paper) => (
              <Card key={paper.id} size="sm">
                <CardHeader className="gap-2 pb-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="outline">{paper.statusLabel}</Badge>
                    <Badge variant="secondary">{paper.authorRole}</Badge>
                  </div>
                  <CardTitle className="text-lg leading-snug">
                    {paper.title}
                  </CardTitle>
                  <div className="space-y-0.5 text-xs text-muted-foreground">
                    <p>{paper.authors}</p>
                    <p className="font-medium text-foreground">{paper.venue}</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {paper.summary}
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {paper.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-border/70 bg-secondary/50 px-2.5 py-2"
                      >
                        <div className="text-[10px] text-muted-foreground">
                          {metric.label}
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-semibold text-foreground">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
