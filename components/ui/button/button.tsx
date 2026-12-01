import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { TAP_AREA } from "@/lib/touch"

// Aperia: on a touch screen (`pointer: coarse`) a button looks 36 and takes taps on 40 (owner, 2026-11-30, tested in
// Titan): an invisible area 2px past each edge (`TAP_AREA`, lib/touch.ts), so 4 between buttons keeps the areas apart; the icon
// sizes are 36 wide too. xs and icon-xs keep their 24 look and take taps on 40, 8px past each edge. The mouse keeps
// every size as it is. A button that is `absolute`, `fixed` or `sticky` (a dialog's ×) keeps its position.
// Aperia: a button in a row (a table cell or heading, an item's actions) keeps its mouse size on a touch screen, so the
// row does not grow, and takes taps on the same area, at least 40 wide and tall.
const IN_ROW = [
  "pointer-coarse:in-data-[slot=table-cell]:min-h-0 pointer-coarse:in-data-[slot=table-cell]:min-w-0",
  "pointer-coarse:in-data-[slot=table-head]:min-h-0 pointer-coarse:in-data-[slot=table-head]:min-w-0",
  "pointer-coarse:in-data-[slot=item-actions]:min-h-0 pointer-coarse:in-data-[slot=item-actions]:min-w-0",
]

const buttonVariants = cva(
  cn(
    "pointer-coarse:min-h-9 pointer-coarse:not-[.absolute,.fixed,.sticky]:relative group/button inline-flex shrink-0 items-center justify-center rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:inset-ring-1 aria-invalid:inset-ring-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    TAP_AREA,
    IN_ROW
  ),
  {
    variants: {
      variant: {
        // Aperia: the primary button darkens under the pointer as a button too, not only as a link (shadcn nova's
        // `[a]:hover`), so it answers the pointer like every other variant.
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 aria-expanded:bg-primary/90",
        outline:
          "bg-control shadow-sm ring-[0.5px] ring-input hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground aria-pressed:bg-muted",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-(--ghost-hover) hover:text-foreground aria-expanded:bg-(--ghost-hover) aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:inset-ring-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-link underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 pointer-coarse:min-h-0 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8 pointer-coarse:min-w-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg pointer-coarse:min-h-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg pointer-coarse:min-w-9",
        "icon-lg": "size-9 pointer-coarse:min-w-9",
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
    /** Renders the child, such as a link, in place of a `button`, and gives it the button's look. */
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
