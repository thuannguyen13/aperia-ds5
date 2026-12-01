import * as React from "react"

import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  /** `"sm"` is for a card in a narrow space. */
  size?: "default" | "sm"
}) {
  return (
    // Aperia: a table straight inside the card runs to its start and end edges. Its cells' own 16 puts the first and last
    // on the card's 16px line; a small card pulls them in to its 12px line.
    // Aperia: a list of Items (ItemGroup) straight inside the card gets the same: its plain items run edge to edge, square,
    // with their content on the card's line (12px in a small card; the padding is 1px less for the item's edge), and the
    // card adds no space above or below it.
    // Aperia: `min-h-fit` keeps the card as tall as its content in a flex column, as `overflow-hidden` would let it shrink to the space left, so a sheet scrolls rather than the card's table. Cards in a row still shrink in width.
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex min-h-fit flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground shadow-sm ring-[0.5px] ring-border has-data-[slot=card-footer]:pb-0 has-[>[data-slot=table-container]:first-child]:pt-0 has-[>[data-slot=table-container]:last-child]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 data-[size=sm]:[&_[data-slot=table-container]_tr>*:first-child]:pl-3 data-[size=sm]:[&_[data-slot=table-container]_tr>*:last-child]:pr-3 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        "has-[>[data-slot=item-group]:first-child]:pt-0 has-[>[data-slot=item-group]:last-child]:pb-0 [&>[data-slot=item-group]>[data-slot=item][data-variant=default]]:rounded-none [&>[data-slot=item-group]>[data-slot=item][data-variant=default]]:px-[15px] data-[size=sm]:[&>[data-slot=item-group]>[data-slot=item][data-variant=default]]:px-[11px]",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: a title is short, single content, so it stays on one line and ends in "…" (`truncate`) rather than running past the card; a description wraps in full (`wrap-anywhere`).
    <div
      data-slot="card-title"
      className={cn(
        "truncate text-base leading-snug font-semibold group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm wrap-anywhere text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
