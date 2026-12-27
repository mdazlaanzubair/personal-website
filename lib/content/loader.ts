import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import {
  caseStudyFrontmatterSchema,
  projectFrontmatterSchema,
  writingFrontmatterSchema,
  type CaseStudyFrontmatter,
  type ProjectFrontmatter,
  type TocHeading,
  type WritingCategory,
  type WritingFrontmatter,
} from "./schemas"

const CONTENT_ROOT = path.join(process.cwd(), "content")
const SOCIAL_IMAGE_NAME = "og.jpg"

export interface WritingPost {
  slug: string
  category: WritingCategory
  frontmatter: WritingFrontmatter
  content: string
  toc: TocHeading[]
  href: string
}

export interface CaseStudyItem {
  slug: string
  frontmatter: CaseStudyFrontmatter
  content: string
  toc: TocHeading[]
  href: string
}

export interface ProjectItem {
  slug: string
  frontmatter: ProjectFrontmatter
  content: string
  toc: TocHeading[]
  href: string
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/&amp;|&/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export function extractToc(markdown: string): TocHeading[] {
  const headings: TocHeading[] = []
  const seen = new Map<string, number>()
  let inCodeBlock = false

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trim()
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock) continue

    const match = /^(#{2,3})\s+(.+)$/.exec(line)
    if (!match) continue
    const level = match[1].length as 2 | 3
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_]/g, "")
      .trim()
    const baseId = slugifyHeading(text)
    if (!baseId) continue

    const count = seen.get(baseId) ?? 0
    seen.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count}`
    headings.push({ id, text, level })
  }

  return headings
}

function resolveRelativeAssetPath(
  section: "writing" | "case-studies" | "projects",
  subPath: string,
  relativeRef: string | undefined,
  sourceDir: string
): string | undefined {
  if (!relativeRef) return undefined
  if (relativeRef.startsWith("/") || relativeRef.startsWith("http")) return relativeRef

  const cleanRel = relativeRef.replace(/^\.\//, "")
  const fullSourcePath = path.join(sourceDir, cleanRel)
  if (!fs.existsSync(fullSourcePath)) {
    throw new Error(`Missing referenced image "${relativeRef}" in ${sourceDir}`)
  }

  const parsed = path.parse(cleanRel)
  const ext = parsed.ext.toLowerCase() === ".svg" ? ".svg" : ".webp"
  return `/content-assets/${section}/${subPath}/${parsed.name}${ext}`
}

/**
 * scripts/sync-assets.ts turns the `ogImage` of a post or case study, or its
 * cover, into a 1200x630 JPEG, because some apps don't show WebP or SVG link
 * previews.
 */
function resolveSocialImage(
  section: "writing" | "case-studies",
  subPath: string,
  relativeRef: string | undefined,
  sourceDir: string
): string | undefined {
  const resolved = resolveRelativeAssetPath(section, subPath, relativeRef, sourceDir)
  if (!resolved || resolved === relativeRef) return resolved
  return `/content-assets/${section}/${subPath}/${SOCIAL_IMAGE_NAME}`
}

function rewriteInlineMdxImages(
  markdown: string,
  section: "writing" | "case-studies" | "projects",
  subPath: string,
  sourceDir: string
): string {
  return markdown.replace(
    /!\[([^\]]*)\]\((\.\/[^)]+)\)/g,
    (_full, alt: string, relPath: string) => {
      const resolved = resolveRelativeAssetPath(section, subPath, relPath, sourceDir)
      return `![${alt}](${resolved ?? relPath})`
    }
  )
}

function formatLocalDateYmd(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function normalizeDateYmd(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value === "string") {
    const trimmed = value.trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return trimmed
    }
    const isoPrefix = /^(\d{4}-\d{2}-\d{2})T/.exec(trimmed)
    if (isoPrefix) {
      return isoPrefix[1]
    }
    const parsed = new Date(trimmed)
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10)
    }
  }
  return undefined
}

function estimateReadingTime(markdown: string): string {
  const plainText = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`#>*_~|-]+/g, " ")
  const words = plainText.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

