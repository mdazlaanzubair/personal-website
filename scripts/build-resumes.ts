import fs from "node:fs/promises"
import path from "node:path"
import React from "react"
import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  renderToFile,
} from "@react-pdf/renderer"

const ROOT = process.cwd()
const RESUMES_DIR = path.join(ROOT, "content", "resumes")
const PUBLIC_DIR = path.join(ROOT, "public")

// Never split a word across lines: it breaks URLs and names like MongoDB.
Font.registerHyphenationCallback((word) => [word])

// The built-in Helvetica only covers Windows-1252. Anything else, such as "≈",
// prints as a wrong letter, so stop the build instead.
const UNPRINTABLE_RE =
  /[^\n\r\t\x20-\x7E\xA0-\xFF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/gu

function assertPrintable(markdown: string, fileName: string) {
  const found = [...new Set(markdown.match(UNPRINTABLE_RE) ?? [])]
  if (found.length > 0) {
    throw new Error(
      `${fileName} has characters the PDF font cannot print: ${found.join(" ")}`
    )
  }
}

interface InlineSegment {
  text: string
  bold?: boolean
  italic?: boolean
  href?: string
}

type ResumeBlock =
  | { kind: "name"; text: string }
  | { kind: "tagline"; text: string }
  | { kind: "contact"; text: string }
  | { kind: "section"; text: string }
  | { kind: "entryHeader"; left: string; right?: string }
  | { kind: "entryMeta"; left: string; right?: string }
  | { kind: "bullet"; text: string }
  | { kind: "paragraph"; text: string }

function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = []
  const tokenRe = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index) })
    }
    const token = match[0]
    if (token.startsWith("**") && token.endsWith("**")) {
      segments.push({ text: token.slice(2, -2), bold: true })
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch) {
        segments.push({ text: linkMatch[1], href: linkMatch[2] })
      } else {
        segments.push({ text: token })
      }
    } else if (token.startsWith("*") && token.endsWith("*")) {
      segments.push({ text: token.slice(1, -1), italic: true })
    }
    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) })
  }

  return segments
}

function parseResumeMarkdown(markdown: string): ResumeBlock[] {
  const blocks: ResumeBlock[] = []
  const lines = markdown.split(/\r?\n/)

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line === "---") continue

    if (line.startsWith("# ")) {
      blocks.push({ kind: "name", text: line.slice(2).trim() })
    } else if (line.startsWith("> ")) {
      blocks.push({ kind: "tagline", text: line.slice(2).trim() })
    } else if (line.startsWith("Contact: ")) {
      blocks.push({ kind: "contact", text: line.slice("Contact: ".length).trim() })
    } else if (line.startsWith("## ")) {
      blocks.push({ kind: "section", text: line.slice(3).trim() })
    } else if (line.startsWith("### ")) {
      const rest = line.slice(4).trim()
      const [left, right] = rest.split("|").map((s) => s.trim())
      blocks.push({ kind: "entryHeader", left, right })
    } else if (line.startsWith("_") && line.endsWith("_") && line.length > 2) {
      const rest = line.slice(1, -1).trim()
      const [left, right] = rest.split("|").map((s) => s.trim())
      blocks.push({ kind: "entryMeta", left, right })
    } else if (line.startsWith("- ")) {
      blocks.push({ kind: "bullet", text: line.slice(2).trim() })
    } else {
      blocks.push({ kind: "paragraph", text: line })
    }
  }

  return blocks
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 38,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.42,
    color: "#1A1B23",
    backgroundColor: "#FFFFFF",
  },
  header: {
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: "#0037B0",
  },
  name: {
    fontSize: 19,
    fontFamily: "Helvetica-Bold",
    color: "#1A1B23",
    letterSpacing: -0.3,
    lineHeight: 1.2,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: "#0037B0",
    marginBottom: 4,
  },
  contact: {
    fontSize: 8.6,
    color: "#434655",
  },
  sectionHeading: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#0037B0",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginTop: 11,
    marginBottom: 5,
    paddingBottom: 2.5,
    borderBottomWidth: 0.75,
    borderBottomColor: "#D9D9E5",
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginTop: 5,
    marginBottom: 1.5,
  },
  entryTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#1A1B23",
    flexShrink: 1,
    paddingRight: 8,
  },
  entryRight: {
    fontSize: 8.8,
    fontFamily: "Helvetica",
    color: "#434655",
    flexShrink: 0,
  },
  entryMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 3,
  },
  entryMeta: {
    fontSize: 8.8,
    fontFamily: "Helvetica-Oblique",
    color: "#434655",
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 2.8,
    paddingLeft: 4,
  },
  bulletDot: {
    width: 10,
    fontSize: 9.5,
    color: "#0037B0",
    fontFamily: "Helvetica-Bold",
  },
  bulletBody: {
    flex: 1,
    fontSize: 9.2,
    color: "#1A1B23",
  },
  paragraph: {
    fontSize: 9.2,
    color: "#1A1B23",
    marginBottom: 4,
  },
  bold: {
    fontFamily: "Helvetica-Bold",
  },
  italic: {
    fontFamily: "Helvetica-Oblique",
  },
  link: {
    color: "#0037B0",
    textDecoration: "none",
  },
})

