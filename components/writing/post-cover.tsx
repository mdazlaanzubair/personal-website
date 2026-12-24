import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Small article cover for cards. The title sits next to it, so the image is
 * decorative and hidden from screen readers.
 */
export function PostCover({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  return (
    <Image
      src={src}
      alt=""
      width={1600}
      height={840}
      className={cn(
        "aspect-[40/21] h-auto shrink-0 rounded-xl border border-outline-variant/50 object-cover",
        className
      )}
    />
  )
}
