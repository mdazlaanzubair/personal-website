import type { MetadataRoute } from "next"
import { SITE_URL } from "@/content/general"
import {
  getAllCaseStudies,
  getAllProjects,
  getAllWritingPosts,
} from "@/lib/content/loader"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/research`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/writing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work-with-me`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ]

  const workRoutes: MetadataRoute.Sitemap = [
    ...getAllCaseStudies().map((cs) => ({
      url: `${SITE_URL}${cs.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllProjects().map((proj) => ({
      url: `${SITE_URL}${proj.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ]

  const writingRoutes: MetadataRoute.Sitemap = getAllWritingPosts().map((post) => ({
    url: `${SITE_URL}${post.href}`,
    lastModified: new Date(post.frontmatter.updatedAt || post.frontmatter.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...workRoutes, ...writingRoutes]
}
