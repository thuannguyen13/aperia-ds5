"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

import { Separator } from "@/components/ui/separator"

// Aperia: whether an Item sits right in a group that is a list, so it is one of the list's items. An Item resets it for
// what it holds, so an Item nested in one (in a menu it opens, say) is not taken for an item of the outer list.
const ItemGroupContext = React.createContext(false)

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ItemGroupContext value={(props.role ?? "list") === "list"}>
      <div
        role="list"
        data-slot="item-group"
        className={cn(
          // Plain items sit flush, their own padding spacing them as a list; boxed items (outline, muted) keep a gap between.
          "group/item-group flex w-full flex-col has-data-[variant=muted]:gap-2.5 has-data-[variant=outline]:gap-2.5",
          className
        )}
        {...props}
      />
    </ItemGroupContext>
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border",
        muted: "border-transparent bg-muted/50",
      },
      size: {
        default: "gap-2.5 px-3 py-2.5",
        sm: "gap-2.5 px-3 py-2.5",
        xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  // Aperia: written out so the props table can describe them.
  /** Whether the item has no border or fill (`default`), a border (`outline`), or a fill (`muted`). */
  variant?: "default" | "outline" | "muted"
  /** The item's size. */
  size?: "default" | "sm" | "xs"
  /** Renders the item as its child, such as a link, so the whole item is that element. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"
  // Aperia: in an ItemGroup, which is a list, an item is one of its items, so apps need not set the role by hand. An
  // item that is its child (`asChild`, such as a link) keeps that element's own role, and an app's `role` wins.
  const inList = React.useContext(ItemGroupContext)
  return (
    <ItemGroupContext value={false}>
      <Comp
        role={inList && !asChild ? "listitem" : undefined}
        data-slot="item"
        data-variant={variant}
        data-size={size}
        className={cn(itemVariants({ variant, size, className }))}
        {...props}
      />
    </ItemGroupContext>
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image:
          "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  // Aperia: written out so the props table can describe it.
  /** What the media holds: an icon, or a picture. */
  variant?: "default" | "icon" | "image"
}) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Aperia: min-w-0, so a long value inside wraps in the item instead of pushing the item's other parts onto a new line.
    <div
      data-slot="item-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    // Aperia: one line that ends in "…" when it is too long (a name, a title, an ID), as an item is a summary in a list. It stays shadcn's flex so an icon or a Badge inside keeps its gap; `endWithEllipsis` puts the text in a span that shows the "…".
    <div
      data-slot="item-title"
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
        className
      )}
      {...props}
    >
      {endWithEllipsis(children)}
    </div>
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    // Aperia: one line that ends in "…" in place of shadcn's two (`line-clamp-2`), which cut an email mid-word. Pass `line-clamp-3` (or the Show More recipe, the long-text rule on Screen Sizes) for a message.
    <p
      data-slot="item-description"
      className={cn(
        "truncate text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-link",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
