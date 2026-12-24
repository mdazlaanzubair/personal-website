import type { MetadataRoute } from "next"
import { SITE_URL } from "@/content/general"
import {
  getAllCaseStudies,
  getAllProjects,
  getAllWritingPosts,
} from "@/lib/content/loader"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified here: a build date would claim every page changed on every
  // deploy, and Google then ignores the dates that are real.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/research`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/writing`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work-with-me`, changeFrequency: "monthly", priority: 0.7 },
  ]

  const workRoutes: MetadataRoute.Sitemap = [
    ...getAllCaseStudies().map((cs) => ({
      url: `${SITE_URL}${cs.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllProjects().map((proj) => ({
      url: `${SITE_URL}${proj.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ]

  const writingRoutes: MetadataRoute.Sitemap = getAllWritingPosts().map((post) => ({
    url: `${SITE_URL}${post.href}`,
    lastModified: new Date(post.frontmatter.updatedAt || post.frontmatter.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    ...(post.frontmatter.ogImage
      ? { images: [new URL(post.frontmatter.ogImage, SITE_URL).href] }
      : {}),
  }))

  return [...staticRoutes, ...workRoutes, ...writingRoutes]
}
