"use client"

import { useId, useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card/card"
import { cn } from "@/lib/utils"

/**
 * A card headed by its title, with an optional figure beside it and an action at the right, on one row, and an
 * optional description under it.
 *
 * Each part owns its space; the card adds no gap or vertical padding. The header is as tall as its content, with 12px
 * above and below: a title alone keeps the header short, and an action keeps the row at a button's 2rem, with no fixed
 * height (owner, 2026-11-30). A table follows it straight to the card's edges, and padded
 * content brings its own padding (`<CardContent className="pb-4">`). So hiding a part, such as a collapsed card's
 * content, takes exactly that part's space with it, and nothing has to add space back.
 *
 * `collapsible` makes the title a disclosure: the title is the button that shows and hides the content, never "Show" or
 * "Hide" text buttons, and its click area is the whole header row. The chevron sits at the header's right edge, after the
 * count and any action, so the title keeps every card's x. `defaultOpen` (true by default) sets where it starts.
 */
export function TitledCard({
  id,
  title,
  figure,
  description,
  action,
  collapsible = false,
  defaultOpen = true,
  className,
  children,
}: {
  /** An anchor, so a link elsewhere can open the page at this card. */
  id?: string
  title: React.ReactNode
  figure?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
  className?: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  const contentId = useId()
  return (
    <Card id={id} className={cn("gap-0 py-0", className)}>
      {/* A flex row rather than the design system's grid, so the description can take a line of its own. The title takes
          what is left beside the figure and the action and ends in "…" when it does not fit. */}
      <CardHeader
        className={cn(
          "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3",
          // The title button's `after` fills the header, so the whole row opens and closes the card.
          collapsible && "relative"
        )}
      >
        {/* The figure sits beside the title. */}
        {/* The row is as tall as its content. With an action it keeps the 32px of a button, so the title and the
            button share one line; with none, the header shrinks to the title. */}
        <div
          className={cn(
            "flex min-w-0 flex-1 content-center items-baseline gap-x-3",
            action !== undefined && "min-h-8"
          )}
        >
          <CardTitle role="heading" aria-level={2}>
            {collapsible ? (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={contentId}
                onClick={() => setOpen((was) => !was)}
                className="flex max-w-full cursor-pointer items-center rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="min-w-0 truncate">{title}</span>
              </button>
            ) : (
              title
            )}
          </CardTitle>
          {figure !== undefined && (
            <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
              {figure}
            </p>
          )}
        </div>
        {description !== undefined && (
          <CardDescription className="order-last basis-full">
            {description}
          </CardDescription>
        )}
        {/* Centered on the row: a 32px button fills it, and a shorter legend would otherwise sit above the title's line.
            ml-auto keeps it on the right when it drops under the title. */}
        {action !== undefined && (
          <CardAction
            className={cn(
              "ml-auto flex shrink-0 items-center gap-2 self-center",
              // Above the title button's click area, so the action stays its own button.
              collapsible && "relative z-10"
            )}
          >
            {action}
          </CardAction>
        )}
        {/* The last thing on the row, after the count and the action. The title button covers it, so it takes no click. */}
        {collapsible && (
          <ChevronDownIcon
            aria-hidden
            className={cn(
              "pointer-events-none size-4 shrink-0 self-center text-muted-foreground transition-transform",
              !open && "-rotate-90"
            )}
          />
        )}
      </CardHeader>
      {collapsible ? (
        // display: contents only while open, as it would override the hidden attribute.
        <div
          id={contentId}
          hidden={!open}
          className={open ? "contents" : undefined}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </Card>
  )
}
