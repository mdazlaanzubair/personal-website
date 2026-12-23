import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-lg bg-[#EDEDF9] dark:bg-[#282932]", className)}
      {...props}
    />
  )
}

export { Skeleton }
