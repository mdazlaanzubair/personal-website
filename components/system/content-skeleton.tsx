import { cardClass } from "@/components/system/primitives"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export function ContentSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className={cn(cardClass, "space-y-2.5 p-6")}>
          <div className="flex items-center justify-between pb-1.5">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  )
}
