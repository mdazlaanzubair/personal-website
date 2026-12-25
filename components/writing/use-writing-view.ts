"use client"

import * as React from "react"
import { WRITING_CATEGORIES } from "@/content/general"

export type CategoryFilter = (typeof WRITING_CATEGORIES)[number]["id"]

/** How many more articles each scroll adds to the list. */
export const PAGE_SIZE = 10

interface WritingView {
  query: string
  category: CategoryFilter
  /** How many matching articles are on the page. */
  shown: number
}

const DEFAULT_VIEW: WritingView = {
  query: "",
  category: "all",
  shown: PAGE_SIZE,
}
const HISTORY_KEY = "writingView"
/** Safari limits how often a page may write to its history entry. */
const SAVE_DELAY_MS = 150

function readSavedView(): string | null {
  const saved: unknown = window.history.state?.[HISTORY_KEY]
  return typeof saved === "string" ? saved : null
}

function parseView(saved: string | null): WritingView {
  if (!saved) return DEFAULT_VIEW
  try {
    const { query, category, shown } = JSON.parse(saved)
    return {
      query: typeof query === "string" ? query : "",
      category:
        WRITING_CATEGORIES.find((cat) => cat.id === category)?.id ?? "all",
      shown: Number.isInteger(shown) ? Math.max(shown, PAGE_SIZE) : PAGE_SIZE,
    }
  } catch {
    return DEFAULT_VIEW
  }
}

const subscribe = () => () => {}

/**
 * The search, topic and list length, remembered on the browser history entry.
 * Going back from an article renders the same list straight away, so the browser
 * can return to the same scroll position. A new visit starts from the top.
 */
export function useWritingView() {
  const saved = React.useSyncExternalStore(subscribe, readSavedView, () => null)
  const restored = React.useMemo(() => parseView(saved), [saved])
  const [changed, setChanged] = React.useState<WritingView | null>(null)
  const view = changed ?? restored

  React.useEffect(() => {
    if (!changed) return
    const timer = window.setTimeout(() => {
      window.history.replaceState(
        { ...window.history.state, [HISTORY_KEY]: JSON.stringify(changed) },
        ""
      )
    }, SAVE_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [changed])

  return {
    ...view,
    setQuery: (query: string) =>
      setChanged({ ...view, query, shown: PAGE_SIZE }),
    setCategory: (category: CategoryFilter) =>
      setChanged({ ...view, category, shown: PAGE_SIZE }),
    showMore: () => setChanged({ ...view, shown: view.shown + PAGE_SIZE }),
    reset: () => setChanged(DEFAULT_VIEW),
  }
}
