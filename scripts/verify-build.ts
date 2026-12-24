import fs from "node:fs/promises"
import path from "node:path"
import zlib from "node:zlib"

const ROOT = process.cwd()
const OUT_DIR = path.join(ROOT, "out")

const REQUIRED_FILES = [
  "index.html",
  "work.html",
  "research.html",
  "writing.html",
  "about.html",
  "work-with-me.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "llms.txt",
  "resume.pdf",
  "academic-cv.pdf",
  "BingSiteAuth.xml",
  "_headers",
  "_redirects",
  "work/banking-copilot.html",
  "work/cobone.html",
  "work/yallacompare.html",
  "work/8x7b-nexus-test-gen.html",
  "work/llm-auto-composer.html",
  "work/transviti-entra-id.html",
  "work/kababjees-rethink.html",
  "writing/ai-evaluation/how-to-structure-system-prompts-for-production-llm-applications.html",
  "writing/ai-evaluation/best-value-local-ai-hardware-models.html",
  "writing/ai-evaluation/llm-input-output-token-pricing.html",
  "writing/product-frontend/github-actions-scheduled-workflows.html",
  "writing/ai-evaluation/why-token-counts-differ-from-word-counts.html",
]

const FORBIDDEN_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "old orange #ff5501", regex: /#ff5501/i },
  { label: "green #15803d", regex: /#15803d/i },
  { label: "rose/red #e11d48", regex: /#e11d48/i },
  { label: "old red #ef4435", regex: /#ef4435/i },
  { label: "warm gray #f9f9f7", regex: /#f9f9f7/i },
  { label: "warm gray #f4f4f2", regex: /#f4f4f2/i },
  { label: "Letinix reference", regex: /letinix/i },
  { label: "legacy email mdazlaan1996", regex: /mdazlaan1996/i },
  { label: "legacy email hello@mdazlaanzubair.com", regex: /hello@mdazlaanzubair\.com/i },
  { label: "public pricing $500", regex: /\$500/ },
  { label: "public pricing $1,200", regex: /\$1,200/ },
  { label: "fabricated claim 40% faster", regex: /40%\s*faster/i },
  { label: "forbidden phrase AST Test Harness", regex: /AST Test Harness/i },
  {
    label: "NDA-forbidden PM Workbench backend claim",
    regex: /extraction,\s*embedding,\s*semantic analysis/i,
  },
  { label: "em dash in rendered prose", regex: /—/ },
]

async function walkHtmlFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walkHtmlFiles(full)))
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(full)
    }
  }
  return files
}

function stripNonProseHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
}

function extractPdfTextTokens(pdfBuffer: Buffer): string {
  const latin = pdfBuffer.toString("latin1")
  const chunks: string[] = [latin]
  const streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g
  let match: RegExpExecArray | null
  while ((match = streamRegex.exec(latin)) !== null) {
    try {
      const rawBytes = Buffer.from(match[1], "latin1")
      const inflated = zlib.inflateSync(rawBytes).toString("latin1")
      chunks.push(inflated)
      // Decode PDF hex string arrays inside TJ operators: [<4c65...> 0 <676e...>] TJ
      const tjRegex = /\[([\s\S]*?)\]\s*TJ/g
      let tjMatch: RegExpExecArray | null
      while ((tjMatch = tjRegex.exec(inflated)) !== null) {
        const hexParts = [...tjMatch[1].matchAll(/<([0-9a-fA-F]+)>/g)]
          .map((m) => Buffer.from(m[1], "hex").toString("latin1"))
          .join("")
        if (hexParts) chunks.push(hexParts)
      }
    } catch {
      // non-Flate stream; skip
    }
  }
  return chunks.join("\n")
}

async function verifyPdf(relPath: string, expectedStrings: string[], failures: string[]) {
  const fullPath = path.join(OUT_DIR, relPath)
  const buf = await fs.readFile(fullPath)
  if (buf.length < 1000) {
    failures.push(`${relPath}: PDF is suspiciously small (${buf.length} bytes)`)
    return
  }
  if (!buf.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    failures.push(`${relPath}: missing %PDF- header`)
    return
  }
  const textCorpus = extractPdfTextTokens(buf)
  for (const expected of expectedStrings) {
    if (!textCorpus.includes(expected)) {
      failures.push(`${relPath}: missing selectable text "${expected}"`)
    }
  }
}

