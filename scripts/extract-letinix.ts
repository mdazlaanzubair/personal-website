import fs from "node:fs/promises"
import path from "node:path"

const SNAPSHOT_PATH =
  "/Users/mdazlaanzubair/Repositories/git-personal/letinix.com/.content/snapshot.json"
const ARCHIVE_ROOT = path.join(process.cwd(), "content", "_letinix-archive")

interface PortableSpan {
  _type?: string
  text?: string
  marks?: string[]
}

interface MarkDef {
  _key: string
  _type: string
  href?: string
}

interface PortableBlock {
  _type: string
  style?: string
  listItem?: string
  level?: number
  children?: PortableSpan[]
  markDefs?: MarkDef[]
  code?: string
  language?: string
  text?: PortableBlock[] | string
  rows?: {
    rows?: Array<{ cells?: string[] }>
  }
  asset?: {
    _id?: string
    url?: string
  } | null
  alt?: string
  caption?: string
}

interface SnapshotPost {
  _id: string
  title: string
  slug: string | { current: string }
  category?: string | { slug?: string } | null
  subseries?: string | null
  subtitle?: string | null
  excerpt?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
  originalPublishedAt?: string | null
  seo?: {
    metaTitle?: string
    metaDescription?: string
  } | null
  coverImage?: {
    alt?: string
    asset?: { _id?: string; url?: string } | null
  } | null
  body?: PortableBlock[]
}

function renderSpans(children: PortableSpan[] = [], markDefs: MarkDef[] = []): string {
  const markMap = new Map(markDefs.map((m) => [m._key, m]))
  return children
    .map((child) => {
      let text = child.text ?? ""
      if (!text) return ""
      const marks = child.marks ?? []
      for (const mark of marks) {
        if (mark === "strong") {
          text = `**${text}**`
        } else if (mark === "em") {
          text = `*${text}*`
        } else if (mark === "code") {
          text = `\`${text}\``
        } else {
          const def = markMap.get(mark)
          if (def?._type === "link" && def.href) {
            text = `[${text}](${def.href})`
          }
        }
      }
      return text
    })
    .join("")
}

function renderTable(rows: Array<{ cells?: string[] }>): string {
  if (!rows.length) return ""
  const header = rows[0]?.cells ?? []
  if (!header.length) return ""
  const escapeCell = (c: string) => c.replace(/\|/g, "\\|").replace(/\n/g, " ").trim()
  const lines = [
    `| ${header.map(escapeCell).join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
  ]
  for (const row of rows.slice(1)) {
    const cells = row.cells ?? []
    lines.push(`| ${cells.map(escapeCell).join(" | ")} |`)
  }
  return lines.join("\n")
}

function portableTextToMarkdown(
  blocks: PortableBlock[] = [],
  imageCatalog: Array<{ kind: string; url: string; alt: string; localFile: string }>
): string {
  const out: string[] = []
  let imgIndex = 1

  for (const block of blocks) {
    if (block._type === "block") {
      const content = renderSpans(block.children, block.markDefs).trim()
      if (!content) continue

      if (block.listItem === "bullet") {
        const indent = "  ".repeat(Math.max(0, (block.level ?? 1) - 1))
        out.push(`${indent}- ${content}`)
        continue
      }
      if (block.listItem === "number") {
        const indent = "  ".repeat(Math.max(0, (block.level ?? 1) - 1))
        out.push(`${indent}1. ${content}`)
        continue
      }

      switch (block.style) {
        case "h1":
          out.push(`# ${content}`)
          break
        case "h2":
          out.push(`## ${content}`)
          break
        case "h3":
          out.push(`### ${content}`)
          break
        case "h4":
          out.push(`#### ${content}`)
          break
        case "blockquote":
          out.push(`> ${content}`)
          break
        default:
          out.push(content)
          break
      }
    } else if (block._type === "code") {
      const lang = block.language ?? ""
      out.push(`\`\`\`${lang}\n${(block.code ?? "").trimEnd()}\n\`\`\``)
    } else if (block._type === "contentTable") {
      const tableRows = block.rows?.rows ?? []
      const md = renderTable(tableRows)
      if (md) out.push(md)
    } else if (block._type === "note") {
      if (Array.isArray(block.text)) {
        const inner = portableTextToMarkdown(block.text, imageCatalog)
        const quoted = inner
          .split("\n")
          .map((line) => `> ${line}`)
          .join("\n")
        out.push(quoted)
      } else if (typeof block.text === "string" && block.text.trim()) {
        out.push(`> ${block.text.trim()}`)
      }
    } else if (block._type === "bodyImage") {
      const url = block.asset?.url ?? ""
      const alt = block.alt ?? ""
      const ext = url ? path.extname(new URL(url).pathname) || ".webp" : ".webp"
      const localFile = `image-${imgIndex}${ext}`
      imgIndex++
      if (url) {
        imageCatalog.push({ kind: "body", url, alt, localFile })
      }
      out.push(`![${alt}](./${localFile})`)
      if (block.caption) {
        out.push(`*${block.caption}*`)
      }
    } else if (block._type === "divider") {
      out.push("---")
    }
  }

  return out.join("\n\n") + "\n"
}

