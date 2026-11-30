import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Aperia: only the icon carries a kind's color (the color rule on Color): the title stays foreground and the description
// muted in every variant, and an app's warning sets its fill on the Alert and its color on the icon alone.
// Aperia: no gap between rows: the 2px between a title and a description is the description's own margin, so an alert
// with one line of text beside its icon, which spans two rows, is not 2px taller than its padding (apps set `gap-y-0`).
// The action takes a column of its own at the end, 8px from the edge, so the text wraps before it however wide it is,
// where a fixed 72px kept for shadcn's absolute action let a long title run under a wider button.
const alertVariants = cva(
  "group/alert relative grid w-full gap-x-2 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-data-[slot=alert-action]:pr-2 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto] *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        // Aperia: shadcn colors the whole alert red; here the icon alone is red, and the text stays neutral.
        destructive: "bg-card text-card-foreground *:[svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: wrap-anywhere, so a long value with no spaces (a URL, an email, an ID) wraps inside its container instead of running past it.
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium wrap-anywhere group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    // Aperia: wrap-anywhere, so a long value with no spaces (a URL, an email, an ID) wraps inside its container instead of running past it.
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance wrap-anywhere text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4 [[data-slot=alert-title]~&]:mt-0.5",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  // Aperia: the last column, beside the title and the description, at the top (alertVariants). `text-foreground`, so a
  // button that takes its text color from around it (outline, ghost) keeps its own colors in every variant.
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start text-foreground group-has-[>svg]/alert:col-start-3",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
