import type { Metadata } from "next"
import { AppShell } from "@/components/shell/app-shell"
import {
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { WorkCatalog } from "@/components/work/work-catalog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE_URL, SKILL_GROUPS } from "@/content/general"
import { getAllCaseStudies, getAllProjects } from "@/lib/content/loader"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Shipped web and AI case studies, NDA-safe production work, and open-source evaluation benchmarks by Muhammad Azlaan Zubair.",
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
}

export default function WorkPage() {
  const caseStudies = getAllCaseStudies().map((c) => ({
    slug: c.slug,
    href: c.href,
    frontmatter: c.frontmatter,
  }))
  const projects = getAllProjects().map((p) => ({
    slug: p.slug,
    href: p.href,
    frontmatter: p.frontmatter,
  }))

  return (
    <AppShell
      mobileTitle="Work"
      rightRail={
        <>
          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Core production stack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="space-y-1.5">
                  <div className="text-[11px] font-medium text-muted-foreground">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {group.items.slice(0, 6).map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="font-mono text-[10px]"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <VerifiedLinksCard />
          <WorkWithMeRailCard
            title="Hiring or scoping?"
            description="Looking for a Product Engineer, Senior Frontend/Full-Stack Engineer, or AI interface builder? Send a note with your team context."
            ctaLabel="Discuss a role or project"
            topic="role"
          />
        </>
      }
    >
      <div className="space-y-6">
        <header className="space-y-2">
          <Badge variant="default">5+ Years Shipped</Badge>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            Work
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Production frontend and AI product delivery, regulated fintech
            product design, and open-source evaluation benchmarks. Every entry
            sticks strictly to verified ownership and NDA boundaries.
          </p>
        </header>

        <WorkCatalog caseStudies={caseStudies} projects={projects} />
      </div>
    </AppShell>
  )
}