function yamlString(value: string | null | undefined): string {
  if (!value) return '""'
  return JSON.stringify(value)
}

async function downloadImageSafe(url: string, destPath: string): Promise<boolean> {
  try {
    const res = await fetch(url)
    if (!res.ok) return false
    const buf = Buffer.from(await res.arrayBuffer())
    await fs.writeFile(destPath, buf)
    return true
  } catch {
    return false
  }
}

async function main() {
  const raw = await fs.readFile(SNAPSHOT_PATH, "utf8")
  const snapshot = JSON.parse(raw) as { posts: SnapshotPost[] }
  const posts = snapshot.posts ?? []

  await fs.rm(ARCHIVE_ROOT, { recursive: true, force: true })
  await fs.mkdir(ARCHIVE_ROOT, { recursive: true })

  let exported = 0
  let imagesDownloaded = 0
  let imagesSkipped = 0
  const manifest: Array<{
    id: string
    category: string
    slug: string
    title: string
    publishedAt: string | null
    archivePath: string
    images: Array<{ kind: string; url: string; alt: string; localFile: string; downloaded: boolean }>
  }> = []

  for (const post of posts) {
    const slug = typeof post.slug === "string" ? post.slug : post.slug?.current ?? post._id
    const rawCat =
      typeof post.category === "string"
        ? post.category
        : post.category?.slug ?? "uncategorized"
    const category = rawCat && rawCat.trim() ? rawCat.trim() : "uncategorized"

    const postDir = path.join(ARCHIVE_ROOT, category, slug)
    await fs.mkdir(postDir, { recursive: true })

    const imageCatalog: Array<{ kind: string; url: string; alt: string; localFile: string }> = []
    if (post.coverImage?.asset?.url) {
      const ext = path.extname(new URL(post.coverImage.asset.url).pathname) || ".webp"
      imageCatalog.push({
        kind: "cover",
        url: post.coverImage.asset.url,
        alt: post.coverImage.alt ?? "",
        localFile: `cover${ext}`,
      })
    }

    const bodyMd = portableTextToMarkdown(post.body ?? [], imageCatalog)

    const downloadedImages = []
    for (const img of imageCatalog) {
      const dest = path.join(postDir, img.localFile)
      const ok = await downloadImageSafe(img.url, dest)
      if (ok) imagesDownloaded++
      else imagesSkipped++
      downloadedImages.push({ ...img, downloaded: ok })
    }

    const frontmatter = [
      "---",
      `id: ${yamlString(post._id)}`,
      `title: ${yamlString(post.title)}`,
      `slug: ${yamlString(slug)}`,
      `category: ${yamlString(category)}`,
      `subseries: ${yamlString(post.subseries)}`,
      `subtitle: ${yamlString(post.subtitle)}`,
      `excerpt: ${yamlString(post.excerpt)}`,
      `publishedAt: ${yamlString(post.publishedAt)}`,
      `updatedAt: ${yamlString(post.updatedAt)}`,
      `originalPublishedAt: ${yamlString(post.originalPublishedAt)}`,
      `seoTitle: ${yamlString(post.seo?.metaTitle)}`,
      `seoDescription: ${yamlString(post.seo?.metaDescription)}`,
      `coverImageUrl: ${yamlString(post.coverImage?.asset?.url)}`,
      `coverImageAlt: ${yamlString(post.coverImage?.alt)}`,
      "---",
      "",
    ].join("\n")

    await fs.writeFile(path.join(postDir, "index.md"), frontmatter + bodyMd, "utf8")
    exported++

    manifest.push({
      id: post._id,
      category,
      slug,
      title: post.title,
      publishedAt: post.publishedAt ?? null,
      archivePath: `${category}/${slug}/index.md`,
      images: downloadedImages,
    })
  }

  await fs.writeFile(
    path.join(ARCHIVE_ROOT, "manifest.json"),
    JSON.stringify({ totalPosts: exported, extractedAt: new Date().toISOString(), posts: manifest }, null, 2),
    "utf8"
  )

  console.log(
    `[extract-letinix] Exported ${exported} posts to content/_letinix-archive/ (${imagesDownloaded} images downloaded, ${imagesSkipped} skipped)`
  )
}

main().catch((err) => {
  console.error("[extract-letinix] Failed:", err)
  process.exit(1)
})
