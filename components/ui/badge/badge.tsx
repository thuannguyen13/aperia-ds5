import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { cn } from "@/lib/utils"

// Aperia: a badge is one line at 20px. `max-w-full` bounds it by its container, and its text ends in "…" when it is too
// long (an ID, a name); see `Badge`.
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          // Aperia: a step darker on hover in Dark too, where shadcn's hover is the resting fill.
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20 dark:[a]:hover:bg-destructive/30",
        outline:
          "border-border bg-control text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        // Aperia: ghost and link hover only as a link (`asChild` around an `<a>`), as every other variant does: a plain
        // badge opens nothing, so it does not react to the pointer.
        ghost:
          "[a]:hover:bg-muted [a]:hover:text-muted-foreground dark:[a]:hover:bg-muted/50",
        link: "text-link underline-offset-4 [a]:hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// Aperia: the text ends in "…" through `endWithEllipsis`. A badge rendered `asChild` keeps its child as it is and clips.
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Renders the child, such as a link, in place of a `span`, and gives it the badge's look. */
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "span"
  const { children, ...rest } = props

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...rest}
    >
      {asChild ? children : endWithEllipsis(children)}
    </Comp>
  )
}

export { Badge, badgeVariants }
