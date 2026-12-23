"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { useInquiryOverlay } from "./inquiry-context"
import { InquiryForm } from "./inquiry-form"

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = React.useState(true)

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return isDesktop
}

export function InquiryOverlay() {
  const { open, setOpen, topic, closeInquiry } = useInquiryOverlay()
  const isDesktop = useIsDesktop()

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Work with me</DialogTitle>
            <DialogDescription>
              Pick a topic and send a brief note. Open to remote global roles, EU
              relocation, funded PhD/RA labs, and selective advisory or writing.
            </DialogDescription>
          </DialogHeader>
          <InquiryForm initialTopic={topic} compact />
          <div className="flex justify-end border-t border-border pt-3">
            <Link
              href={`/work-with-me?topic=${topic}`}
              onClick={closeInquiry}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
            >
              Open full page
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerContent className="max-h-[90dvh]">
        <DrawerHeader className="text-left">
          <DrawerTitle>Work with me</DrawerTitle>
          <DrawerDescription>
            Choose a topic below or email mdazlaanzubair@gmail.com directly.
          </DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto px-4 pb-6 pt-3">
          <InquiryForm initialTopic={topic} compact />
          <div className="mt-4 flex justify-end border-t border-border pt-3">
            <Link
              href={`/work-with-me?topic=${topic}`}
              onClick={closeInquiry}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
            >
              Open full page
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
