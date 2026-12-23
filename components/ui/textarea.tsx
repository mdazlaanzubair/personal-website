import * as React from "react"
import { fieldClass } from "@/components/ui/input"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClass, "block resize-y", className)}
      {...props}
    />
  )
}

export { Textarea }
