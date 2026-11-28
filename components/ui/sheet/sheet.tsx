"use client"

import * as React from "react"
import { useContext } from "react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"
// Aperia: the header and footer stay in view and what sits between them scrolls.
import { contentParts } from "@/components/ui/dialog/content-parts"
import { OwnBodyContext } from "./own-body"

function Sheet({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the sheet is open, for one the app opens and closes itself. */
  open?: boolean
  /** Whether it starts open, for one that keeps its own state. */
  defaultOpen?: boolean
  /** Called when it opens or closes. */
  onOpenChange?: (open: boolean) => void
}) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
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

// Aperia: Radix focuses a sheet's first field with its text selected when it moves focus itself. That happened only for
// a sheet over another sheet, whose trap takes back the field's own autofocus first, so a name the field started with
// was replaced by the next key. The first field now takes focus with the caret at its end, as it does over the page.
const TABBABLE =
  'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function focusFirstField(event: Event) {
  const container = event.currentTarget
  if (!(container instanceof HTMLElement)) return
  const first = [...container.querySelectorAll<HTMLElement>(TABBABLE)].find(
    (element) =>
      element.getClientRects().length > 0 &&
      element.dataset.slot !== "sheet-body"
  )
  if (!first) return
  event.preventDefault()
  // Aperia: without scrolling, so a control past the edge of a table wider than the sheet does not scroll the table sideways and hide its first column.
  first.focus({ preventScroll: true })
  if (first instanceof HTMLInputElement || first instanceof HTMLTextAreaElement)
    try {
      first.setSelectionRange(first.value.length, first.value.length)
    } catch {
      // A field with no caret, such as an email or number input.
    }
}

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
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  /** The edge the sheet slides in from. */
  side?: "top" | "right" | "bottom" | "left"
  /** Whether the × at the top right shows. */
  showCloseButton?: boolean
}) {
  // Aperia: what sits between the header and the footer goes in a padded body that scrolls, so a long table or form
  // scrolls inside the sheet with the header and footer in view, and no part takes a wrapper from the app. A sheet
  // that lays out its own body, such as a form sheet, is left as it is (own-body.ts).
  const ownBody = useContext(OwnBodyContext) || formHoldsFooter(children)
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-0 bg-background bg-clip-padding text-sm text-foreground shadow-lg transition duration-200 ease-in-out data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:border-t data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:h-auto data-[side=right]:w-3/4 data-[side=right]:rounded-xl data-[side=right]:ring-[0.5px] data-[side=right]:ring-border data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:max-h-[85dvh] data-[side=top]:border-b max-sm:data-[side=right]:inset-0 max-sm:data-[side=right]:w-full max-sm:data-[side=right]:rounded-none data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-[side=bottom]:data-open:slide-in-from-bottom-10 data-[side=left]:data-open:slide-in-from-left-10 data-[side=right]:data-open:slide-in-from-right-10 data-[side=top]:data-open:slide-in-from-top-10 data-closed:animate-out data-closed:fade-out-0 data-[side=bottom]:data-closed:slide-out-to-bottom-10 data-[side=left]:data-closed:slide-out-to-left-10 data-[side=right]:data-closed:slide-out-to-right-10 data-[side=top]:data-closed:slide-out-to-top-10",
          className
        )}
        onOpenAutoFocus={(event) => {
          onOpenAutoFocus?.(event)
          if (!event.defaultPrevented) focusFirstField(event)
        }}
        {...props}
      >
        {ownBody
          ? children
          : contentParts(children, {
              header: [SheetHeader, "sheet-header"],
              footer: [SheetFooter, "sheet-footer"],
              body: "sheet-body",
              bodyClassName:
                "flex min-h-0 flex-1 scroll-py-4 flex-col gap-4 overflow-y-auto p-4",
              formClassName: "flex min-h-0 flex-1 flex-col",
            })}
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <Button
              variant="ghost"
              className="absolute top-3.5 right-3"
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
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "flex min-h-14 shrink-0 flex-col gap-0.5 px-4 py-[15.5px]",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex shrink-0 flex-col gap-2 p-4", className)}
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
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
