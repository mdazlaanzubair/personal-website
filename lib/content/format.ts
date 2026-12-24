export const CATEGORY_LABELS: Record<string, string> = {
  "ai-evaluation": "AI & Evaluation",
  "product-frontend": "Product & Frontend",
  "research-notes": "Research Notes",
  analyze: "Analyze",
  automate: "Automate",
  build: "Build",
  compare: "Compare",
  "engineer-growth": "Engineer Growth",
  uncategorized: "Uncategorized",
}

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category
}

/** "2026-11-01" -> "Nov 2026". Parsed as UTC so the month never shifts. */
export function formatMonth(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
}
