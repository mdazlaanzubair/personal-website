import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border text-label-lg whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-cobalt hover:bg-primary/90",
        gradient:
          "border-transparent bg-linear-to-br from-primary to-surface-tint text-primary-foreground shadow-cobalt hover:opacity-95",
        accent: "border-link text-link hover:bg-primary-fixed/50",
        outline:
          "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-link hover:text-link",
        secondary:
          "border-transparent bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
        ghost:
          "border-transparent text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "border-transparent text-link underline-offset-4 hover:underline",
      },
      size: {
        default: "gap-2 px-5 py-2.25",
        xs: "gap-1 px-2.5 py-1 text-label-md",
        sm: "gap-1.5 px-3.5 py-1.25 text-label-md",
        md: "gap-1.5 px-4 py-1.75",
        lg: "gap-2 px-7 py-2.75",
        icon: "size-9",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
