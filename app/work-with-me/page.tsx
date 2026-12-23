import * as React from "react"
import type { Metadata } from "next"
import { Clock, Mail, MapPin } from "lucide-react"
import { AppShell } from "@/components/shell/app-shell"
import { CopyEmailButton } from "@/components/shell/right-rail-cards"
import { WorkWithMeClient } from "@/components/inquiry/work-with-me-client"
import { ContentSkeleton } from "@/components/system/content-skeleton"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IDENTITY, INQUIRY_TOPICS, SITE_URL } from "@/content/general"

export const metadata: Metadata = {
  title: "Work with me",
  description:
    "Reach out to Muhammad Azlaan Zubair regarding Product/AI Engineering roles, technical advisory, research collaboration, or paid technical writing.",
  alternates: {
    canonical: `${SITE_URL}/work-with-me`,
  },
}

export default function WorkWithMePage() {
  return (
    <AppShell
      mobileTitle="Work with me"
      rightRail={
        <>
          <Card size="sm" className="border-primary/20 bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <Mail className="size-4 text-primary" />
                <span>Direct email</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground">
              <p className="leading-relaxed">
                Prefer writing from your own inbox? Send details directly and
                include the role, team, or lab context.
              </p>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="block rounded-lg border border-border bg-secondary/60 px-3 py-2 font-mono text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary"
              >
                {IDENTITY.email}
              </a>
              <CopyEmailButton className="w-full justify-center" />
            </CardContent>
          </Card>

          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                Location &amp; overlap
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 text-foreground">
                <MapPin className="size-3.5 text-primary" />
                <span className="font-medium">{IDENTITY.location}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Clock className="size-3.5 text-primary" />
                <span className="font-mono">{IDENTITY.timezone}</span>
              </div>
              <p className="leading-relaxed">{IDENTITY.overlapNote}</p>
            </CardContent>
          </Card>

          <Card size="sm" className="bg-card">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-semibold">
                How visitors usually reach out
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              {INQUIRY_TOPICS.slice(0, 4).map((item) => (
                <div
                  key={item.value}
                  className="border-b border-border/60 pb-2 last:border-none last:pb-0"
                >
                  <div className="font-medium text-foreground">{item.label}</div>
                  <p className="mt-0.5 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      }
    >
      <div className="space-y-6">
        <header className="space-y-2">
          <Badge variant="default">Direct Inquiry</Badge>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            Work with me
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Open to remote global and EU-relocation Product, Senior Frontend,
            Full-Stack, and AI Engineering roles, funded PhD or RA lab openings,
            and selective technical advisory or writing.
          </p>
        </header>

        <Card size="default" className="bg-card">
          <CardContent>
            <React.Suspense fallback={<ContentSkeleton count={1} />}>
              <WorkWithMeClient />
            </React.Suspense>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
