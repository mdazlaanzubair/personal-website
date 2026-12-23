import type { Metadata } from "next"
import { AppShell } from "@/components/shell/app-shell"
import { CopyEmailButton, RailCard } from "@/components/shell/right-rail-cards"
import { InquiryCtaButton } from "@/components/inquiry/inquiry-cta-button"
import {
  cardClass,
  Chip,
  focusRing,
  mutedCardClass,
  textLinkClass,
} from "@/components/system/primitives"
import { PaperFooter } from "@/components/research/paper-footer"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  RESEARCH_PAPERS,
  SITE_URL,
  type ResearchPaper,
} from "@/content/general"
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

const SCHOLAR_URL = "https://scholar.google.com/citations?user=K7XC7-MAAAAJ"
const BENCHMARK_URL = "https://github.com/mdazlaanzubair/8x7b-nexus-test-gen"

const RESEARCH_FOCUS = [
  "AI4SE",
  "LLM Evaluation",
  "Efficient Computer Vision",
  "Human-in-the-Loop Agents",
]

const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const

/** Main title only; the full title, with its subtitle, is in the details. */
function mainTitle(paper: ResearchPaper) {
  return paper.title.split(": ")[0]
}

function PaperDetails({ paper }: { paper: ResearchPaper }) {
  const rows = [
    { label: "Full title", value: paper.title },
    { label: "Authors", value: paper.card.authors },
    { label: "Venue", value: paper.card.venue },
    { label: "DOI", value: paper.doi },
    { label: "Results", value: paper.card.summary },
  ].filter((row) => row.value)

  return (
    <dl className="mt-4 grid gap-x-4 gap-y-3 border-t border-outline-variant/40 pt-4 text-body-md sm:grid-cols-[5.5rem_minmax(0,1fr)]">
      {rows.map((row) => (
        <div key={row.label} className="sm:contents">
          <dt className="text-label-md leading-6 text-on-surface-variant">
            {row.label}
          </dt>
          <dd className="break-words text-on-surface">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Same rhythm as the writing cards: tag and meta, title, one line, links. */
function PaperCard({ paper }: { paper: ResearchPaper }) {
  const published = paper.status === "published"
  const title = mainTitle(paper)
  const linkClass = cn(textLinkClass, "gap-1.5 text-label-lg")

  return (
    <article
      className={cn(
        published ? cardClass : mutedCardClass,
        "reveal p-5 lg:p-6"
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 lg:mb-3.5">
        <Chip
          tone={published ? "accent" : "neutral"}
          className={published ? undefined : "bg-surface-container-lowest"}
        >
          {published ? paper.card.journal : "Ready to submit"}
        </Chip>
        <span className="font-mono text-label-sm font-normal text-on-surface-variant lg:text-label-md">
          {paper.authorRole} · {paper.year}
        </span>
      </div>
      <h3 className="mb-2.5 text-headline-sm text-on-surface">
        {paper.doiUrl ? (
          <a
            href={paper.doiUrl}
            {...externalProps}
            className={cn(
              "rounded-sm transition-colors duration-200 hover:text-link",
              focusRing
            )}
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="mb-4 text-body-md text-on-surface-variant">
        {paper.card.takeaway}
      </p>
      <PaperFooter title={title} details={<PaperDetails paper={paper} />}>
        {paper.doiUrl && (
          <a href={paper.doiUrl} {...externalProps} className={linkClass}>
            Read paper
            <Icon name="arrow_forward" size={16} />
          </a>
        )}
        {paper.repoUrl && (
          <a href={paper.repoUrl} {...externalProps} className={linkClass}>
            Code &amp; dataset
          </a>
        )}
        {!published && (
          <InquiryCtaButton
            topic="research"
            variant="link"
            className="rounded-sm border-0 p-0 text-label-lg"
          >
            Request preprint
            <Icon name="arrow_forward" size={16} />
          </InquiryCtaButton>
        )}
      </PaperFooter>
    </article>
  )
}

export default function ResearchPage() {
  const published = RESEARCH_PAPERS.filter((p) => p.status === "published")
  const prepared = RESEARCH_PAPERS.filter((p) => p.status === "ready-to-submit")
  const profileRow = cn(
    "flex items-center justify-between gap-2 rounded-xl bg-surface-container-lowest px-3 py-2 text-label-lg text-on-surface transition-colors duration-200 hover:text-link",
    focusRing
  )

  return (
    <AppShell
      mobileTitle="Research"
      mainClassName="lg:py-9"
      railClassName="py-8"
      rightRail={
        <>
          <RailCard title="Academic CV" size="lg">
            <p className="text-body-md text-on-surface-variant">
              Full publication record, research stack, and thesis details for
              PhD and RA labs.
            </p>
            <a
              href="/academic-cv.pdf"
              download="Muhammad-Azlaan-Zubair-Academic-CV.pdf"
              className={cn(buttonVariants(), "w-full")}
            >
              Download Academic CV (PDF)
            </a>
          </RailCard>

          <RailCard title="Academic profiles" size="lg" muted>
            <div className="flex flex-col gap-2.5">
              <a href={SCHOLAR_URL} {...externalProps} className={profileRow}>
                Google Scholar
                <Icon
                  name="open_in_new"
                  size={20}
                  className="shrink-0 text-on-surface-variant"
                />
              </a>
              <a href={BENCHMARK_URL} {...externalProps} className={profileRow}>
                <span className="truncate">GitHub (8x7b-nexus-test-gen)</span>
                <Icon
                  name="open_in_new"
                  size={20}
                  className="shrink-0 text-on-surface-variant"
                />
              </a>
              <CopyEmailButton />
            </div>
          </RailCard>

          <RailCard title="Research focus" size="lg">
            <ul className="flex flex-wrap gap-2">
              {RESEARCH_FOCUS.map((topic) => (
                <li key={topic}>
                  <Chip>{topic}</Chip>
                </li>
              ))}
            </ul>
            <InquiryCtaButton topic="research" variant="accent" className="w-full">
              Discuss research
              <Icon name="arrow_forward" />
            </InquiryCtaButton>
          </RailCard>
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(scholarlyArticlesJsonLd()),
        }}
      />

      <div className="flex flex-col gap-10">
        <header className="flex flex-col gap-2 lg:gap-3">
          <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            Research
          </h1>
          <p className="max-w-2xl text-body-md text-on-surface-variant lg:text-body-lg">
            Applied research in AI for Software Engineering (AI4SE), LLM
            evaluation, and efficient Computer Vision. MS Software Engineering
            at FAST-NUCES (Aug 2024 to Dec 2026).
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-3 xl:hidden">
            <a
              href="/academic-cv.pdf"
              download="Muhammad-Azlaan-Zubair-Academic-CV.pdf"
              className={buttonVariants()}
            >
              <Icon name="download" />
              Download Academic CV (PDF)
            </a>
            <a
              href={SCHOLAR_URL}
              {...externalProps}
              className={buttonVariants({ variant: "outline" })}
            >
              <Icon name="school" className="text-link" />
              Google Scholar
            </a>
          </div>
        </header>

        <section
          aria-labelledby="published-heading"
          className="flex flex-col gap-4 lg:gap-5"
        >
          <h2 id="published-heading" className="text-headline-sm text-on-surface">
            Peer-reviewed publications (2026)
          </h2>
          {published.map((paper) => (
            <PaperCard key={paper.id} paper={paper} />
          ))}
        </section>

        <section
          aria-labelledby="manuscripts-heading"
          className="flex flex-col gap-4 lg:gap-5"
        >
          <h2
            id="manuscripts-heading"
            className="text-headline-sm text-on-surface"
          >
            Manuscripts in preparation
          </h2>
          {prepared.map((paper) => (
            <PaperCard key={paper.id} paper={paper} />
          ))}
        </section>

        <section className={cn(cardClass, "reveal space-y-4 p-5 xl:hidden")}>
          <h2 className="text-headline-sm text-on-surface">
            Exploring funded PhD, RA, or AI4SE research collaboration?
          </h2>
          <InquiryCtaButton topic="research">
            Discuss research
            <Icon name="arrow_forward" />
          </InquiryCtaButton>
        </section>
      </div>
    </AppShell>
  )
}
