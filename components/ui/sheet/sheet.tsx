"use client"
/* eslint-disable aperia/no-children-api -- the panel body reads one level of children on purpose, so apps write shadcn's markup as it is (docs/guidelines/components.md#kept-on-purpose) */

import * as React from "react"
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useSyncExternalStore,
} from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"
// Aperia: the header and footer stay in view and what sits between them scrolls.
import {
  contentParts,
  focusFirstControl,
  useDescribedBy,
} from "@/components/ui/dialog/content-parts"
import { OwnBodyContext } from "./own-body"
import {
  useBeforeCloseRoot,
  useMarkClose,
  type BeforeCloseCheck,
} from "../before-close/before-close"
import { useVisibleArea } from "@/lib/visual-viewport"
// Aperia: closing gives focus back to what opened the sheet, with or without a trigger.
import { useOpenerFocus } from "@/components/ui/return-focus/return-focus"

// Aperia: stacked sheets. The open sheets, in the order they opened, wherever each one's portal renders: a sheet with
// another sheet open over it is pushed back (`data-stacked`), as Sales Portal did in its globals.css with a sibling
// selector that cannot reach across portals. Each sheet below the top one is pushed once; the offsets do not add up.
let openSheets: string[] = []
const stackListeners = new Set<() => void>()
const stackStore = {
  subscribe(listener: () => void) {
    stackListeners.add(listener)
    return () => stackListeners.delete(listener)
  },
  get: () => openSheets,
  set(next: string[]) {
    openSheets = next
    stackListeners.forEach((listener) => listener())
  },
}
const NO_SHEETS: string[] = []

/** Whether a sheet is open, from its `Sheet`, for its content to join the stack of open sheets. */
const SheetOpenContext = createContext(false)

/** Whether another sheet is open over this one. While `open`, the sheet joins the stack; closing leaves it at once. */
function useStacked(open: boolean) {
  const id = useId()
  const sheets = useSyncExternalStore(
    stackStore.subscribe,
    stackStore.get,
    () => NO_SHEETS
  )
  useEffect(() => {
    if (!open) return
    stackStore.set([...stackStore.get().filter((each) => each !== id), id])
    return () => stackStore.set(stackStore.get().filter((each) => each !== id))
  }, [open, id])
  const at = sheets.indexOf(id)
  return at >= 0 && at < sheets.length - 1
}

function Sheet({
  open: openProp,
  defaultOpen,
  onOpenChange,
  onBeforeClose,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the sheet is open, for one the app opens and closes itself. */
  open?: boolean
  /** Whether it starts open, for one that keeps its own state. */
  defaultOpen?: boolean
  /** Called when it opens or closes. */
  onOpenChange?: (open: boolean) => void
  /**
   * Checks before a close users ask for, by Cancel, the ×, Escape or a click outside, with how they asked. Return
   * false to keep the sheet open. Parts inside add their own checks with `useBeforeClose`.
   */
  onBeforeClose?: BeforeCloseCheck
}) {
  // Aperia: the sheet knows whether it is open, controlled or not, so its content can join the stack of open sheets.
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen ?? false)
  const open = openProp ?? ownOpen
  const setOpen = (next: boolean) => {
    setOwnOpen(next)
    onOpenChange?.(next)
  }
  // Aperia: a close users ask for runs the sheet's checks first, such as a SheetForm's for unsaved changes
  // (before-close.tsx). With none, it closes at once.
  const { surface, request, Provider } = useBeforeCloseRoot(
    onBeforeClose,
    open,
    () => setOpen(false)
  )
  return (
    <Provider value={surface}>
      <SheetOpenContext.Provider value={open}>
        <SheetPrimitive.Root
          data-slot="sheet"
          open={open}
          onOpenChange={(next) => (next ? setOpen(true) : request())}
          {...props}
        />
      </SheetOpenContext.Provider>
    </Provider>
  )
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  onClick,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  // Aperia: a close from here is a Cancel to the sheet's checks (before-close.tsx).
  const mark = useMarkClose()
  return (
    <SheetPrimitive.Close
      data-slot="sheet-close"
      onClick={(event) => {
        mark("cancel")
        onClick?.(event)
      }}
      {...props}
    />
  )
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

