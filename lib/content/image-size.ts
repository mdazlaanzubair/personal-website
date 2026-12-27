import path from "node:path"
import sharp from "sharp"

const ASSETS_ROOT = path.join(process.cwd(), "public", "content-assets")
const ASSETS_URL = "/content-assets/"

/**
 * Pixel size of an image built by scripts/sync-assets.ts, from its own file.
 * Undefined for anything else, such as a remote image.
 */
export async function getPublicImageSize(
  src: unknown
): Promise<{ width: number; height: number } | undefined> {
  if (typeof src !== "string" || !src.startsWith(ASSETS_URL)) return undefined
  try {
    const file = path.join(ASSETS_ROOT, src.slice(ASSETS_URL.length))
    const { width, height } = await sharp(file).metadata()
    return width && height ? { width, height } : undefined
  } catch {
    // A missing file still renders as an image, just without reserved space.
    return undefined
  }
}
