import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AppShell } from "@/components/shell/app-shell"
import { RailCard } from "@/components/shell/right-rail-cards"
import { Fact, Facts } from "@/components/system/facts"
import { TocCard } from "@/components/system/toc-card"
import {
  Chip,
  focusRing,
  mutedCardClass,
  textLinkClass,
} from "@/components/system/primitives"
import { MdxContent } from "@/components/mdx/mdx-content"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { SITE_URL } from "@/content/general"
import {
  getAllCaseStudies,
  getAllProjects,
  getAllWorkSlugs,
  getWorkItemBySlug,
} from "@/lib/content/loader"
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld"
import { pageMetadata } from "@/lib/seo/metadata"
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
  const socialImage =
    found.type === "case-study" ? found.item.frontmatter.ogImage : undefined

  return pageMetadata({
    title,
    description,
    path: `/work/${slug}`,
    socialImage,
    article: {},
  })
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
  const heading = isCaseStudy
    ? (found.item.frontmatter.headline ?? fm.title)
    : fm.title
  const statusLabel = isCaseStudy
    ? found.item.frontmatter.status
    : found.item.frontmatter.badgeLabel
  // Four cells at most: the role first, then the strongest verified facts.
  const facts = isCaseStudy
    ? [
        { label: "Role", value: found.item.frontmatter.role },
        ...found.item.frontmatter.highlights,
      ].slice(0, 4)
    : found.item.frontmatter.metrics
  const coverImage = isCaseStudy
    ? found.item.frontmatter.coverImage
    : undefined
  const liveLabel = isCaseStudy
    ? "Open live prototype"
    : found.item.frontmatter.liveLabel
  const socialImage = isCaseStudy ? found.item.frontmatter.ogImage : undefined
  const url = `${SITE_URL}/work/${slug}`

  const siblings = (isCaseStudy ? getAllCaseStudies() : getAllProjects()).filter(
    (item) => item.slug !== slug
  )

  const links = (
    <>
      {fm.liveUrl && (
        <a
          href={fm.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "xl:w-full")}
        >
          {liveLabel}
          <Icon name="open_in_new" />
        </a>
      )}
      {fm.repoUrl && (
        <a
          href={fm.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: fm.liveUrl ? "outline" : "default" }),
            "xl:w-full"
          )}
        >
          View on GitHub
          <Icon name="open_in_new" />
        </a>
      )}
    </>
  )
  const hasLinks = Boolean(fm.liveUrl || fm.repoUrl)

  return (
    <AppShell
      mobileTitle={isCaseStudy ? "Case study" : "Project"}
      mobileBackHref="/work"
      railClassName="space-y-6"
      rightRail={
        <>
          <TocCard headings={found.item.toc} numbered />

          <RailCard
            title={hasLinks ? "Links & scope" : "Verified scope"}
            muted
          >
            {hasLinks && <div className="space-y-2.5">{links}</div>}
            {fm.organization && (
              <p className="text-body-md text-on-surface-variant">
                {fm.organizationUrl ? (
                  <a
                    href={fm.organizationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={textLinkClass}
                  >
                    {fm.organization}
                    <Icon
                      name="arrow_outward"
                      size={16}
                      className="shrink-0"
                    />
                  </a>
                ) : (
                  fm.organization
                )}
              </p>
            )}
            <ul className="space-y-2.5">
              {fm.stack.map((tech) => (
                <li
                  key={tech}
                  className="flex items-start gap-2 font-mono text-label-md text-on-surface-variant"
                >
                  <Icon
                    name="check_circle"
                    size={16}
                    className="shrink-0 text-link"
                  />
                  {tech}
                </li>
              ))}
            </ul>
          </RailCard>

          <RailCard title={isCaseStudy ? "Next case studies" : "More projects"}>
            <div className="-mx-2.5 space-y-1">
              {siblings.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between gap-2 rounded-xl p-2.5 text-title-md text-on-surface transition-colors hover:bg-surface-container-low hover:text-link",
                    focusRing
                  )}
                >
                  {item.frontmatter.title}
                  <Icon
                    name="arrow_forward"
                    className="shrink-0 text-outline group-hover:text-link"
                  />
                </Link>
              ))}
            </div>
          </RailCard>

          <InquiryCtaButton topic="role" variant="accent" className="w-full">
            Discuss a role or project
            <Icon name="arrow_forward" />
          </InquiryCtaButton>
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
              image: socialImage,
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

      <article className="space-y-10 lg:space-y-12">
        <header className="space-y-5 lg:space-y-6">
          <Link
            href="/work"
            className={cn(
              "hidden items-center gap-2 rounded-sm text-label-lg text-on-surface-variant transition-colors hover:text-link lg:inline-flex",
              focusRing
            )}
          >
            <Icon name="arrow_back" />
            Back to Work
          </Link>

          <div className="flex flex-wrap items-center gap-2 lg:gap-2.5">
            <Chip tone="accent" className="px-3">
              {fm.timeframe}
            </Chip>
            <Chip tone="accent" className="px-3">
              {statusLabel}
            </Chip>
          </div>

          <div className="space-y-3 lg:space-y-4">
            <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              {heading}
            </h1>
            <p className="max-w-2xl text-body-md text-on-surface-variant lg:text-body-lg">
              {fm.subtitle}
            </p>
          </div>

          {hasLinks && (
            <div className="flex flex-wrap gap-2.5 xl:hidden">{links}</div>
          )}

          {facts.length > 0 && (
            <Facts className={cn(facts.length === 3 && "lg:grid-cols-3")}>
              {facts.map((fact) => (
                <Fact key={fact.label} label={fact.label}>
                  {fact.value}
                </Fact>
              ))}
            </Facts>
          )}

          {fm.ndaNote && (
            <p className="flex items-start gap-2 text-body-md text-on-surface-variant">
              <Icon name="info" className="mt-0.5 shrink-0 text-link" />
              {fm.ndaNote}
            </p>
          )}
        </header>

        {/* The cover repeats the headline, so it has no alt text. */}
        {coverImage && (
          <Image
            src={coverImage}
            alt=""
            width={1600}
            height={840}
            loading="eager"
            className="h-auto w-full rounded-card border border-outline-variant/50 object-cover"
          />
        )}

        <MdxContent source={found.item.content} numbered={isCaseStudy} />

        <section
          className={cn(
            mutedCardClass,
            "flex reveal flex-col gap-5 border-outline-variant/50 p-5 lg:p-7"
          )}
        >
          <div className="space-y-1.5">
            <h2 className="text-headline-sm text-on-surface">
              Hiring for Product or AI Engineering?
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Open to remote global and EU-relocation roles, and selective
              advisory work.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <InquiryCtaButton topic="role">
              Discuss a role or project
              <Icon name="arrow_forward" />
            </InquiryCtaButton>
            <Link href="/work" className={cn(textLinkClass, "text-label-lg")}>
              All work
            </Link>
          </div>
        </section>
      </article>
    </AppShell>
  )
}
