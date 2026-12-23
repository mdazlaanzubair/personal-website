import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Register the custom type scale and shadows from app/globals.css. Without this,
// tailwind-merge reads `text-label-lg` as a text colour and drops it whenever a
// real colour class such as `text-on-surface` follows.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "headline-lg",
        "headline-lg-mobile",
        "headline-md",
        "headline-sm",
        "title-lg",
        "title-md",
        "body-lg",
        "body-md",
        "label-lg",
        "label-md",
        "label-sm",
      ],
      shadow: ["ambient", "cobalt", "overlay"],
      radius: ["card"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
