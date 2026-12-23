"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

const BROWSER_BAR_COLOR = { light: "#FAF8FF", dark: "#11131B" }

const emptySubscribe = () => () => {}

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      // Not the default "theme" key: the previous, dark-first site saved choices there.
      storageKey="site-theme"
      disableTransitionOnChange
      {...props}
    >
      <BrowserBarColor />
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}

/** Colours the mobile browser bar to match the site's theme, not the device's. */
function BrowserBarColor() {
  const { resolvedTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light"

  return <meta name="theme-color" content={BROWSER_BAR_COLOR[theme]} />
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== "d") return
      if (isTypingTarget(event.target)) return
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [resolvedTheme, setTheme])

  return null
}

export { ThemeProvider }
