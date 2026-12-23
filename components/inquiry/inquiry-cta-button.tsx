"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  useInquiryOverlay,
  type InquiryTopicValue,
} from "@/components/inquiry/inquiry-context"

interface InquiryCtaButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "onClick"> {
  topic?: InquiryTopicValue
}

export function InquiryCtaButton({
  topic = "role",
  children,
  ...props
}: InquiryCtaButtonProps) {
  const { openInquiry } = useInquiryOverlay()

  return (
    <Button type="button" onClick={() => openInquiry(topic)} {...props}>
      {children}
    </Button>
  )
}