// Aperia: from `sm` up, a sheet floats with a 16px margin to every edge of the screen it faces, with rounded corners and
// the edge ring, on any side. A left or right sheet is 576px wide by default, the width Sales Portal and Titan set by
// hand, and stops at the screen less that margin on both sides, however an app widens it with `sm:max-w-*` (or
// `data-[side=right]:sm:max-w-*`; a plain `max-w-*` loses to the `sm:` default): the width stretches between the
// margins, the `max-w-*` caps it, and an auto margin pushes it to its side. A top or bottom sheet keeps its own height up to its cap. Below `sm`, every sheet fills the screen.
// Aperia: "the screen" is the part users see (visual-viewport.ts): a software keyboard that opens over the page (iPad
// and iPhone Safari) moves a sheet's bottom edge up to the keyboard's top, so a bottom sheet rises above it and a side
// sheet's height follows the visible area.
const FLOATING =
  "inset-x-0 top-[var(--visible-top,0px)] bottom-[calc(100%_-_var(--visible-top,0px)_-_var(--visible-height,100%))] ring-[0.5px] ring-border sm:inset-x-4 sm:top-[calc(var(--visible-top,0px)_+_1rem)] sm:bottom-[calc(100%_-_var(--visible-top,0px)_-_var(--visible-height,100%)_+_1rem)] sm:rounded-xl sm:max-w-xl data-[side=left]:sm:mr-auto data-[side=right]:sm:ml-auto data-[side=top]:sm:bottom-auto data-[side=top]:sm:max-h-[calc(var(--visible-height,100dvh)_*_0.85)] data-[side=top]:sm:max-w-none data-[side=bottom]:sm:top-auto data-[side=bottom]:sm:max-h-[calc(var(--visible-height,100dvh)_*_0.85)] data-[side=bottom]:sm:max-w-none"

// Aperia: shadcn's sheet, flush against the edge it slides from, for a sheet that keeps its own width there at every
// size, such as the phone sidebar ("flush" in own-body.ts).
const FLUSH =
  "data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-[calc(100%_-_var(--visible-top,0px)_-_var(--visible-height,100%))] data-[side=bottom]:h-auto data-[side=bottom]:max-h-[calc(var(--visible-height,100dvh)_*_0.85)] data-[side=bottom]:border-t data-[side=left]:top-[var(--visible-top,0px)] data-[side=left]:bottom-[calc(100%_-_var(--visible-top,0px)_-_var(--visible-height,100%))] data-[side=left]:left-0 data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:top-[var(--visible-top,0px)] data-[side=right]:bottom-[calc(100%_-_var(--visible-top,0px)_-_var(--visible-height,100%))] data-[side=right]:right-0 data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=top]:inset-x-0 data-[side=top]:top-[var(--visible-top,0px)] data-[side=top]:h-auto data-[side=top]:max-h-[calc(var(--visible-height,100dvh)_*_0.85)] data-[side=top]:border-b data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm"

