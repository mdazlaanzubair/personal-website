"use client"

import * as React from "react"
import { focusRing } from "@/components/system/primitives"
import { Icon } from "@/components/ui/icon"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export interface TopicOption<T extends string> {
  id: T
  label: string
  count: number
}

/** One field: search first, then a topic menu at the end. */
export function WritingFilterBar<T extends string>({
  query,
  onQueryChange,
  topics,
  topic,
  onTopicChange,
}: {
  query: string
  onQueryChange: (query: string) => void
  topics: ReadonlyArray<TopicOption<T>>
  topic: T
  onTopicChange: (topic: T) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const topicLabel = topics.find((option) => option.id === topic)?.label

  return (
    <div
      role="search"
      className="flex h-15 items-center gap-2 rounded-card border border-outline-variant bg-surface-container-lowest pr-1.75 pl-4 shadow-ambient transition-colors has-[input:focus-visible]:border-link has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-primary-fixed sm:gap-3 sm:pl-5"
    >
      <Icon name="search" size={22} className="shrink-0 text-outline" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by title or topic"
        aria-label="Search articles by title or topic"
        className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ellipsis text-on-surface outline-none placeholder:text-outline [&::-webkit-search-cancel-button]:appearance-none"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onQueryChange("")
            inputRef.current?.focus()
          }}
          className={cn(
            "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface",
            focusRing
          )}
        >
          <Icon name="close" />
        </button>
      )}
      <span
        aria-hidden="true"
        className="h-7 w-px shrink-0 bg-outline-variant"
      />
      <Select
        value={topic}
        onValueChange={(value) => value && onTopicChange(value)}
      >
        <SelectTrigger
          aria-label={`Filter by topic: ${topicLabel}`}
          className={cn(
            "h-11 w-auto max-w-36 shrink-0 rounded-[0.875rem] border-transparent px-3 py-0 font-medium sm:max-w-none sm:px-3.5",
            topic === "all"
              ? "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
              : "bg-primary-fixed text-link [&_svg]:text-link"
          )}
        >
          <SelectValue className="block truncate">{topicLabel}</SelectValue>
        </SelectTrigger>
        {/* Offsets line the menu up with the field's edge, not the button's. */}
        <SelectContent
          align="end"
          alignOffset={-8}
          sideOffset={16}
          alignItemWithTrigger={false}
          className="w-75 max-w-[calc(100vw-2.5rem)] rounded-card p-2"
        >
          {topics.map((option) => (
            <SelectItem
              key={option.id}
              value={option.id}
              className="min-h-11 rounded-xl pr-10 pl-3 font-medium text-on-surface-variant aria-selected:bg-primary-fixed aria-selected:text-link data-highlighted:bg-surface-container aria-selected:data-highlighted:bg-primary-fixed [&_svg:not([class*='size-'])]:size-4.5"
            >
              <span className="flex-1">{option.label}</span>
              <span className="self-center font-mono text-label-md">
                {option.count}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
