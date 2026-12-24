import type { Metadata } from "next"
import { Geist, Geist_Mono, Outfit } from "next/font/google"
import { GoogleAnalytics } from "@next/third-parties/google"
import { IDENTITY, SITE_URL } from "@/content/general"
import { AppProviders } from "@/components/providers/app-providers"
import { DEFAULT_SOCIAL_IMAGE } from "@/lib/seo/metadata"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-outfit",
  display: "swap",
})

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${IDENTITY.fullName} | ${IDENTITY.role}`,
    template: `%s | ${IDENTITY.fullName}`,
  },
  description: IDENTITY.headline,
  authors: [{ name: IDENTITY.fullName, url: SITE_URL }],
  creator: IDENTITY.fullName,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: IDENTITY.fullName,
    title: `${IDENTITY.fullName} | ${IDENTITY.role}`,
    description: IDENTITY.headline,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${IDENTITY.fullName} | ${IDENTITY.role}`,
    description: IDENTITY.headline,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${outfit.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>
        <AppProviders>{children}</AppProviders>
        {process.env.NODE_ENV === "production" && gaId && gaId !== "G-XXXXXXXXXX" ? (
          <GoogleAnalytics gaId={gaId} />
        ) : null}
      </body>
    </html>
  )
}
