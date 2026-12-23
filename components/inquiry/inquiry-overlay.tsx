"use client"

import * as React from "react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { useCopyEmail } from "@/components/shell/right-rail-cards"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { IDENTITY } from "@/content/general"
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

const REPLY_NOTE = `Reply within 24 to 48 hours · ${IDENTITY.timezone}`

function OverlayFooter({ href, onNavigate }: { href: string; onNavigate: () => void }) {
  const { copied, copy } = useCopyEmail()
  const linkClass =
    "inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-label-md text-on-surface-variant transition-colors outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-outline-variant/60 pt-4">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${IDENTITY.email}`}
        className={linkClass}
      >
        {IDENTITY.email}
        <Icon name={copied ? "check" : "content_copy"} size={16} />
      </button>
      <Link href={href} onClick={onNavigate} className={linkClass}>
        Open full page
        <Icon name="arrow_forward" size={16} />
      </Link>
    </div>
  )
}

export function InquiryOverlay() {
  const { open, setOpen, topic, closeInquiry } = useInquiryOverlay()
  const isDesktop = useIsDesktop()
  const footer = (
    <OverlayFooter
      href={`/work-with-me?topic=${topic}`}
      onNavigate={closeInquiry}
    />
  )

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[calc(100dvh-3rem)] gap-6 overflow-y-auto sm:max-w-[520px]">
          <DialogHeader className="gap-1 pr-12">
            <DialogTitle>Work with me</DialogTitle>
            <DialogDescription>{REPLY_NOTE}</DialogDescription>
          </DialogHeader>
          <InquiryForm initialTopic={topic} compact />
          {footer}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerContent className="max-h-[92dvh]">
        <DrawerHeader className="flex-row items-start justify-between gap-4 px-5 pt-4 text-left!">
          <div>
            <DrawerTitle>Work with me</DrawerTitle>
            <DrawerDescription>{REPLY_NOTE}</DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button
                variant="secondary"
                size="icon"
                aria-label="Close inquiry form"
              />
            }
          >
            <Icon name="close" size={20} />
          </DrawerClose>
        </DrawerHeader>
        <div className="space-y-5 overflow-y-auto px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <InquiryForm initialTopic={topic} compact />
          {footer}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
