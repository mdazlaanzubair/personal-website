import { IDENTITY, RESEARCH_PAPERS, SITE_URL, VERIFIED_LINKS } from "@/content/general"

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: IDENTITY.fullName,
    alternateName: IDENTITY.shortName,
    url: SITE_URL,
    image: `${SITE_URL}${IDENTITY.avatar}`,
    email: `mailto:${IDENTITY.email}`,
    jobTitle: IDENTITY.role,
    description: IDENTITY.headline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    sameAs: VERIFIED_LINKS.filter((l) => l.external).map((l) => l.href),
    knowsAbout: [
      "Product Engineering",
      "Frontend Architecture",
      "Next.js",
      "React",
      "TypeScript",
      "LLM Evaluation",
      "AI for Software Engineering",
      "Computer Vision",
    ],
  }
}

export function scholarlyArticlesJsonLd() {
  const published = RESEARCH_PAPERS.filter((p) => p.status === "published")
  return {
    "@context": "https://schema.org",
    "@graph": published.map((paper) => ({
      "@type": "ScholarlyArticle",
      headline: paper.title,
      author: {
        "@type": "Person",
        name: IDENTITY.fullName,
        url: SITE_URL,
      },
      datePublished: `${paper.year}-01-01`,
      isPartOf: {
        "@type": "Periodical",
        name: paper.venue,
      },
      identifier: paper.doi ? `https://doi.org/${paper.doi}` : undefined,
      sameAs: paper.doiUrl,
      description: paper.summary,
    })),
  }
}

export function articleJsonLd(params: {
  type: "BlogPosting" | "Article"
  title: string
  description: string
  url: string
  publishedAt?: string
  updatedAt?: string
  tags?: string[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": params.type,
    headline: params.title,
    description: params.description,
    url: params.url,
    mainEntityOfPage: params.url,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt || params.publishedAt,
    keywords: params.tags?.join(", "),
    author: {
      "@type": "Person",
      name: IDENTITY.fullName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: IDENTITY.fullName,
      url: SITE_URL,
    },
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
