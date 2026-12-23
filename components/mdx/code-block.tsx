"use client"

import * as React from "react"
import { toast } from "sonner"
import { Icon } from "@/components/ui/icon"

type CodeBlockProps = React.HTMLAttributes<HTMLPreElement> & {
  "data-language"?: string
}

/** Dark code panel with a language label and a copy control, as in Stitch. */
export function CodeBlock({ children, ...props }: CodeBlockProps) {
  const ref = React.useRef<HTMLPreElement>(null)
  const [copied, setCopied] = React.useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? "")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Copy failed. Select the code and copy it manually.")
    }
  }

  return (
    <>
      <div className="flex items-center justify-between border-b border-white/10 py-2.5 pr-3 pl-5">
        <span className="font-mono text-label-md text-[#c4c5d6]">
          {props["data-language"] ?? "text"}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 font-mono text-label-sm text-[#f1f0f7] transition-colors outline-none hover:bg-primary focus-visible:ring-2 focus-visible:ring-white"
        >
          <Icon name={copied ? "check" : "content_copy"} size={14} />
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre ref={ref} {...props}>
        {children}
      </pre>
    </>
  )
}
