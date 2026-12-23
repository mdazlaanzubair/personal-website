import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { AppShell } from "@/components/shell/app-shell"
import {
  CopyEmailButton,
  RailCard,
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import {
  cardClass,
  Chip,
  mutedCardClass,
  textLinkClass,
} from "@/components/system/primitives"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  IDENTITY,
  SITE_URL,
  SKILL_GROUPS,
} from "@/content/general"
import { personJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, verified production stack, NDA-clean experience timeline, education, and downloadable Resume PDF for Muhammad Azlaan Zubair.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
}

const sectionClass =
  "space-y-4 lg:space-y-5 lg:border-t lg:border-outline-variant/50 lg:pt-2"
const sectionHeadingClass =
  "text-headline-sm text-on-surface lg:pt-4 lg:text-headline-md"

export default function AboutPage() {
  return (
    <AppShell
      mobileTitle="About"
      rightRail={
        <>
          <RailCard title="Resume (PDF)" className="space-y-4 p-6">
            <p className="-mt-2.5 text-body-md text-on-surface-variant">
              Engineering resume formatted for Product, Senior Frontend,
              Full-Stack, and AI roles.
            </p>
            <a
              href="/resume.pdf"
              download="Muhammad-Azlaan-Zubair-Resume.pdf"
              className={cn(buttonVariants(), "w-full")}
            >
              <Icon name="download" />
              Download Resume (PDF)
            </a>
          </RailCard>

          <VerifiedLinksCard className="p-6" />

          <WorkWithMeRailCard
            title="Open to roles"
            description={`${IDENTITY.location} · ${IDENTITY.timezone}. Open to remote global roles and EU relocation.`}
            ctaLabel="Work with me"
            topic="role"
            variant="accent"
            className="p-6"
          />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <div className="space-y-10 lg:space-y-12">
        <section aria-labelledby="story-heading" className="space-y-5">
          <div className="flex items-center gap-4">
            <Image
              src={IDENTITY.avatar}
              alt={IDENTITY.fullName}
              width={64}
              height={64}
              priority
              className="size-16 shrink-0 rounded-full border border-outline-variant/50 object-cover shadow-ambient lg:hidden"
            />
            <div className="space-y-1 lg:space-y-2.5">
              <p className="hidden font-mono text-label-md tracking-wider text-link uppercase lg:block">
                About · 5+ years shipping production software
              </p>
              <h1
                id="story-heading"
                className="text-headline-md text-on-surface lg:text-headline-lg"
              >
                {IDENTITY.fullName}
              </h1>
              <p className="text-body-md text-on-surface-variant lg:text-title-md">
                {IDENTITY.role} · {IDENTITY.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 xl:hidden">
            <a
              href="/resume.pdf"
              download="Muhammad-Azlaan-Zubair-Resume.pdf"
              className={buttonVariants()}
            >
              <Icon name="download" />
              Download Resume (PDF)
            </a>
            <CopyEmailButton className="w-auto rounded-full px-4 py-2.5" />
          </div>

          <div className="max-w-2xl space-y-4 text-body-md text-on-surface-variant max-lg:rounded-card max-lg:border max-lg:border-outline-variant/50 max-lg:bg-surface-container-lowest max-lg:p-5 max-lg:shadow-ambient lg:text-body-lg">
            <h2 className="text-headline-sm text-on-surface lg:hidden">
              My story
            </h2>
            <p>
              I am a Product Engineer with 5+ years of experience shipping
              production web and AI interfaces across startups, e-commerce
              platforms, insurance flows, and enterprise identity systems. My
              day-to-day focus sits where frontend craft meets messy real-world
              systems: real-time SSE and WebSocket interfaces, Next.js and React
              19 architectures, brownfield migrations, and AI workflows that
              stay inspectable when things fail.
            </p>
            <p>
              Alongside engineering delivery, I completed my MS in Software
              Engineering at FAST-NUCES and publish peer-reviewed research on
              LLM evaluation for software engineering (AI4SE) and efficient
              computer vision. That mix keeps my engineering work honest: I
              measure whether a fancier model or rewrite actually pays back the
              cost before committing a team to it.
            </p>
          </div>
        </section>

        <section aria-labelledby="skills-heading" className={sectionClass}>
          <h2 id="skills-heading" className={sectionHeadingClass}>
            Technologies &amp; skills
          </h2>
          <div className="grid grid-cols-1 gap-3 lg:gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="space-y-3 rounded-card border border-outline-variant/40 bg-surface-container-low p-4 lg:bg-surface-container-lowest lg:p-6 lg:shadow-ambient"
              >
                <h3 className="font-sans text-title-md font-semibold text-on-surface">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Chip className="bg-surface-container-lowest lg:bg-surface-container-low">
                        {item}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="experience-heading"
          className={cn(sectionClass, "lg:space-y-6")}
        >
          <h2 id="experience-heading" className={sectionHeadingClass}>
            Experience timeline
          </h2>
          <ol className="relative space-y-3.5 lg:space-y-8 lg:pl-6 lg:before:absolute lg:before:top-2 lg:before:bottom-2 lg:before:left-[7px] lg:before:w-0.5 lg:before:bg-outline-variant/70">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <li
                key={item.id}
                className="relative space-y-1.5 max-lg:rounded-card max-lg:border max-lg:border-outline-variant/50 max-lg:bg-surface-container-lowest max-lg:p-4 max-lg:shadow-ambient"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1.5 -left-6 hidden size-4 rounded-full ring-4 ring-surface lg:block",
                    index === 0 ? "bg-link" : "bg-outline-variant"
                  )}
                />
                <p
                  className={cn(
                    "font-mono text-label-md",
                    index === 0 ? "text-link" : "text-on-surface-variant"
                  )}
                >
                  {item.timeframe} ·{" "}
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm outline-none hover:text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.company}
                  </a>{" "}
                  · {item.location}
                </p>
                <h3 className="font-sans text-title-lg font-semibold text-on-surface">
                  {item.role}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {item.brief}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="education-heading"
          className={cn(sectionClass, "lg:space-y-4")}
        >
          <h2 id="education-heading" className={sectionHeadingClass}>
            Education
          </h2>
          <div className="grid grid-cols-1 gap-3 lg:gap-4">
            {EDUCATION.map((edu, index) => (
              <div
                key={edu.degree}
                className={cn(
                  cardClass,
                  "flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
                )}
              >
                <div>
                  <h3 className="font-sans text-title-md font-semibold text-on-surface">
                    {edu.degree}
                  </h3>
                  <a
                    href={edu.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm text-body-md text-on-surface-variant outline-none hover:text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {edu.institution}
                  </a>
                </div>
                <Chip
                  tone={index === 0 ? "accent" : "neutral"}
                  className="shrink-0 self-start px-3 sm:self-center"
                >
                  {edu.timeframe}
                </Chip>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-label="Research pointer"
          className={cn(
            mutedCardClass,
            "flex flex-col items-start gap-3 p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:p-6"
          )}
        >
          <p className="text-body-lg font-medium text-on-surface">
            Looking for peer-reviewed publications and Academic CV?
          </p>
          <Link
            href="/research"
            className={cn(
              textLinkClass,
              "shrink-0 text-label-lg font-semibold whitespace-nowrap"
            )}
          >
            View Research
            <Icon name="arrow_forward" size={16} />
          </Link>
        </section>
      </div>
    </AppShell>
  )
}
