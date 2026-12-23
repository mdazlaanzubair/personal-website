import type { Metadata } from "next"
import { WritingCatalog } from "@/components/writing/writing-catalog"
import { SITE_URL } from "@/content/general"
import { getAllWritingPosts } from "@/lib/content/loader"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Pragmatic technical essays on production LLM systems, prompt structure, token pricing, local AI economics, and engineering reliability.",
  alternates: {
    canonical: `${SITE_URL}/writing`,
  },
}

export default function WritingPage() {
  const posts = getAllWritingPosts().map((post) => ({
    slug: post.slug,
    category: post.category,
    href: post.href,
    frontmatter: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      series: post.frontmatter.series,
      publishedAt: post.frontmatter.publishedAt,
      readingTime: post.frontmatter.readingTime,
      tags: post.frontmatter.tags,
    },
  }))

  return <WritingCatalog posts={posts} />
}
