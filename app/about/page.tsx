import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  MapPin,
} from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import {
  VerifiedLinksCard,
  WorkWithMeRailCard,
} from "@/components/shell/right-rail-cards"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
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

export default function AboutPage() {
  return (
    <AppShell
      mobileTitle="About"
      rightRail={
        <>
          <Card size="sm" className="border-primary/25 bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <FileText className="size-4 text-primary" />
                <span>Resume (PDF)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground">
              <p className="leading-relaxed">
                ATS-readable vector PDF compiled directly from Markdown for
                hiring managers, CTOs, and technical recruiters.
              </p>
              <a
                href="/resume.pdf"
                download="Muhammad-Azlaan-Zubair-Resume.pdf"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "w-full justify-center"
                )}
              >
                <Download className="size-3.5" />
                Download Resume (PDF)
              </a>
            </CardContent>
          </Card>

          <VerifiedLinksCard />

          <WorkWithMeRailCard
            title="Open to roles"
            description="Targeting remote global or EU-relocation Product, Senior Frontend, Full-Stack, and AI Engineering roles."
            ctaLabel="Discuss a role"
            topic="role"
          />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <div className="space-y-10">
        {/* 1. My Story + Download Resume (PDF) */}
        <section aria-labelledby="story-heading" className="space-y-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Image
              src={IDENTITY.portrait}
              alt={IDENTITY.fullName}
              width={96}
              height={96}
              priority
              className="size-20 rounded-2xl border border-border object-cover sm:size-24"
            />
            <div className="space-y-1.5">
              <Badge variant="default">{IDENTITY.role}</Badge>
              <h1
                id="story-heading"
                className="font-heading text-3xl font-semibold tracking-tight text-foreground"
              >
                {IDENTITY.fullName}
              </h1>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-primary" />
                <span>
                  {IDENTITY.location} ({IDENTITY.timezone}) · {IDENTITY.overlapNote}
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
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

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="/resume.pdf"
              download="Muhammad-Azlaan-Zubair-Resume.pdf"
              className={cn(buttonVariants({ variant: "default" }))}
            >
              <Download className="size-4" />
              Download Resume (PDF)
            </a>
            <Link
              href="/work-with-me?topic=role"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Get in touch
            </Link>
          </div>
        </section>

        <Separator />

        {/* 2. Technologies & Skills */}
        <section aria-labelledby="skills-heading" className="space-y-4">
          <h2
            id="skills-heading"
            className="font-heading text-xl font-semibold text-foreground"
          >
            Technologies &amp; skills
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {SKILL_GROUPS.map((group) => (
              <Card key={group.category} size="sm" className="bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">
                    {group.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="font-mono text-[11px] whitespace-normal"
                    >
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 3. NDA-Clean Experience Timeline */}
        <section aria-labelledby="experience-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="experience-heading"
              className="font-heading text-xl font-semibold text-foreground"
            >
              Experience timeline
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              2020 to Present
            </span>
          </div>

          <div className="space-y-4">
            {EXPERIENCE_TIMELINE.map((item) => (
              <Card key={item.id} size="sm" className="bg-card">
                <CardHeader className="gap-1.5 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-primary dark:text-[#93C5FD]">
                      {item.timeframe}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.location}
                    </span>
                  </div>
                  <CardTitle className="text-base">
                    <span>{item.role}</span>
                    <span className="mx-1.5 text-muted-foreground">·</span>
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:decoration-primary dark:text-[#93C5FD] dark:decoration-[#93C5FD]/40"
                    >
                      <span>{item.company}</span>
                      <ArrowUpRight className="size-3.5 shrink-0" />
                    </a>
                  </CardTitle>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {item.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="font-mono text-[10px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 4. Education */}
        <section aria-labelledby="education-heading" className="space-y-4">
          <h2
            id="education-heading"
            className="font-heading text-xl font-semibold text-foreground"
          >
            Education
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <Card key={edu.degree} size="sm">
                <CardHeader className="gap-1 pb-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <GraduationCap className="size-4 text-primary" />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {edu.timeframe}
                    </span>
                  </div>
                  <CardTitle className="text-base">{edu.degree}</CardTitle>
                  <a
                    href={edu.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1 text-xs font-medium text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:decoration-primary dark:text-[#93C5FD] dark:decoration-[#93C5FD]/40"
                  >
                    <span>{edu.institution}</span>
                    <ArrowUpRight className="mt-0.5 size-3 shrink-0" />
                  </a>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {edu.focus}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 5. Research Pointer Card */}
        <section aria-labelledby="research-pointer-heading">
          <Card size="sm" className="border-primary/25 bg-secondary/60">
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary dark:text-[#93C5FD]">
                  <FlaskConical className="size-3.5" />
                  <span>Academic track &amp; publications</span>
                </div>
                <h2
                  id="research-pointer-heading"
                  className="font-heading text-lg font-semibold text-foreground"
                >
                  Looking for publications or my Academic CV?
                </h2>
                <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
                  View both 2026 peer-reviewed publications (Elsevier Applied
                  Soft Computing &amp; Springer Nature Cureus), ready-to-submit
                  computer vision manuscripts, and the downloadable Academic CV
                  PDF.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/research"
                  className={cn(buttonVariants({ variant: "default", size: "sm" }))}
                >
                  Open Research Hub
                  <ArrowRight className="size-3.5" />
                </Link>
                <a
                  href="/academic-cv.pdf"
                  download="Muhammad-Azlaan-Zubair-Academic-CV.pdf"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Download className="size-3.5" />
                  Academic CV
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  )
}