function patchFrontmatterFields(
  raw: string,
  updates: {
    publishedAt?: { value: string; replaceDateKey: boolean }
    readingTime?: string
  }
): string {
  const match = /^(---\r?\n)([\s\S]*?)(\r?\n---(?:\r?\n|$))/.exec(raw)
  if (!match) return raw

  const [, openDelim, body, closeDelim] = match
  const eol = openDelim.includes("\r\n") ? "\r\n" : "\n"
  const lines = body.split(/\r?\n/)

  if (updates.publishedAt) {
    const { value, replaceDateKey } = updates.publishedAt
    const newLine = `publishedAt: "${value}"`
    const existingPublishedIdx = lines.findIndex((line) => /^\s*publishedAt\s*:/.test(line))
    const dateIdx = replaceDateKey
      ? lines.findIndex((line) => /^\s*date\s*:/.test(line))
      : -1

    if (existingPublishedIdx !== -1) {
      lines[existingPublishedIdx] = newLine
      if (dateIdx !== -1) {
        lines.splice(dateIdx, 1)
      }
    } else if (dateIdx !== -1) {
      lines[dateIdx] = newLine
    } else {
      const catIdx = lines.findIndex((line) => /^\s*category\s*:/.test(line))
      if (catIdx !== -1) {
        lines.splice(catIdx + 1, 0, newLine)
      } else {
        lines.push(newLine)
      }
    }
  }

  if (updates.readingTime) {
    const newLine = `readingTime: "${updates.readingTime}"`
    const existingReadingIdx = lines.findIndex((line) => /^\s*readingTime\s*:/.test(line))
    if (existingReadingIdx !== -1) {
      lines[existingReadingIdx] = newLine
    } else {
      const updatedIdx = lines.findIndex((line) => /^\s*updatedAt\s*:/.test(line))
      const publishedIdx = lines.findIndex((line) => /^\s*publishedAt\s*:/.test(line))
      const anchorIdx = updatedIdx !== -1 ? updatedIdx : publishedIdx
      if (anchorIdx !== -1) {
        lines.splice(anchorIdx + 1, 0, newLine)
      } else {
        lines.push(newLine)
      }
    }
  }

  return `${openDelim}${lines.join(eol)}${closeDelim}${raw.slice(match[0].length)}`
}

function normalizeWritingFrontmatter(
  mdxPath: string,
  raw: string,
  data: Record<string, unknown>,
  content: string
): Record<string, unknown> {
  const normalized: Record<string, unknown> = { ...data }
  const updates: {
    publishedAt?: { value: string; replaceDateKey: boolean }
    readingTime?: string
  } = {}

  const existingPublishedAt = normalizeDateYmd(data.publishedAt)
  if (existingPublishedAt) {
    normalized.publishedAt = existingPublishedAt
  } else {
    const fallbackDate = normalizeDateYmd(data.date)
    const resolvedDate = fallbackDate ?? formatLocalDateYmd(new Date())
    normalized.publishedAt = resolvedDate
    delete normalized.date
    updates.publishedAt = {
      value: resolvedDate,
      replaceDateKey: fallbackDate !== undefined || "date" in data,
    }
  }

  if (data.updatedAt !== undefined) {
    const normalizedUpdatedAt = normalizeDateYmd(data.updatedAt)
    if (normalizedUpdatedAt) {
      normalized.updatedAt = normalizedUpdatedAt
    }
  }

  const existingReadingTime =
    typeof data.readingTime === "string" && data.readingTime.trim().length > 0
      ? data.readingTime.trim()
      : undefined

  if (existingReadingTime) {
    normalized.readingTime = existingReadingTime
  } else {
    const computedReadingTime = estimateReadingTime(content)
    normalized.readingTime = computedReadingTime
    updates.readingTime = computedReadingTime
  }

  if (updates.publishedAt || updates.readingTime) {
    const updatedRaw = patchFrontmatterFields(raw, updates)
    if (updatedRaw !== raw) {
      try {
        fs.writeFileSync(mdxPath, updatedRaw, "utf8")
      } catch {
        // Ignore write errors in read-only environments; in-memory normalization still applies.
      }
    }
  }

  return normalized
}

export function getAllWritingPosts(): WritingPost[] {
  const writingDir = path.join(CONTENT_ROOT, "writing")
  if (!fs.existsSync(writingDir)) return []

  const posts: WritingPost[] = []
  const categories = fs
    .readdirSync(writingDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_"))

  for (const catEntry of categories) {
    const catDir = path.join(writingDir, catEntry.name)
    const slugEntries = fs
      .readdirSync(catDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))

    for (const slugEntry of slugEntries) {
      const postDir = path.join(catDir, slugEntry.name)
      const mdxPath = path.join(postDir, "index.mdx")
      if (!fs.existsSync(mdxPath)) continue

      const raw = fs.readFileSync(mdxPath, "utf8")
      const { data, content } = matter(raw)
      const normalizedData = normalizeWritingFrontmatter(
        mdxPath,
        raw,
        data as Record<string, unknown>,
        content
      )
      const parsed = writingFrontmatterSchema.safeParse(normalizedData)
      if (!parsed.success) {
        throw new Error(
          `Invalid frontmatter in ${mdxPath}:\n${JSON.stringify(parsed.error.flatten().fieldErrors, null, 2)}`
        )
      }

      if (parsed.data.draft) {
        throw new Error(`Draft article "${mdxPath}" cannot be included in production build.`)
      }

      if (parsed.data.category !== catEntry.name) {
        throw new Error(
          `Category mismatch in ${mdxPath}: directory is "${catEntry.name}", frontmatter is "${parsed.data.category}".`
        )
      }

      const subPath = `${catEntry.name}/${slugEntry.name}`
      const coverImage = resolveRelativeAssetPath("writing", subPath, parsed.data.coverImage, postDir)
      const ogImage = resolveSocialImage(
        "writing",
        subPath,
        parsed.data.ogImage ?? parsed.data.coverImage,
        postDir
      )
      const rewrittenContent = rewriteInlineMdxImages(content, "writing", subPath, postDir)

      posts.push({
        slug: slugEntry.name,
        category: parsed.data.category,
        frontmatter: {
          ...parsed.data,
          coverImage,
          ogImage,
        },
        content: rewrittenContent,
        toc: extractToc(rewrittenContent),
        href: `/writing/${parsed.data.category}/${slugEntry.name}`,
      })
    }
  }

  return posts.sort((a, b) => {
    if (a.frontmatter.featured !== b.frontmatter.featured) {
      return a.frontmatter.featured ? -1 : 1
    }
    return b.frontmatter.publishedAt.localeCompare(a.frontmatter.publishedAt)
  })
}

