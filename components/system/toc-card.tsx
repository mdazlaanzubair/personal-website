import { List } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TocHeading } from "@/lib/content/schemas"
import { cn } from "@/lib/utils"

interface TocCardProps {
  headings: TocHeading[]
}

export function TocCard({ headings }: TocCardProps) {
  return (
    <Card size="sm" className="bg-card">
      <CardHeader className="pb-1">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <List className="size-4 text-primary" />
          <span>On this page</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {headings.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border bg-secondary/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
            This piece is a single continuous read without sub-sections.
          </p>
        ) : (
          <nav aria-label="Table of contents">
            <ul className="space-y-1">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className={cn(
                      "block rounded-md py-1 text-xs leading-snug text-muted-foreground transition-colors hover:text-primary",
                      heading.level === 3 ? "pl-4" : "pl-1 font-medium text-foreground/85"
                    )}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </CardContent>
    </Card>
  )
}
