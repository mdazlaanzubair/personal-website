import { z } from "zod"

export const writingCategorySchema = z.enum([
  "ai-evaluation",
  "product-frontend",
  "research-notes",
  "analyze",
  "automate",
  "build",
  "compare",
  "engineer-growth",
  "uncategorized",
])

export type WritingCategory = z.infer<typeof writingCategorySchema>

export const writingFrontmatterSchema = z.object({
  title: z.string().min(10).max(110),
  description: z.string().min(40).max(165),
  category: writingCategorySchema,
  series: z.string().optional(),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  readingTime: z.string(),
  tags: z.array(z.string()).max(5),
  coverImage: z.string().optional(),
  ogImage: z.string().optional(),
  legacyLetinixUrl: z.string().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
})

export type WritingFrontmatter = z.infer<typeof writingFrontmatterSchema>

export const caseStudyFrontmatterSchema = z.object({
  title: z.string().min(3).max(110),
  subtitle: z.string().min(10).max(180),
  /** Full page headline. Falls back to `title`. */
  headline: z.string().max(110).optional(),
  /** Short context for the home card badge, e.g. "Top 10 Finalist". */
  cardLabel: z.string().optional(),
  /** Badges on the Work page card. */
  workLabels: z.array(z.string()).max(2).default([]),
  /** Compact technology line for small-screen cards. */
  cardStack: z.string().optional(),
  description: z.string().min(40).max(165),
  role: z.string(),
  organization: z.string(),
  organizationUrl: z.string().url().optional(),
  timeframe: z.string(),
  status: z.string(),
  featured: z.boolean().default(true),
  order: z.number().int().min(1),
  stack: z.array(z.string()).min(1).max(10),
  highlights: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    )
    .max(4)
    .default([]),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
  coverImage: z.string().optional(),
  ogImage: z.string().optional(),
  ndaNote: z.string().optional(),
  draft: z.boolean().default(false),
})

export type CaseStudyFrontmatter = z.infer<typeof caseStudyFrontmatterSchema>

export const projectFrontmatterSchema = z.object({
  title: z.string().min(3).max(110),
  subtitle: z.string().min(10).max(180),
  description: z.string().min(40).max(165),
  kind: z.enum(["open-source", "product", "enterprise", "concept-benchmark"]),
  badgeLabel: z.string(),
  organization: z.string().optional(),
  organizationUrl: z.string().url().optional(),
  timeframe: z.string(),
  order: z.number().int().min(1),
  stack: z.array(z.string()).min(1).max(10),
  metrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    )
    .max(4)
    .default([]),
  liveUrl: z.string().url().optional(),
  /** Text of the live link, e.g. "View on npm". */
  liveLabel: z.string().max(30).default("View live"),
  repoUrl: z.string().url().optional(),
  coverImage: z.string().optional(),
  ndaNote: z.string().optional(),
  draft: z.boolean().default(false),
})

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}