export function getWritingPost(category: string, slug: string): WritingPost | undefined {
  return getAllWritingPosts().find((p) => p.category === category && p.slug === slug)
}

export function getAllCaseStudies(): CaseStudyItem[] {
  const dir = path.join(CONTENT_ROOT, "case-studies")
  if (!fs.existsSync(dir)) return []

  const items: CaseStudyItem[] = []
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_"))

  for (const entry of entries) {
    const itemDir = path.join(dir, entry.name)
    const mdxPath = path.join(itemDir, "index.mdx")
    if (!fs.existsSync(mdxPath)) continue

    const raw = fs.readFileSync(mdxPath, "utf8")
    const { data, content } = matter(raw)
    const parsed = caseStudyFrontmatterSchema.safeParse(data)
    if (!parsed.success) {
      throw new Error(
        `Invalid frontmatter in ${mdxPath}:\n${JSON.stringify(parsed.error.flatten().fieldErrors, null, 2)}`
      )
    }
    if (parsed.data.draft) {
      throw new Error(`Draft case study "${mdxPath}" cannot be included in production build.`)
    }

    const coverImage = resolveRelativeAssetPath(
      "case-studies",
      entry.name,
      parsed.data.coverImage,
      itemDir
    )
    const ogImage = resolveSocialImage(
      "case-studies",
      entry.name,
      parsed.data.ogImage ?? parsed.data.coverImage,
      itemDir
    )
    const rewrittenContent = rewriteInlineMdxImages(content, "case-studies", entry.name, itemDir)

    items.push({
      slug: entry.name,
      frontmatter: { ...parsed.data, coverImage, ogImage },
      content: rewrittenContent,
      toc: extractToc(rewrittenContent),
      href: `/work/${entry.name}`,
    })
  }

  return items.sort((a, b) => a.frontmatter.order - b.frontmatter.order)
}

export function getAllProjects(): ProjectItem[] {
  const dir = path.join(CONTENT_ROOT, "projects")
  if (!fs.existsSync(dir)) return []

  const items: ProjectItem[] = []
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_"))

  for (const entry of entries) {
    const itemDir = path.join(dir, entry.name)
    const mdxPath = path.join(itemDir, "index.mdx")
    if (!fs.existsSync(mdxPath)) continue

    const raw = fs.readFileSync(mdxPath, "utf8")
    const { data, content } = matter(raw)
    const parsed = projectFrontmatterSchema.safeParse(data)
    if (!parsed.success) {
      throw new Error(
        `Invalid frontmatter in ${mdxPath}:\n${JSON.stringify(parsed.error.flatten().fieldErrors, null, 2)}`
      )
    }
    if (parsed.data.draft) {
      throw new Error(`Draft project "${mdxPath}" cannot be included in production build.`)
    }

    const coverImage = resolveRelativeAssetPath(
      "projects",
      entry.name,
      parsed.data.coverImage,
      itemDir
    )
    const rewrittenContent = rewriteInlineMdxImages(content, "projects", entry.name, itemDir)

    items.push({
      slug: entry.name,
      frontmatter: { ...parsed.data, coverImage },
      content: rewrittenContent,
      toc: extractToc(rewrittenContent),
      href: `/work/${entry.name}`,
    })
  }

  return items.sort((a, b) => a.frontmatter.order - b.frontmatter.order)
}

export type WorkDetailItem =
  | { type: "case-study"; item: CaseStudyItem }
  | { type: "project"; item: ProjectItem }

export function getAllWorkSlugs(): string[] {
  return [
    ...getAllCaseStudies().map((c) => c.slug),
    ...getAllProjects().map((p) => p.slug),
  ]
}

export function getWorkItemBySlug(slug: string): WorkDetailItem | undefined {
  const cs = getAllCaseStudies().find((c) => c.slug === slug)
  if (cs) return { type: "case-study", item: cs }
  const proj = getAllProjects().find((p) => p.slug === slug)
  if (proj) return { type: "project", item: proj }
  return undefined
}