async function main() {
  const failures: string[] = []

  // 1. Check required files in out/
  for (const rel of REQUIRED_FILES) {
    try {
      await fs.access(path.join(OUT_DIR, rel))
    } catch {
      failures.push(`Missing required build output: out/${rel}`)
    }
  }

  // 2. Check Letinix archive count (53 posts)
  const archiveDir = path.join(ROOT, "content", "_letinix-archive")
  const archiveManifestRaw = await fs.readFile(
    path.join(archiveDir, "manifest.json"),
    "utf8"
  )
  const archiveManifest = JSON.parse(archiveManifestRaw) as { totalPosts: number }
  if (archiveManifest.totalPosts !== 53) {
    failures.push(
      `Expected 53 backed-up Letinix posts in content/_letinix-archive, found ${archiveManifest.totalPosts}`
    )
  }

  // 3. Scan app/globals.css for forbidden colors
  const globalsCss = await fs.readFile(path.join(ROOT, "app", "globals.css"), "utf8")
  for (const rule of FORBIDDEN_PATTERNS.slice(0, 6)) {
    if (rule.regex.test(globalsCss)) {
      failures.push(`app/globals.css matched forbidden token: ${rule.label}`)
    }
  }

  // 4. Scan all generated HTML files in out/
  const htmlFiles = await walkHtmlFiles(OUT_DIR)
  for (const file of htmlFiles) {
    const raw = await fs.readFile(file, "utf8")
    const visibleHtml = stripNonProseHtml(raw)
    const rel = path.relative(ROOT, file)

    for (const rule of FORBIDDEN_PATTERNS) {
      const target = rule.label.includes("em dash") ? visibleHtml : raw
      if (rule.regex.test(target)) {
        failures.push(`${rel} matched forbidden pattern: ${rule.label}`)
      }
    }
  }

  // 5. Verify llms.txt & sitemap.xml
  const llmsTxt = await fs.readFile(path.join(OUT_DIR, "llms.txt"), "utf8")
  if (/letinix/i.test(llmsTxt)) {
    failures.push("out/llms.txt contains forbidden Letinix reference")
  }
  if (!llmsTxt.includes("mdazlaanzubair@gmail.com")) {
    failures.push("out/llms.txt missing canonical email mdazlaanzubair@gmail.com")
  }

  // Every indexable page must be in the sitemap, whatever content is added.
  const sitemap = await fs.readFile(path.join(OUT_DIR, "sitemap.xml"), "utf8")
  for (const file of htmlFiles) {
    const html = await fs.readFile(file, "utf8")
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1]
    const listed =
      canonical &&
      [canonical, `${canonical}/`].some((url) => sitemap.includes(`<loc>${url}</loc>`))
    if (!listed) {
      failures.push(`${path.relative(ROOT, file)} is missing from out/sitemap.xml`)
    }
  }

  // 6. Verify vector PDFs
  await verifyPdf(
    "resume.pdf",
    ["Muhammad Azlaan Zubair", "mdazlaanzubair@gmail.com"],
    failures
  )
  await verifyPdf(
    "academic-cv.pdf",
    ["Muhammad Azlaan Zubair", "mdazlaanzubair@gmail.com"],
    failures
  )

  if (failures.length > 0) {
    console.error(`[verify-build] FAILED with ${failures.length} issue(s):`)
    for (const f of failures) {
      console.error(`  - ${f}`)
    }
    process.exit(1)
  }

  console.log(
    `[verify-build] PASSED: ${REQUIRED_FILES.length} required files verified, ${htmlFiles.length} HTML files clean, 2 vector PDFs valid, 53 Letinix posts archived.`
  )
}

main().catch((err) => {
  console.error("[verify-build] Crashed:", err)
  process.exit(1)
})
