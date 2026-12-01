"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the popover is open, for one the app opens and closes itself. */
  open?: boolean
  /** Whether it starts open, for one that keeps its own state. */
  defaultOpen?: boolean
  /** Called when it opens or closes. */
  onOpenChange?: (open: boolean) => void
}) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

// Aperia: the ids of the popover's title and description while they show, so the panel is named and described by them,
// as a dialog is.
type Labels = {
  setTitle: (id: string | null) => void
  setDescription: (id: string | null) => void
}
const LabelsContext = React.createContext<Labels | null>(null)

/** For PopoverTitle and PopoverDescription: their id, the app's own or one of theirs, told to the panel while shown. */
function useLabel(kind: "title" | "description", own?: string) {
  const fallback = React.useId()
  const id = own ?? fallback
  const labels = React.useContext(LabelsContext)
  const set = kind === "title" ? labels?.setTitle : labels?.setDescription
  // Before the panel moves focus in (a passive effect), so a screen reader hears the name as focus arrives.
  React.useLayoutEffect(() => {
    set?.(id)
    return () => set?.(null)
  }, [set, id])
  return id
}

// Aperia: lined up with the trigger's start by default, not shadcn's center: every app popover sets `align`, most of them
// `start` (a field's picker, a list of choices, a small form under its button), and none `center`. A trigger at the
// right end of a row sets `align="end"`.
// Aperia: never wider than the screen has room for, 8px from its edges as a menu is, so a wide popover fits a phone; an
// app's `max-w-*` replaces the cap. A Command or a list of Items (ItemGroup) right inside reaches the popover's edges,
// as it brings its own padding.
// Aperia: never taller than the room on the screen either, 8px from its edge, and what does not fit scrolls inside it,
// as a menu does. Before, tall content ran past the screen's edge, out of reach.
// Aperia: a popover with a `PopoverTitle` is named by it, and described by its `PopoverDescription`, as a dialog is.
// Radix names the panel by nothing. An app's own `aria-label` or `aria-labelledby` wins.
function PopoverContent({
  className,
  align = "start",
  sideOffset = 4,
  collisionPadding = 8,
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** The side of the trigger the popover opens on. */
  side?: "top" | "right" | "bottom" | "left"
  /** How the popover lines up with the trigger along that side. */
  align?: "start" | "center" | "end"
  /** The space between the trigger and the popover, in pixels. */
  sideOffset?: number
}) {
  const [title, setTitle] = React.useState<string | null>(null)
  const [description, setDescription] = React.useState<string | null>(null)
  const labels = React.useMemo(() => ({ setTitle, setDescription }), [])
  const named = "aria-label" in props || "aria-labelledby" in props
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        aria-labelledby={(!named && title) || undefined}
        aria-describedby={description ?? undefined}
        // Aperia: a scroll that reaches the end of a tall popover stops there (`overscroll-contain`) instead of moving the
        // page behind, which the popover leaves unlocked and its trigger would carry it along with.
        className={cn(
          "z-50 flex max-h-(--radix-popover-content-available-height) w-72 max-w-(--radix-popover-content-available-width) origin-(--radix-popover-content-transform-origin) flex-col gap-3 overflow-y-auto overscroll-contain rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border outline-hidden duration-100 has-[>[data-slot=command]]:p-0 has-[>[data-slot=item-group]]:p-0 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        <LabelsContext value={labels}>{children}</LabelsContext>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  )
}

// Aperia: a title stays on one line and ends in "…", as a dialog's, a sheet's and a card's do. It names the popover.
function PopoverTitle({ className, id, ...props }: React.ComponentProps<"h2">) {
  return (
    <div
      data-slot="popover-title"
      id={useLabel("title", id)}
      className={cn("truncate font-medium", className)}
      {...props}
    />
  )
}

// Aperia: it describes the popover.
function PopoverDescription({
  className,
  id,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="popover-description"
      id={useLabel("description", id)}
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
