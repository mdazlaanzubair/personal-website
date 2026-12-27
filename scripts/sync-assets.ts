import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import matter from "gray-matter"
import sharp from "sharp"

const ROOT = process.cwd()
const CONTENT_ROOT = path.join(ROOT, "content")
const PUBLIC_ASSETS_ROOT = path.join(ROOT, "public", "content-assets")
const PUBLIC_ROOT = path.join(ROOT, "public")

const RASTER_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"])
const COPY_EXTS = new Set([".svg"])
const CONTENT_SECTIONS = ["writing", "case-studies", "projects"] as const
/** Sections whose pages use their own image in link previews. */
const SOCIAL_IMAGE_SECTIONS = ["writing", "case-studies"] as const
const SCRIPT_PATH = fileURLToPath(import.meta.url)

/** One generated file. `deps` are extra files that also make it out of date. */
interface AssetJob {
  source: string
  dest: string
  deps?: string[]
  render: () => Promise<Buffer>
}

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

/**
 * An output carries its source's modified time, so a replaced image is noticed
 * even when the new file is older. An interrupted write never gets that time
 * and is redone on the next run.
 */
async function isUpToDate({ source, dest, deps = [] }: AssetJob): Promise<boolean> {
  try {
    const [src, out, ...others] = await Promise.all(
      [source, dest, SCRIPT_PATH, ...deps].map((file) => fs.stat(file))
    )
    return (
      out.size > 0 &&
      Math.abs(out.mtimeMs - src.mtimeMs) < 1000 &&
      others.every((other) => other.mtimeMs <= out.ctimeMs)
    )
  } catch {
    return false
  }
}

async function runJob(job: AssetJob) {
  const { mtime } = await fs.stat(job.source)
  const output = await job.render()
  await fs.mkdir(path.dirname(job.dest), { recursive: true })
  await fs.writeFile(job.dest, output)
  await fs.utimes(job.dest, mtime, mtime)
}

async function runJobs(jobs: AssetJob[]) {
  const queue = [...jobs]
  const workers = Math.max(1, Math.floor(os.availableParallelism() / 2))
  await Promise.all(
    Array.from({ length: workers }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) await runJob(job)
    })
  )
}

async function brandPortraitJobs(): Promise<AssetJob[]> {
  const portraits = [
    { src: "headshot.webp", out: "headshot.webp", width: 512 },
    { src: "portrait.png", out: "portrait.webp", width: 720 },
    { src: "architect.png", out: "architect.webp", width: 1200 },
  ]

  const jobs: AssetJob[] = []
  for (const item of portraits) {
    const source = path.join(PUBLIC_ROOT, item.src)
    if (!(await pathExists(source))) continue
    jobs.push({
      source,
      dest: path.join(PUBLIC_ASSETS_ROOT, "brand", item.out),
      render: () =>
        sharp(source)
          .resize({ width: item.width, withoutEnlargement: true })
          .webp({ quality: 84 })
          .toBuffer(),
    })
  }
  return jobs
}

/**
 * Default link preview: the headshot on a 1200x630 canvas in its own backdrop
 * color, with faded sides. A bare square is cropped through the hair by most
 * apps, and LinkedIn and Slack reject it as too small.
 */
