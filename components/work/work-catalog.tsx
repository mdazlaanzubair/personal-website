"use client"

import * as React from "react"
import Link from "next/link"
import { cardClass, Chip, FilterPills } from "@/components/system/primitives"
import { Icon } from "@/components/ui/icon"
import { PostCover } from "@/components/writing/post-cover"
import { PM_WORKBENCH_FEATURED } from "@/content/general"
import type {
  CaseStudyFrontmatter,
  ProjectFrontmatter,
} from "@/lib/content/schemas"
import { cn } from "@/lib/utils"

type WorkTab = "all" | "case-studies" | "projects"

const TABS: ReadonlyArray<{ id: WorkTab; label: string }> = [
  { id: "case-studies", label: "Case Studies" },
  { id: "projects", label: "Projects & Open Source" },
]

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

const stretchedLink =
  "outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-ring"

const interactiveCard = cn(
  cardClass,
  "group relative reveal transition-colors duration-200 hover:border-outline-variant"
)

/** Sits above the card's stretched link, so it stays clickable. */
const cardLinkClass =
  "relative z-10 inline-flex w-fit items-center gap-1 rounded-sm text-label-lg text-link outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"

function CatalogHeading({
  id,
  title,
  count,
}: {
  id: string
  title: string
  count: number
}) {
  return (
    <div className="flex items-baseline justify-between">
      <h2
        id={id}
        className="text-headline-sm text-on-surface lg:text-headline-md"
      >
        {title}
      </h2>
      <span
        className="font-mono text-label-md text-on-surface-variant"
        aria-label={`${count} entries`}
      >
        {String(count).padStart(2, "0")}
      </span>
    </div>
  )
}

function CaseCardHeader({
  title,
  labels,
  accent,
}: {
  title: React.ReactNode
  labels: readonly string[]
  accent: boolean
}) {
  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-2">
      <h3 className="font-sans text-title-lg text-on-surface lg:font-heading lg:text-headline-sm">
        {title}
      </h3>
      <Chip
        tone={accent ? "accent" : "neutral"}
        className="hidden lg:inline-flex"
      >
        {labels.join(" · ")}
      </Chip>
      <div className="flex flex-wrap gap-1.5 lg:hidden">
        {labels.map((label, index) => (
          <Chip
            key={label}
            tone={accent && index === 0 ? "accent" : "neutral"}
            className="py-0.75 font-sans"
          >
            {label}
          </Chip>
        ))}
      </div>
    </div>
  )
}

export function WorkCatalog({ caseStudies, projects }: WorkCatalogProps) {
  const [tab, setTab] = React.useState<WorkTab>("case-studies")

  return (
    <div className="space-y-10 lg:space-y-12">
      <FilterPills
        label="Filter work"
        options={TABS}
        value={tab}
        onChange={setTab}
        pillClassName="lg:py-2"
      />

      {tab !== "projects" && (
        <section
          aria-labelledby="case-studies-heading"
          className="space-y-3.5 lg:space-y-5"
        >
          <CatalogHeading
            id="case-studies-heading"
            title="Case studies"
            count={caseStudies.length + 1}
          />

          <div className="space-y-4 lg:space-y-5">
            <article
              className={cn(
                interactiveCard,
                "flex flex-col gap-2.5 p-5 lg:gap-4 lg:p-6"
              )}
            >
              <CaseCardHeader
                accent
                labels={PM_WORKBENCH_FEATURED.cardBadges}
                title={
                  <a
                    href={PM_WORKBENCH_FEATURED.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={stretchedLink}
                  >
                    {PM_WORKBENCH_FEATURED.company}
                  </a>
                }
              />
              <p className="text-body-md text-on-surface-variant">
                {PM_WORKBENCH_FEATURED.workSummary}
              </p>
              <ul className="hidden flex-wrap items-center gap-2 pt-1 lg:flex">
                {PM_WORKBENCH_FEATURED.cardStack.map((tech) => (
                  <li key={tech}>
                    <Chip>{tech}</Chip>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-label-md font-normal text-on-surface-variant lg:hidden">
                {PM_WORKBENCH_FEATURED.cardStack.join(" · ")}
              </p>
              <p className="border-t border-outline-variant/40 pt-3 text-label-md text-on-surface-variant lg:hidden">
                NDA-scoped role summary
              </p>
            </article>

            {caseStudies.map((cs) => (
              <article
                key={cs.slug}
                className={cn(
                  interactiveCard,
                  "flex flex-col gap-2.5 p-5 lg:gap-4 lg:p-6"
                )}
              >
                {cs.frontmatter.coverImage && (
                  <PostCover
                    src={cs.frontmatter.coverImage}
                    className="mb-1.5 w-full lg:mb-1"
                  />
                )}
                <CaseCardHeader
                  accent={false}
                  labels={
                    cs.frontmatter.workLabels.length > 0
                      ? cs.frontmatter.workLabels
                      : [cs.frontmatter.status]
                  }
                  title={cs.frontmatter.title}
                />
                <p className="text-body-md text-on-surface-variant">
                  {cs.frontmatter.subtitle}
                </p>
                {cs.frontmatter.cardStack && (
                  <p className="font-mono text-label-md font-normal text-on-surface-variant lg:hidden">
                    {cs.frontmatter.cardStack}
                  </p>
                )}
                <div className="border-t border-outline-variant/40 pt-3 lg:border-0 lg:pt-1">
                  <Link
                    href={cs.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-label-lg text-link group-hover:underline",
                      stretchedLink
                    )}
                  >
                    Read case study
                    <span className="sr-only">: {cs.frontmatter.title}</span>
                    <Icon name="arrow_forward" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab !== "case-studies" && (
        <section
          aria-labelledby="projects-heading"
          className="space-y-3.5 lg:space-y-5"
        >
          <CatalogHeading
            id="projects-heading"
            title="Projects & open source"
            count={projects.length}
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            {projects.map((project) => (
              <article
                key={project.slug}
                className={cn(
                  interactiveCard,
                  "flex flex-col justify-between gap-4 p-4 lg:p-5"
                )}
              >
                <div className="space-y-2.5">
                  <Chip
                    tone={
                      project.frontmatter.kind === "open-source"
                        ? "accent"
                        : "neutral"
                    }
                    className="text-label-sm"
                  >
                    {project.frontmatter.badgeLabel}
                  </Chip>
                  <h3 className="font-sans text-title-lg font-semibold text-on-surface">
                    <Link href={project.href} className={stretchedLink}>
                      {project.frontmatter.title}
                    </Link>
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {project.frontmatter.subtitle}
                  </p>
                </div>
                {(project.frontmatter.liveUrl ||
                  project.frontmatter.repoUrl) && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {project.frontmatter.liveUrl && (
                      <a
                        href={project.frontmatter.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardLinkClass}
                      >
                        {project.frontmatter.liveLabel}
                        <span className="sr-only">
                          : {project.frontmatter.title}
                        </span>
                        <Icon name="arrow_outward" size={16} />
                      </a>
                    )}
                    {project.frontmatter.repoUrl && (
                      <a
                        href={project.frontmatter.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardLinkClass}
                      >
                        View on GitHub
                        <span className="sr-only">
                          : {project.frontmatter.title}
                        </span>
                        <Icon name="arrow_outward" size={16} />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
