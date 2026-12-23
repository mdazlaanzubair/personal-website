"use client"

import * as React from "react"
import { LazyMotion, domAnimation } from "motion/react"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { InquiryOverlayProvider } from "@/components/inquiry/inquiry-context"
import { InquiryOverlay } from "@/components/inquiry/inquiry-overlay"
import { OfflineBanner } from "@/components/system/offline-banner"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <LazyMotion features={domAnimation} strict>
          <InquiryOverlayProvider>
            {children}
            <InquiryOverlay />
            <OfflineBanner />
            <Toaster position="bottom-right" mobileOffset={{ bottom: "7rem" }} />
          </InquiryOverlayProvider>
        </LazyMotion>
      </TooltipProvider>
    </ThemeProvider>
  )
}
