"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { InquiryForm, parseInquiryTopic } from "./inquiry-form"

export function WorkWithMeClient() {
  const searchParams = useSearchParams()
  const initialTopic = parseInquiryTopic(searchParams.get("topic"))

  return <InquiryForm initialTopic={initialTopic} />
}
