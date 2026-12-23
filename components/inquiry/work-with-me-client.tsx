"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { INQUIRY_TOPICS } from "@/content/general"
import { InquiryForm, parseInquiryTopic } from "./inquiry-form"

export function WorkWithMeClient() {
  const searchParams = useSearchParams()
  const initialTopic = parseInquiryTopic(searchParams.get("topic"))

  return <InquiryForm initialTopic={initialTopic} />
}

/** Only shown when the visitor arrived through a link that preselected a topic. */
export function PrefilledTopicPill() {
  const rawTopic = useSearchParams().get("topic")
  const topic = INQUIRY_TOPICS.find((item) => item.value === rawTopic)
  if (!topic) return null

  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3.5 py-1.5 font-mono text-label-md text-primary-deep">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-link" />
      Topic prefilled: {topic.label}
    </p>
  )
}