function renderSegments(segments: InlineSegment[], keyPrefix: string) {
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}-${idx}`
    if (seg.href) {
      return React.createElement(
        Link,
        { key, src: seg.href, style: styles.link },
        seg.text
      )
    }
    if (seg.bold) {
      return React.createElement(Text, { key, style: styles.bold }, seg.text)
    }
    if (seg.italic) {
      return React.createElement(Text, { key, style: styles.italic }, seg.text)
    }
    return React.createElement(Text, { key }, seg.text)
  })
}

function buildPdfDocument(blocks: ResumeBlock[], docTitle: string) {
  const headerBlocks = blocks.filter(
    (b) => b.kind === "name" || b.kind === "tagline" || b.kind === "contact"
  )
  const bodyBlocks = blocks.filter(
    (b) => b.kind !== "name" && b.kind !== "tagline" && b.kind !== "contact"
  )

  return React.createElement(
    Document,
    {
      title: docTitle,
      author: "Muhammad Azlaan Zubair",
      subject: docTitle,
      creator: "mdazlaanzubair.com build pipeline",
    },
    React.createElement(
      Page,
      { size: "A4", style: styles.page },
      React.createElement(
        View,
        { style: styles.header },
        ...headerBlocks.map((block, i) => {
          if (block.kind === "name") {
            return React.createElement(Text, { key: `h-${i}`, style: styles.name }, block.text)
          }
          if (block.kind === "tagline") {
            return React.createElement(
              Text,
              { key: `h-${i}`, style: styles.tagline },
              block.text
            )
          }
          return React.createElement(
            Text,
            { key: `h-${i}`, style: styles.contact },
            ...renderSegments(parseInline(block.text), `c-${i}`)
          )
        })
      ),
      ...bodyBlocks.map((block, i) => {
        switch (block.kind) {
          case "section":
            return React.createElement(
              Text,
              { key: `b-${i}`, style: styles.sectionHeading, minPresenceAhead: 40 },
              block.text
            )
          case "entryHeader":
            return React.createElement(
              View,
              { key: `b-${i}`, style: styles.entryRow, wrap: false },
              React.createElement(Text, { style: styles.entryTitle }, block.left),
              block.right
                ? React.createElement(Text, { style: styles.entryRight }, block.right)
                : null
            )
          case "entryMeta":
            return React.createElement(
              View,
              { key: `b-${i}`, style: styles.entryMetaRow, wrap: false },
              React.createElement(Text, { style: styles.entryMeta }, block.left),
              block.right
                ? React.createElement(Text, { style: styles.entryMeta }, block.right)
                : null
            )
          case "bullet":
            return React.createElement(
              View,
              { key: `b-${i}`, style: styles.bulletRow },
              React.createElement(Text, { style: styles.bulletDot }, "•"),
              React.createElement(
                Text,
                { style: styles.bulletBody },
                ...renderSegments(parseInline(block.text), `bl-${i}`)
              )
            )
          default:
            return React.createElement(
              Text,
              { key: `b-${i}`, style: styles.paragraph },
              ...renderSegments(parseInline(block.text), `p-${i}`)
            )
        }
      })
    )
  )
}

async function compileResume(mdName: string, pdfName: string, title: string) {
  const mdPath = path.join(RESUMES_DIR, mdName)
  const pdfPath = path.join(PUBLIC_DIR, pdfName)
  const raw = await fs.readFile(mdPath, "utf8")
  assertPrintable(raw, mdName)
  const blocks = parseResumeMarkdown(raw)
  const doc = buildPdfDocument(blocks, title)
  await renderToFile(doc, pdfPath)
  const stat = await fs.stat(pdfPath)
  console.log(`[build-resumes] Built public/${pdfName} (${Math.round(stat.size / 1024)} KB)`)
}

async function main() {
  await compileResume(
    "resume.md",
    "resume.pdf",
    "Muhammad Azlaan Zubair - Product Engineer Resume"
  )
  await compileResume(
    "academic-cv.md",
    "academic-cv.pdf",
    "Muhammad Azlaan Zubair - Academic CV"
  )
}

main().catch((err) => {
  console.error("[build-resumes] Failed:", err)
  process.exit(1)
})
