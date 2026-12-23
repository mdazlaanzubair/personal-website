import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

/** Shared by Input, Textarea and SelectTrigger. */
export const fieldClass =
  "w-full min-w-0 rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.75 text-[16px] leading-[22px] text-on-surface transition-colors outline-none placeholder:text-outline focus-visible:border-link focus-visible:ring-2 focus-visible:ring-primary-fixed disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-on-surface sm:text-[14px]"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(fieldClass, className)}
      {...props}
    />
  )
}

export { Input }
