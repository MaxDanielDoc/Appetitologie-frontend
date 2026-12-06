import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/**
 * shadcn Button, restyled for the brand (Hallmark restyle): pill shape,
 * 44 to 52px tall (39b), colour-only hover and a 1px press (11, 26b). No
 * outline removal: the global beet focus ring shows instantly (15, 26a).
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent font-semibold whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-out select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-55 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-tide-600 text-paper hover:bg-tide-800",
        outline:
          "border-tide-600 bg-transparent text-tide-800 hover:bg-tide-100 aria-expanded:bg-tide-100",
        secondary: "bg-tide-50 text-tide-800 hover:bg-tide-100",
        ghost: "text-ink hover:bg-tide-100 hover:text-tide-800 aria-expanded:bg-tide-100",
        inverse: "bg-paper text-tide-900 hover:bg-tide-100",
        link: "rounded-sm px-0 text-tide-800 underline underline-offset-4 hover:text-tide-600",
      },
      size: {
        default: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-11 rounded-md",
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
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