// Aperia: a form that sits under the header and holds the footer lays out its own body, as one did before the sheet
// added a body, so it is left as it is.
function formHoldsFooter(children: React.ReactNode) {
  const nodes = React.Children.toArray(children)
  const hasHeader = nodes.some(
    (node) => React.isValidElement(node) && node.type === SheetHeader
  )
  return (
    hasHeader &&
    nodes.some(
      (node) =>
        React.isValidElement<{ children?: React.ReactNode }>(node) &&
        node.type === "form" &&
        React.Children.toArray(node.props.children).some(
          (child) => React.isValidElement(child) && child.type === SheetFooter
        )
    )
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onInteractOutside,
  ref,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  /** The edge the sheet slides in from. */
  side?: "top" | "right" | "bottom" | "left"
  /** Whether the × at the top right shows. */
  showCloseButton?: boolean
  /** To widen a left or right sheet, set `sm:max-w-*` here, such as `sm:max-w-2xl`. A plain `max-w-*` loses to the default. */
  className?: string
}) {
  // Aperia: what sits between the header and the footer goes in a padded body that scrolls, so a long table or form
  // scrolls inside the sheet with the header and footer in view, and no part takes a wrapper from the app. A sheet
  // that lays out its own body, such as a form sheet, is left as it is (own-body.ts).
  const own = useContext(OwnBodyContext)
  const ownBody = Boolean(own) || formHoldsFooter(children)
  const flush = own === "flush"
  // Aperia: a sheet with another open over it is pushed back. The phone sidebar (flush) is navigation, open only on a
  // phone where no sheet is pushed, so it neither joins the stack nor moves.
  const stacked = useStacked(useContext(SheetOpenContext) && !flush)
  // Aperia: with no SheetDescription, nothing describes the sheet, and Radix does not warn (content-parts.tsx).
  const described = useDescribedBy(
    children,
    [SheetDescription, "sheet-description"],
    props,
    ref
  )
  // Aperia: Radix focuses a sheet's first field with its text selected when it moves focus itself. That happened only
  // for a sheet over another sheet, whose trap takes back the field's own autofocus first, so a name the field started
  // with was replaced by the next key. The sheet moves focus itself (focusFirstControl in content-parts.tsx): to the
  // first control in view, with the caret at a field's end, or to its scrolling middle when that comes first.
  // Aperia: closing gives focus back to the element that had focus when the sheet opened, such as the button or the
  // menu's button that opened it from the app's state, where Radix returns it only to a trigger (return-focus.ts).
  const opener = useOpenerFocus()
  // Aperia: tells the sheet's checks how users asked to close it (before-close.tsx).
  const mark = useMarkClose()
  // Aperia: the sheet stays in the part of the screen users see, above a software keyboard (visual-viewport.ts).
  useVisibleArea()
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        data-stacked={stacked ? "" : undefined}
        className={cn(
          "fixed z-50 flex flex-col gap-0 bg-background bg-clip-padding text-sm text-foreground shadow-lg transition duration-200 ease-in-out",
          flush ? FLUSH : FLOATING,
          // Aperia: pushed back from the tablet width up, 16px away from its side and to 98%, on the panel's own
          // transition; a phone's sheet is covered whole, a top or bottom one stays, and reduced motion keeps it still.
          "motion-safe:sm:data-stacked:data-[side=left]:translate-x-4 motion-safe:sm:data-stacked:data-[side=left]:scale-98 motion-safe:sm:data-stacked:data-[side=right]:-translate-x-4 motion-safe:sm:data-stacked:data-[side=right]:scale-98",
          "data-open:animate-in data-open:fade-in-0 data-[side=bottom]:data-open:slide-in-from-bottom-10 data-[side=left]:data-open:slide-in-from-left-10 data-[side=right]:data-open:slide-in-from-right-10 data-[side=top]:data-open:slide-in-from-top-10 data-closed:animate-out data-closed:fade-out-0 data-[side=bottom]:data-closed:slide-out-to-bottom-10 data-[side=left]:data-closed:slide-out-to-left-10 data-[side=right]:data-closed:slide-out-to-right-10 data-[side=top]:data-closed:slide-out-to-top-10",
          className
        )}
        onOpenAutoFocus={(event) => {
          opener.opened()
          onOpenAutoFocus?.(event)
          if (
            !event.defaultPrevented &&
            event.currentTarget instanceof HTMLElement &&
            focusFirstControl(event.currentTarget, "sheet-body")
          )
            event.preventDefault()
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event)
          opener.closed(event)
        }}
        onEscapeKeyDown={(event) => {
          mark("escape")
          onEscapeKeyDown?.(event)
        }}
        onInteractOutside={(event) => {
          mark("outside")
          onInteractOutside?.(event)
        }}
        {...props}
        {...described}
      >
        {ownBody
          ? children
          : contentParts(children, {
              header: [SheetHeader, "sheet-header"],
              footer: [SheetFooter, "sheet-footer"],
              body: "sheet-body",
              // Aperia: a SheetForm the app puts in its own form component lands in the body, which then neither
              // pads nor scrolls, so the form's fields scroll and its footer stays at the bottom.
              // Found by its data-slot, not its element type, so any component may hold it.
              bodyClassName:
                "flex min-h-0 flex-1 scroll-py-4 flex-col gap-4 overflow-y-auto p-4 has-[>[data-slot=sheet-form]]:gap-0 has-[>[data-slot=sheet-form]]:overflow-hidden has-[>[data-slot=sheet-form]]:p-0",
              formClassName: "flex min-h-0 flex-1 flex-col",
            })}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            asChild
            onClick={() => mark("close-button")}
          >
            <Button
              variant="ghost"
              // Aperia: 36 tall on a touch screen, so it starts 4 higher and stays centered on the title's line.
              className="absolute top-3.5 right-3 pointer-coarse:top-2.5"
              size="icon-sm"
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  // Aperia: a divider under the header, which Sales Portal and Titan set by hand on every sheet.
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "flex min-h-14 shrink-0 flex-col gap-0.5 border-b px-4 py-[15.5px]",
        // Aperia: with a SheetAction, a grid like CardHeader's: the title and description in the first column, the
        // action on the title's line in the second, before the ×.
        "has-data-[slot=sheet-action]:grid has-data-[slot=sheet-action]:grid-cols-[minmax(0,1fr)_auto] has-data-[slot=sheet-action]:gap-x-2 has-data-[slot=sheet-action]:[&>[data-slot=sheet-title]]:pr-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * Aperia: an action that changes how the sheet is shown, such as Open in Split View, on the title's line just before
 * the ×. It holds one small ghost button with an icon and a label, as tall as the ×. The sheet's own actions, such as
 * Save and Delete, stay in its footer. Placed in `SheetHeader`.
 */
function SheetAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-action"
      className={cn(
        "col-start-2 row-start-1 mr-9 flex h-6 items-center gap-1 self-start",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  // Aperia: the buttons sit in a row at the footer's end, under a divider like the header's, which Sales Portal and
  // Titan set by hand on every sheet. On a phone they stack, with the action on top, as a Dialog's footer does.
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex shrink-0 flex-col-reverse gap-2 border-t p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "truncate pr-10 text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    // Aperia: `wrap-anywhere` so a description with no spaces wraps inside the sheet.
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm wrap-anywhere text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetAction,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
