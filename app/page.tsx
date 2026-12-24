import Link from "next/link"
import Image from "next/image"
import { AppShell } from "@/components/shell/app-shell"
import {
  QuickSnapshotCard,
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import {
  cardClass,
  Chip,
  focusRing,
  mutedCardClass,
  SectionHeader,
} from "@/components/system/primitives"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { PostCover } from "@/components/writing/post-cover"
import {
  IDENTITY,
  PM_WORKBENCH_FEATURED,
  RESEARCH_PAPERS,
} from "@/content/general"
import { categoryLabel, formatMonth } from "@/lib/content/format"
import { getAllCaseStudies, getAllWritingPosts } from "@/lib/content/loader"
import { personJsonLd, websiteJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

const PROOF_POINTS = [
  { value: "5+ yrs", label: "production web & AI" },
  { value: "2 published papers", label: "(2026)" },
  { value: "MS Software Eng", label: "(FAST '26)" },
]

const workCardClass = cn(
  cardClass,
  "group relative flex reveal flex-col gap-2.5 p-4 transition-colors duration-200 hover:border-outline-variant lg:gap-3 lg:p-6"
)

const compactChip = "py-0.5 text-label-sm font-sans lg:py-1 lg:font-mono"

const stretchedLink =
  "after:absolute after:inset-0 after:rounded-card focus-visible:after:ring-2 focus-visible:after:ring-ring outline-none"

export default function HomePage() {
  const caseStudies = getAllCaseStudies().filter(
    (cs) => cs.frontmatter.featured
  )
  const recentPosts = getAllWritingPosts().slice(0, 2)
  const publishedPapers = RESEARCH_PAPERS.filter(
    (p) => p.status === "published"
  )

  return (
    <AppShell
      mainClassName="lg:px-8"
      railClassName="space-y-6 py-8"
      rightRail={
        <>
          <QuickSnapshotCard />
          <VerifiedLinksCard showHandles />
          <WorkWithMeRailCard variant="gradient" muted />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([websiteJsonLd(), personJsonLd()]),
        }}
      />

      <div className="space-y-8 lg:space-y-14">
        <section
          aria-labelledby="profile-heading"
          className="space-y-4 lg:space-y-6"
        >
          <div className="flex items-center justify-between gap-4 lg:justify-start">
            <Image
              src={IDENTITY.avatar}
              alt={IDENTITY.fullName}
              width={64}
              height={64}
              priority
              className="size-16 shrink-0 rounded-full border border-outline-variant/50 object-cover shadow-ambient"
            />
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3 py-1 text-label-md text-link lg:px-3.5 lg:py-1.5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-link"
              />
              Open to opportunities
            </span>
          </div>

          <div className="space-y-1 lg:space-y-2">
            <h1
              id="profile-heading"
              className="text-headline-lg-mobile text-on-surface lg:text-headline-lg"
            >
              {IDENTITY.fullName}
            </h1>
            <p className="font-heading text-headline-sm text-link">
              {IDENTITY.role}
            </p>
            <p className="text-label-lg text-on-surface-variant">
              {IDENTITY.tagline}
            </p>
          </div>

          <p className="max-w-2xl text-body-md text-on-surface lg:text-body-lg">
            {IDENTITY.intro}
          </p>

          <p className="flex items-center gap-1.5 text-label-md text-on-surface-variant lg:gap-2 lg:text-body-md">
            <Icon name="location_on" className="shrink-0 text-link" />
            {IDENTITY.locationNote}
          </p>

          <dl className="grid grid-cols-3 rounded-2xl border border-outline-variant/40 bg-surface-container-low py-3 lg:py-4">
            {PROOF_POINTS.map((point, index) => (
              <div
                key={point.value}
                className={cn(
                  "flex flex-col gap-0.5 px-3 lg:px-4 xl:px-5",
                  index > 0 && "border-l border-surface-variant"
                )}
              >
                <dt className="order-2 text-label-sm text-on-surface-variant lg:text-label-md">
                  {point.label}
                </dt>
                <dd className="font-mono text-label-md text-on-surface lg:text-label-lg">
                  {point.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-2 gap-3 pt-1 lg:hidden">
            <InquiryCtaButton variant="gradient" topic="role">
              Work with me
            </InquiryCtaButton>
            <Link
              href="/work"
              className={buttonVariants({ variant: "outline" })}
            >
              Explore work
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="work-heading"
          className="space-y-4 lg:space-y-5"
        >
          <SectionHeader
            id="work-heading"
            title="Engineering highlights"
            href="/work"
            linkLabel="All work"
          />
          <div className="space-y-3.5 lg:space-y-5">
            <article className={workCardClass}>
              <div className="flex flex-col-reverse gap-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-2">
                <h3 className="font-sans text-title-lg font-semibold text-on-surface">
                  <a
                    href={PM_WORKBENCH_FEATURED.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={stretchedLink}
                  >
                    {PM_WORKBENCH_FEATURED.company}
                  </a>
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  {PM_WORKBENCH_FEATURED.cardBadges.map((badge, index) => (
                    <Chip
                      key={badge}
                      tone={index === 0 ? "accent" : "neutral"}
                      className={compactChip}
                    >
                      {badge}
                    </Chip>
                  ))}
                </div>
              </div>
              <p className="line-clamp-2 text-body-md text-on-surface-variant lg:line-clamp-none">
                {PM_WORKBENCH_FEATURED.cardSummary}
              </p>
              <p className="font-mono text-label-sm font-normal text-on-surface-variant lg:hidden">
                {PM_WORKBENCH_FEATURED.cardStack
                  .filter((tech) => tech !== "TypeScript")
                  .join(" · ")}
              </p>
            </article>

            {caseStudies.map((cs, index) => (
              <article key={cs.slug} className={workCardClass}>
                <div className="flex flex-col-reverse gap-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-2">
                  <h3 className="font-sans text-title-lg font-semibold text-on-surface">
                    {cs.frontmatter.title}
                  </h3>
                  <Chip
                    tone={index === 0 ? "accent" : "neutral"}
                    className={compactChip}
                  >
                    Case Study
                    {cs.frontmatter.cardLabel &&
                      ` · ${cs.frontmatter.cardLabel}`}
                  </Chip>
                </div>
                <p className="line-clamp-2 text-body-md text-on-surface-variant lg:line-clamp-none">
                  {cs.frontmatter.subtitle}
                </p>
                <div className="flex items-center justify-between gap-3 lg:pt-1">
                  <span className="font-mono text-label-sm font-normal text-on-surface-variant lg:hidden">
                    {cs.frontmatter.cardStack}
                  </span>
                  <Link
                    href={cs.href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 text-label-md text-link group-hover:underline",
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

        <section
          aria-labelledby="research-heading"
          className="space-y-4 lg:space-y-5"
        >
          <SectionHeader
            id="research-heading"
            title="Peer-reviewed research"
            href="/research"
            linkLabel="All research"
          />
          <div className="space-y-3 lg:space-y-4">
            {publishedPapers.map((paper) => (
              <article
                key={paper.id}
                className={cn(
                  cardClass,
                  "relative reveal space-y-2 p-4 transition-colors duration-200 hover:border-outline-variant lg:p-5 lg:shadow-none"
                )}
              >
                <div className="flex items-center gap-2 lg:hidden">
                  <Chip tone="accent" className={compactChip}>
                    Published · {paper.year}
                  </Chip>
                  <Chip className={compactChip}>{paper.authorRole}</Chip>
                </div>
                <h3 className="truncate font-sans text-title-md leading-snug font-semibold text-on-surface">
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={stretchedLink}
                  >
                    {paper.card.title}
                  </a>
                </h3>
                <p className="font-mono text-label-sm font-normal text-on-surface-variant lg:text-label-md">
                  <span className="hidden lg:inline">
                    Published · {paper.year} · {paper.authorRole}
                  </span>
                  {/* ·{" "} */}
                  {/* {paper.card.meta} */}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="writing-heading"
          className="space-y-4 lg:space-y-5"
        >
          <SectionHeader
            id="writing-heading"
            title="Recent writing"
            href="/writing"
            linkLabel="All writing"
          />
          <div
            className={cn(
              cardClass,
              "reveal divide-y divide-outline-variant/40 lg:space-y-4 lg:divide-y-0 lg:border-0 lg:bg-transparent lg:shadow-none"
            )}
          >
            {recentPosts.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className={cn(
                  "flex items-center justify-between gap-4 p-4 transition-colors duration-200 first:rounded-t-card last:rounded-b-card lg:rounded-card lg:border lg:border-outline-variant/50 lg:bg-surface-container-lowest lg:p-5 lg:hover:border-outline-variant",
                  focusRing
                )}
              >
                <div className="min-w-0 space-y-1.5">
                  <h3 className="font-sans text-title-md leading-snug font-semibold text-on-surface">
                    {post.frontmatter.title}
                  </h3>
                  <p className="font-mono text-label-sm font-normal text-on-surface-variant lg:text-label-md">
                    {categoryLabel(post.category)} ·{" "}
                    <time dateTime={post.frontmatter.publishedAt}>
                      {formatMonth(post.frontmatter.publishedAt)}
                    </time>{" "}
                    · {post.frontmatter.readingTime}
                  </p>
                </div>
                {post.frontmatter.coverImage && (
                  <PostCover
                    src={post.frontmatter.coverImage}
                    className="w-24 sm:w-32"
                  />
                )}
              </Link>
            ))}
          </div>
        </section>

        <section
          className={cn(
            mutedCardClass,
            "reveal space-y-3 p-5 text-center xl:hidden"
          )}
        >
          <h2 className="font-sans text-title-md font-semibold text-on-surface">
            Have a role, product, or research problem in mind?
          </h2>
          <InquiryCtaButton variant="gradient" topic="role">
            Work with me
          </InquiryCtaButton>
          <p className="font-mono text-label-md font-normal text-on-surface-variant">
            {IDENTITY.email}
          </p>
        </section>
      </div>
    </AppShell>
  )
}
