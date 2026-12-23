import type { MetadataRoute } from "next"
import { IDENTITY } from "@/content/general"

export const dynamic = "force-static"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${IDENTITY.fullName} | ${IDENTITY.role}`,
    short_name: IDENTITY.shortName,
    description: IDENTITY.headline,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FAF8FF",
    theme_color: "#0037B0",
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