async function renderDefaultSocialImage(source: string): Promise<Buffer> {
  const size = 630
  const fade = Buffer.from(
    `<svg width="${size}" height="${size}"><defs><linearGradient id="f">
      <stop offset="0" stop-opacity="0"/><stop offset="0.2"/>
      <stop offset="0.8"/><stop offset="1" stop-opacity="0"/>
    </linearGradient></defs><rect width="100%" height="100%" fill="url(#f)"/></svg>`
  )
  const portrait = await sharp(source)
    .resize(size, size, { fit: "cover" })
    .ensureAlpha()
    .composite([{ input: fade, blend: "dest-in" }])
    .png()
    .toBuffer()

  return sharp({
    create: { width: 1200, height: size, channels: 3, background: "#0d0f13" },
  })
    .composite([{ input: portrait, gravity: "centre" }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer()
}

async function defaultSocialImageJobs(): Promise<AssetJob[]> {
  const source = path.join(PUBLIC_ROOT, "headshot.webp")
  if (!(await pathExists(source))) return []
  return [
    {
      source,
      dest: path.join(PUBLIC_ASSETS_ROOT, "brand", "og.jpg"),
      render: () => renderDefaultSocialImage(source),
    },
  ]
}

/**
 * 1200x630 JPEG per post and case study for link previews, from `ogImage` or
 * the cover.
 */
async function socialImageJobs(): Promise<AssetJob[]> {
  const files = await Promise.all(
    SOCIAL_IMAGE_SECTIONS.map((section) => walkFiles(path.join(CONTENT_ROOT, section)))
  )
  const posts = files.flat().filter((file) => path.basename(file) === "index.mdx")
  const jobs: AssetJob[] = []
  for (const file of posts) {
    const { data } = matter(await fs.readFile(file, "utf8"))
    const ref: unknown = data.ogImage ?? data.coverImage
    if (typeof ref !== "string" || ref.startsWith("/") || ref.startsWith("http")) continue

    const postDir = path.dirname(file)
    const source = path.join(postDir, ref)
    // The loader reports a missing image with the post's path.
    if (!(await pathExists(source))) continue

    jobs.push({
      source,
      dest: path.join(PUBLIC_ASSETS_ROOT, path.relative(CONTENT_ROOT, postDir), "og.jpg"),
      deps: [file],
      render: () =>
        sharp(source)
          .resize({ width: 1200, height: 630, fit: "cover" })
          .flatten({ background: "#ffffff" })
          .jpeg({ quality: 86, mozjpeg: true })
          .toBuffer(),
    })
  }
  return jobs
}

async function contentImageJobs(): Promise<AssetJob[]> {
  const jobs: AssetJob[] = []
  for (const section of CONTENT_SECTIONS) {
    for (const source of await walkFiles(path.join(CONTENT_ROOT, section))) {
      const ext = path.extname(source).toLowerCase()
      const relFromContent = path.relative(CONTENT_ROOT, source)

      if (COPY_EXTS.has(ext)) {
        jobs.push({
          source,
          dest: path.join(PUBLIC_ASSETS_ROOT, relFromContent),
          render: () => fs.readFile(source),
        })
        continue
      }
      if (!RASTER_EXTS.has(ext)) continue

      const parsed = path.parse(relFromContent)
      const isOg = parsed.name.toLowerCase().includes("og")
      jobs.push({
        source,
        dest: path.join(PUBLIC_ASSETS_ROOT, parsed.dir, `${parsed.name}.webp`),
        render: () =>
          sharp(source)
            .resize(
              isOg
                ? { width: 1200, height: 630, fit: "cover" }
                : { width: 1600, withoutEnlargement: true }
            )
            .webp({ quality: 82 })
            .toBuffer(),
      })
    }
  }
  return jobs
}

/** Removes outputs whose source image or post is gone. */
async function pruneStaleAssets(jobs: AssetJob[]): Promise<number> {
  const expected = new Set(jobs.map((job) => job.dest))
  const stale = (await walkFiles(PUBLIC_ASSETS_ROOT)).filter((file) => !expected.has(file))
  await Promise.all(stale.map((file) => fs.rm(file, { force: true })))
  return stale.length
}

/**
 * Updates public/content-assets in place. It is never emptied first: a running
 * dev server reads from it, and an interrupted run must not lose images.
 */
async function syncContentAssets() {
  const jobs = (
    await Promise.all([
      brandPortraitJobs(),
      defaultSocialImageJobs(),
      contentImageJobs(),
      socialImageJobs(),
    ])
  ).flat()

  const upToDate = await Promise.all(jobs.map(isUpToDate))
  const pending = jobs.filter((_, index) => !upToDate[index])

  if (pending.length > 0) {
    console.log(`[sync-assets] Optimizing ${pending.length} of ${jobs.length} image(s)...`)
    await runJobs(pending)
  }
  const removed = await pruneStaleAssets(jobs)

  console.log(
    `[sync-assets] ${jobs.length} image(s) ready in public/content-assets/ (${pending.length} updated, ${removed} removed)`
  )
}

syncContentAssets().catch((err) => {
  console.error("[sync-assets] Failed:", err)
  process.exit(1)
})
