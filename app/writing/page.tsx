import { WritingCatalog } from "@/components/writing/writing-catalog"
import { getAllWritingPosts } from "@/lib/content/loader"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata({
  title: "AI & Engineering Writer",
  nameFirst: true,
  description:
    "I write about building with AI in production: LLM evaluation, prompt design, token costs, AI interfaces, and frontend reliability, with sources to check.",
  path: "/writing",
})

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
      coverImage: post.frontmatter.coverImage,
    },
  }))

  return <WritingCatalog posts={posts} />
}
