import type { Metadata } from "next"
import { AppShell } from "@/components/shell/app-shell"
import {
  RailCard,
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { Chip } from "@/components/system/primitives"
import { WorkCatalog } from "@/components/work/work-catalog"
import { SITE_URL } from "@/content/general"
import { getAllCaseStudies, getAllProjects } from "@/lib/content/loader"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Shipped web and AI case studies, NDA-safe production work, and open-source evaluation benchmarks by Muhammad Azlaan Zubair.",
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
}

const CORE_STACK = [
  "React 19",
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "SSE/WebSockets",
  "REST APIs",
  "LLM Evaluation",
  "PyTorch",
]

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
      mainClassName="lg:px-8"
      rightRail={
        <>
          <RailCard title="Core production stack">
            <ul className="flex flex-wrap gap-2">
              {CORE_STACK.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </RailCard>
          <VerifiedLinksCard />
          <WorkWithMeRailCard
            title="Hiring or scoping?"
            description="Looking for a Product, Senior Frontend, Full-Stack, or AI Engineer?"
            ctaLabel="Discuss a role or project"
          />
        </>
      }
    >
      <div className="space-y-5 lg:space-y-6">
        <header className="space-y-2">
          <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            Work
          </h1>
          <p className="max-w-2xl text-body-md text-on-surface-variant lg:text-body-lg">
            Production systems, agentic product prototypes, and open-source
            evaluation tools.
          </p>
        </header>

        <WorkCatalog caseStudies={caseStudies} projects={projects} />
      </div>
    </AppShell>
  )
}
