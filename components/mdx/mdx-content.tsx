import * as React from "react"
import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypePrettyCode from "rehype-pretty-code"
import Link from "next/link"
import {
  Cards,
  Check,
  CheckList,
  InfoCard,
  Layer,
  Layers,
  Metric,
  Metrics,
  People,
  Person,
} from "@/components/mdx/blocks"
import { CodeBlock } from "@/components/mdx/code-block"
import { getPublicImageSize } from "@/lib/content/image-size"
import { cn } from "@/lib/utils"

const linkClass =
  "font-medium text-link underline decoration-link/40 underline-offset-4 transition-colors hover:decoration-link"

const mdxComponents = {
  a: ({
    href = "",
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isInternal = href.startsWith("/") || href.startsWith("#")
    if (isInternal) {
      return (
        <Link href={href} className={linkClass} {...props}>
          {children}
        </Link>
      )
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
        {...props}
      >
        {children}
      </a>
    )
  },
  table: ({
    children,
    ...props
  }: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="not-prose my-6 overflow-hidden rounded-card border border-outline-variant/60 bg-surface-container-lowest shadow-ambient">
      <div className="overflow-x-auto">
        <table
          className="w-full min-w-[560px] border-collapse text-left"
          {...props}
        >
          {children}
        </table>
      </div>
    </div>
  ),
  thead: ({
    children,
    ...props
  }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-surface-container-low/60" {...props}>
      {children}
    </thead>
  ),
  th: ({
    children,
    ...props
  }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="px-5 py-3.5 text-label-md tracking-wider text-on-surface-variant uppercase"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({
    children,
    ...props
  }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="border-t border-outline-variant/40 px-5 py-3.5 align-top text-body-md text-on-surface-variant first:font-medium first:text-on-surface"
      {...props}
    >
      {children}
    </td>
  ),
  blockquote: ({
    children,
    ...props
  }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="not-prose my-6 rounded-card border-l-[3px] border-link bg-surface-container-low p-6 text-body-md text-on-surface"
      {...props}
    >
      {children}
    </blockquote>
  ),
  img: async ({
    src,
    alt = "",
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // The real size lets the browser reserve the space before the image loads.
    const size = await getPublicImageSize(src)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={size?.width}
        height={size?.height}
        loading="lazy"
        className="my-6 h-auto w-full rounded-card border border-outline-variant/50 bg-surface-container-lowest object-cover shadow-ambient"
        {...props}
      />
    )
  },
  pre: CodeBlock,
  Metrics,
  Metric,
  Cards,
  InfoCard,
  CheckList,
  Check,
  Layers,
  Layer,
  People,
  Person,
}

const PROSE = [
  "prose max-w-none text-body-md text-on-surface-variant lg:text-body-lg",
  "prose-headings:scroll-mt-20 prose-headings:font-heading prose-headings:text-on-surface lg:prose-headings:scroll-mt-10",
  "prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-headline-sm lg:prose-h2:text-headline-md",
  "prose-h3:mt-8 prose-h3:mb-2.5 prose-h3:text-title-lg prose-h3:font-semibold lg:prose-h3:text-headline-sm",
  "prose-p:my-4 prose-p:text-on-surface-variant",
  "prose-ul:my-4 prose-ol:my-4 prose-li:my-1.5 prose-li:text-on-surface-variant prose-li:marker:text-link",
  "prose-strong:font-semibold prose-strong:text-on-surface",
  "prose-code:rounded-md prose-code:bg-surface-container prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.86em] prose-code:font-medium prose-code:text-on-surface prose-code:before:content-none prose-code:after:content-none",
  "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
]

interface MdxContentProps {
  source: string
  /** Prefix each h2 with 01, 02, 03 ... (case studies). */
  numbered?: boolean
}

export function MdxContent({ source, numbered = false }: MdxContentProps) {
  return (
    <div className={cn(PROSE, numbered && "mdx-numbered")}>
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [
                rehypePrettyCode,
                {
                  keepBackground: false,
                  theme: {
                    light: "github-light",
                    dark: "github-dark",
                  },
                },
              ],
            ],
          },
        }}
      />
    </div>
  )
}
