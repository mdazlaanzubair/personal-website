import Link from "next/link"
import { ArrowLeft, Briefcase, Compass, FlaskConical, PenLine } from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { VerifiedLinksCard, WorkWithMeRailCard } from "@/components/shell/right-rail-cards"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <AppShell
      mobileTitle="Not found"
      rightRail={
        <>
          <VerifiedLinksCard />
          <WorkWithMeRailCard />
        </>
      }
    >
      <div className="space-y-8 py-6">
        <div className="space-y-4">
          <Badge variant="default" className="font-mono">
            404 / Page not found
          </Badge>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            That page is not here anymore.
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            The link you followed may belong to an older URL or a typo. Use the
            main routes below to jump straight to work, peer-reviewed research,
            or technical writing.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/" className={cn(buttonVariants({ variant: "default" }))}>
              <ArrowLeft className="size-4" />
              Return home
            </Link>
            <Link href="/writing" className={cn(buttonVariants({ variant: "outline" }))}>
              <PenLine className="size-4" />
              Browse writing
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link href="/work" className="group block">
            <Card size="sm" className="h-full transition-colors group-hover:border-primary/40">
              <CardContent className="space-y-1.5">
                <Briefcase className="size-4 text-primary" />
                <div className="font-heading text-sm font-semibold text-foreground">
                  Selected work
                </div>
                <p className="text-xs text-muted-foreground">
                  Case studies and open-source engineering benchmarks.
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/research" className="group block">
            <Card size="sm" className="h-full transition-colors group-hover:border-primary/40">
              <CardContent className="space-y-1.5">
                <FlaskConical className="size-4 text-primary" />
                <div className="font-heading text-sm font-semibold text-foreground">
                  Research hub
                </div>
                <p className="text-xs text-muted-foreground">
                  2026 peer-reviewed publications and Academic CV.
                </p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/about" className="group block">
            <Card size="sm" className="h-full transition-colors group-hover:border-primary/40">
              <CardContent className="space-y-1.5">
                <Compass className="size-4 text-primary" />
                <div className="font-heading text-sm font-semibold text-foreground">
                  About &amp; Resume
                </div>
                <p className="text-xs text-muted-foreground">
                  Background, verified stack, and downloadable Resume PDF.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
