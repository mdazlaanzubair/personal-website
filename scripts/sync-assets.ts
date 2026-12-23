import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const ROOT = process.cwd()
const CONTENT_ROOT = path.join(ROOT, "content")
const PUBLIC_ASSETS_ROOT = path.join(ROOT, "public", "content-assets")
const PUBLIC_ROOT = path.join(ROOT, "public")

const RASTER_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"])
const COPY_EXTS = new Set([".svg"])
const CONTENT_SECTIONS = ["writing", "case-studies", "projects"] as const

async function pathExists(target: string): Promise<boolean> {
  try {
    await fs.access(target)
    return true
  } catch {
    return false
  }
}

async function walkFiles(dir: string): Promise<string[]> {
  if (!(await pathExists(dir))) return []
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const results: string[] = []
  for (const entry of entries) {
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...(await walkFiles(full)))
    } else if (entry.isFile()) {
      results.push(full)
    }
  }
  return results
}

async function optimizeBrandPortraits() {
  const portraits = [
    { src: "headshot.webp", out: "headshot.webp", width: 512 },
    { src: "portrait.png", out: "portrait.webp", width: 720 },
    { src: "architect.png", out: "architect.webp", width: 1200 },
  ]

  const outDir = path.join(PUBLIC_ASSETS_ROOT, "brand")
  await fs.mkdir(outDir, { recursive: true })

  for (const item of portraits) {
    const srcPath = path.join(PUBLIC_ROOT, item.src)
    if (!(await pathExists(srcPath))) continue
    const outPath = path.join(outDir, item.out)
    await sharp(srcPath)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(outPath)
  }
}

async function syncContentAssets() {
  await fs.rm(PUBLIC_ASSETS_ROOT, { recursive: true, force: true })
  await fs.mkdir(PUBLIC_ASSETS_ROOT, { recursive: true })

  await optimizeBrandPortraits()

  let syncedCount = 0
  for (const section of CONTENT_SECTIONS) {
    const sectionDir = path.join(CONTENT_ROOT, section)
    const files = await walkFiles(sectionDir)

    for (const file of files) {
      const ext = path.extname(file).toLowerCase()
      if (!RASTER_EXTS.has(ext) && !COPY_EXTS.has(ext)) continue

      const relFromContent = path.relative(CONTENT_ROOT, file)
      const parsed = path.parse(relFromContent)
      const isOg = parsed.name.toLowerCase().includes("og")

      if (COPY_EXTS.has(ext)) {
        const dest = path.join(PUBLIC_ASSETS_ROOT, relFromContent)
        await fs.mkdir(path.dirname(dest), { recursive: true })
        await fs.copyFile(file, dest)
        syncedCount++
        continue
      }

      const dest = path.join(PUBLIC_ASSETS_ROOT, parsed.dir, `${parsed.name}.webp`)
      await fs.mkdir(path.dirname(dest), { recursive: true })

      const pipeline = sharp(file)
      if (isOg) {
        pipeline.resize({ width: 1200, height: 630, fit: "cover" })
      } else {
        pipeline.resize({ width: 1600, withoutEnlargement: true })
      }
      await pipeline.webp({ quality: 82 }).toFile(dest)
      syncedCount++
    }
  }

  console.log(`[sync-assets] Synced brand portraits and ${syncedCount} content asset(s) to public/content-assets/`)
}

syncContentAssets().catch((err) => {
  console.error("[sync-assets] Failed:", err)
  process.exit(1)
})
