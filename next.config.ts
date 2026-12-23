import type { NextConfig } from "next"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants"

export default function config(phase: string): NextConfig {
  // `next dev` and Vercel can run the contact route. Every other build is a
  // static export, with functions/ serving the contact form on Cloudflare Pages.
  const hasServer =
    phase === PHASE_DEVELOPMENT_SERVER || process.env.VERCEL === "1"

  return {
    output: hasServer ? undefined : "export",
    pageExtensions: [
      "tsx",
      "ts",
      "jsx",
      "js",
      ...(hasServer ? ["server.ts"] : []),
    ],
    trailingSlash: false,
    allowedDevOrigins: ["192.168.100.112", "*.local"],
    images: {
      unoptimized: true,
    },
  }
}
