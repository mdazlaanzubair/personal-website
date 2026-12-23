"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, ExternalLink, Lock } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EmptyStateCard } from "@/components/system/empty-state-card"
import { PM_WORKBENCH_FEATURED } from "@/content/general"
import type { CaseStudyFrontmatter, ProjectFrontmatter } from "@/lib/content/schemas"

type WorkTab = "all" | "case-studies" | "projects"

export interface CaseStudySummary {
  slug: string
  href: string
  frontmatter: CaseStudyFrontmatter
}

export interface ProjectSummary {
  slug: string
  href: string
  frontmatter: ProjectFrontmatter
}

interface WorkCatalogProps {
  caseStudies: CaseStudySummary[]
  projects: ProjectSummary[]
}

export function WorkCatalog({ caseStudies, projects }: WorkCatalogProps) {
  const [tab, setTab] = React.useState<WorkTab>("all")

  const showCaseStudies = tab === "all" || tab === "case-studies"
  const showProjects = tab === "all" || tab === "projects"

  return (
    <div className="space-y-6">
      <Tabs
        value={tab}
        onValueChange={(value) => {
          if (value === "all" || value === "case-studies" || value === "projects") {
            setTab(value)
          }
        }}
      >
        <TabsList className="w-full sm:w-fit">
          <TabsTrigger value="all">
            All ({caseStudies.length + projects.length + 1})
          </TabsTrigger>
          <TabsTrigger value="case-studies">
            Case Studies ({caseStudies.length + 1})
          </TabsTrigger>
          <TabsTrigger value="projects">
            Projects &amp; Open Source ({projects.length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {showCaseStudies && (
        <section aria-labelledby="case-studies-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="case-studies-heading"
              className="font-heading text-lg font-semibold text-foreground"
            >
              Production &amp; case studies
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {caseStudies.length + 1} entries
            </span>
          </div>

          {/* NDA-Scoped Current Role Card: PM Workbench AI */}
          <Card size="sm" className="border-primary/25 bg-card">
            <CardHeader className="gap-2 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="default" className="gap-1">
                  <Lock className="size-3" />
                  {PM_WORKBENCH_FEATURED.badge}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {PM_WORKBENCH_FEATURED.timeframe}
                </span>
              </div>
              <CardTitle className="text-lg">
                <a
                  href={PM_WORKBENCH_FEATURED.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-primary dark:hover:text-[#93C5FD]"
                >
                  <span>{PM_WORKBENCH_FEATURED.company}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-primary dark:text-[#93C5FD]" />
                </a>
              </CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {PM_WORKBENCH_FEATURED.summary}
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-xs leading-relaxed text-foreground/90">
                {PM_WORKBENCH_FEATURED.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PM_WORKBENCH_FEATURED.stack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-mono text-[11px]">
                    {tech}
                  </Badge>
                ))}
              </div>
              <p className="rounded-lg bg-secondary/70 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
                {PM_WORKBENCH_FEATURED.ndaNote}
              </p>
            </CardContent>
          </Card>

          {caseStudies.length === 0 ? (
            <EmptyStateCard
              title="No case studies available"
              description="Reset the filter to view all projects."
              actionLabel="Show all work"
              onAction={() => setTab("all")}
            />
          ) : (
            <div className="space-y-3">
              {caseStudies.map((cs) => (
                <Link key={cs.slug} href={cs.href} className="group block">
                  <Card
                    size="sm"
                    className="transition-colors group-hover:border-primary/45 group-hover:bg-card"
                  >
                    <CardHeader className="gap-2 pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="default">{cs.frontmatter.status}</Badge>
                        <span className="font-mono text-xs text-muted-foreground">
                          {cs.frontmatter.timeframe}
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <CardTitle className="text-lg transition-colors group-hover:text-primary">
                          {cs.frontmatter.title}
                        </CardTitle>
                        <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {cs.frontmatter.subtitle}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {cs.frontmatter.highlights.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {cs.frontmatter.highlights.map((h) => (
                            <div
                              key={h.label}
                              className="rounded-lg border border-border/70 bg-secondary/50 px-2.5 py-2"
                            >
                              <div className="text-[10px] font-medium text-muted-foreground">
                                {h.label}
                              </div>
                              <div className="mt-0.5 font-mono text-xs font-medium text-foreground">
                                {h.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {cs.frontmatter.stack.map((tech) => (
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
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {showProjects && (
        <section aria-labelledby="projects-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="projects-heading"
              className="font-heading text-lg font-semibold text-foreground"
            >
              Projects &amp; open source
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {projects.length} entries
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.map((proj) => (
              <Link key={proj.slug} href={proj.href} className="group block">
                <Card
                  size="sm"
                  className="h-full transition-colors group-hover:border-primary/45"
                >
                  <CardHeader className="gap-2 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={
                          proj.frontmatter.kind === "concept-benchmark"
                            ? "outline"
                            : "default"
                        }
                      >
                        {proj.frontmatter.badgeLabel}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {proj.frontmatter.timeframe}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base transition-colors group-hover:text-primary">
                        {proj.frontmatter.title}
                      </CardTitle>
                      {proj.frontmatter.repoUrl ? (
                        <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                      ) : (
                        <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-primary" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {proj.frontmatter.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.frontmatter.stack.slice(0, 4).map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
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
      )}
    </div>
  )
}
