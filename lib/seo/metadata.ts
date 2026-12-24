import type { Metadata } from "next"
import { IDENTITY, SITE_URL } from "@/content/general"

/** The headshot on a 1200x630 canvas, built by scripts/sync-assets.ts. */
export const DEFAULT_SOCIAL_IMAGE = {
  url: "/content-assets/brand/og.jpg",
  width: 1200,
  height: 630,
  alt: IDENTITY.fullName,
}

interface PageMetadataInput {
  title: string
  /** Puts the name before the title, as on the home page: "Name | AI Researcher". */
  nameFirst?: boolean
  description: string
  /** Path from the site root, such as "/writing". */
  path: string
  /** A 1200x630 social image. Without one, the default headshot card is used. */
  socialImage?: string
  article?: {
    publishedTime?: string
    modifiedTime?: string
    section?: string
    tags?: string[]
  }
}

/**
 * Complete metadata for one page. Next.js replaces `openGraph` and `twitter`
 * as a whole instead of merging them with the layout, so every page has to set
 * all of their fields or it is shared with the home page's title or no image.
 */
export function pageMetadata({
  title,
  nameFirst,
  description,
  path,
  socialImage,
  article,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path}`
  // "Work" alone means little in a shared link, so listing pages add the name.
  const shareTitle = article
    ? title
    : nameFirst
      ? `${IDENTITY.fullName} | ${title}`
      : `${title} | ${IDENTITY.fullName}`
  const image = socialImage
    ? { url: socialImage, width: 1200, height: 630, alt: title }
    : DEFAULT_SOCIAL_IMAGE
  const shared = {
    url,
    title: shareTitle,
    description,
    siteName: IDENTITY.fullName,
    locale: "en_US",
    images: [image],
  }

  return {
    title: nameFirst ? { absolute: shareTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: article
      ? {
          ...shared,
          ...article,
          type: "article",
          authors: [`${SITE_URL}/about`],
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  }
}
