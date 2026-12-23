"use client"

import * as React from "react"
import type { InquiryTopicOption } from "@/content/general"

export type InquiryTopicValue = InquiryTopicOption["value"]

interface InquiryOverlayContextValue {
  open: boolean
  topic: InquiryTopicValue
  openInquiry: (topic?: InquiryTopicValue) => void
  closeInquiry: () => void
  setOpen: (open: boolean) => void
  setTopic: (topic: InquiryTopicValue) => void
}

const InquiryOverlayContext = React.createContext<InquiryOverlayContextValue | null>(null)

export function InquiryOverlayProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [topic, setTopic] = React.useState<InquiryTopicValue>("role")

  const openInquiry = React.useCallback((nextTopic?: InquiryTopicValue) => {
    if (nextTopic) {
      setTopic(nextTopic)
    }
    setOpen(true)
  }, [])

  const closeInquiry = React.useCallback(() => {
    setOpen(false)
  }, [])

  const value = React.useMemo(
    () => ({
      open,
      topic,
      openInquiry,
      closeInquiry,
      setOpen,
      setTopic,
    }),
    [open, topic, openInquiry, closeInquiry]
  )

  return (
    <InquiryOverlayContext.Provider value={value}>
      {children}
    </InquiryOverlayContext.Provider>
  )
}

export function useInquiryOverlay() {
  const ctx = React.useContext(InquiryOverlayContext)
  if (!ctx) {
    throw new Error("useInquiryOverlay must be used inside InquiryOverlayProvider.")
  }
  return ctx
}
