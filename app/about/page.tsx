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
  focusRing,
  mutedCardClass,
  textLinkClass,
} from "@/components/system/primitives"
import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  IDENTITY,
  SKILL_GROUPS,
  type ExperienceItem,
} from "@/content/general"
import { personJsonLd } from "@/lib/seo/jsonld"
import { cn } from "@/lib/utils"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata({
  title: "About",
  description:
    "Background, verified production stack, NDA-clean experience timeline, education, and downloadable Resume PDF for Muhammad Azlaan Zubair.",
  path: "/about",
})

const sectionClass =
  "space-y-4 lg:space-y-5 lg:border-t lg:border-outline-variant/50 lg:pt-2"
const sectionHeadingClass =
  "text-headline-sm text-on-surface lg:pt-4 lg:text-headline-md"

/** Skills as quiet reference text, so the experience timeline leads the page. */
function SkillsList() {
  return (
    <dl className="space-y-3.5">
      {SKILL_GROUPS.map((group) => (
        <div key={group.category} className="space-y-1">
          <dt className="text-label-lg text-on-surface">{group.category}</dt>
          <dd className="text-body-md text-on-surface-variant">
            {group.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function TimelineItem({
  item,
  current,
}: {
  item: ExperienceItem
  current: boolean
}) {
  return (
    <li className="group/item relative reveal pb-9 pl-7 [--reveal-y:0px] last:pb-0 lg:pb-10 lg:pl-9">
      {/* Rail segment: runs between two markers, so it stops at the last one. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-7 -bottom-1 left-[5px] w-px group-last/item:hidden",
          current
            ? "bg-linear-to-b from-link to-outline-variant/60"
            : "bg-outline-variant/60"
        )}
      />
      {/* Marker, centred on the role's 28px line. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[8.5px] left-0 size-[11px] rounded-full",
          current
            ? "bg-link ring-4 ring-link/15"
            : "border-2 border-outline-variant bg-surface-container-lowest"
        )}
      />

      <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-sans text-title-lg leading-7 font-semibold text-on-surface">
          {item.role}
        </h3>
        <p
          className={cn(
            "shrink-0 font-mono text-label-md leading-6 max-sm:hidden",
            current ? "text-link" : "text-on-surface-variant"
          )}
        >
          {item.timeframe}
        </p>
      </div>
      <p className="text-body-md text-on-surface-variant">
        <a
          href={item.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "rounded-sm font-medium text-link hover:underline",
            focusRing
          )}
        >
          {item.company}
        </a>{" "}
        · {item.location}
      </p>
      <p className="mt-1 font-mono text-label-md leading-6 text-on-surface-variant sm:hidden">
        {item.timeframe}
      </p>
      <p className="mt-2.5 text-body-md text-pretty text-on-surface-variant">
        {item.brief}
      </p>
    </li>
  )
}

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

          <RailCard title="Technologies & skills" className="space-y-4 p-6">
            <SkillsList />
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
              I&apos;m a product engineer. My depth is in frontend, but I like
              to own a feature from discovery to launch. I have 5+ years of
              experience building production web and AI products for startups,
              e-commerce, insurance and enterprise teams.
            </p>
            <p>
              Right now I&apos;m at PM Workbench AI, a US startup making an AI
              product for product managers. I own the frontend, including the
              live AI chat, the document editor, and the screens that bring in
              feedback from tools like Slack and Google Drive.
            </p>
            <p>
              I completed my MS in Software Engineering at FAST-NUCES, and I
              publish research. In my first-author paper, we compared GPT-4o, o1
              and human QA across 3,682 test cases. o1 was only 3 to 5% better,
              at about three times the compute cost. I bring the same question
              to my engineering work: does the expensive option pay for itself?
            </p>
            <p>
              In 2026, I led a team of four to the top 10 at the UBL National
              Innovation Hackathon. Later I took our idea to bank staff, and
              their answers showed me the delay wasn&apos;t where I thought. So
              I changed the plan.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="experience-heading"
          className={cn(sectionClass, "lg:space-y-6")}
        >
          <h2 id="experience-heading" className={sectionHeadingClass}>
            Experience timeline
          </h2>
          <ol className={cn(cardClass, "p-5 lg:p-7")}>
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <TimelineItem key={item.id} item={item} current={index === 0} />
            ))}
          </ol>
        </section>

        {/* The right rail carries this from xl up. */}
        <section
          aria-labelledby="skills-heading"
          className={cn(sectionClass, "xl:hidden")}
        >
          <h2 id="skills-heading" className={sectionHeadingClass}>
            Technologies &amp; skills
          </h2>
          <div className={cn(mutedCardClass, "reveal p-5 lg:p-6")}>
            <SkillsList />
          </div>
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
                  "flex reveal flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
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
            "flex reveal flex-col items-start gap-3 p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:p-6"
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
