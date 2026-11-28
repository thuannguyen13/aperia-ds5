"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"

import { cn } from "@/lib/utils"
// Aperia: the header and footer stay in view and what sits between them scrolls.
import {
  contentParts,
  focusFirstControl,
} from "@/components/ui/dialog/content-parts"

// Aperia: whether the drawer moves focus in as it opens, which DrawerContent reads.
const AutoFocusContext = React.createContext(true)

function Drawer({
  autoFocus = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root> & {
  // Aperia: the library's own props, written out so the props table can describe them.
  /** Whether the drawer is open, for one the app opens and closes itself. */
  open?: boolean
  /** Called when the drawer opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** The edge the drawer slides in from. */
  direction?: "top" | "right" | "bottom" | "left"
  /** Whether opening moves focus into the drawer, as a dialog and a sheet do. */
  autoFocus?: boolean
}) {
  // Aperia: vaul leaves focus on the trigger by default, so Tab and a screen reader stayed on the page behind the
  // drawer. Opening now moves focus inside, and closing gives it back to the trigger.
  return (
    <AutoFocusContext value={autoFocus}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        autoFocus={autoFocus}
        {...props}
      />
    </AutoFocusContext>
  )
}

function DrawerNestedRoot({
  autoFocus = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.NestedRoot>) {
  // Aperia: a drawer opened from a drawer moves focus into itself too.
  return (
    <AutoFocusContext value={autoFocus}>
      <DrawerPrimitive.NestedRoot
        data-slot="drawer-nested-root"
        autoFocus={autoFocus}
        {...props}
      />
    </AutoFocusContext>
  )
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  onOpenAutoFocus,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  // Aperia: Radix selected the text of the field it focused, and vaul does not drag while text is selected, so a drawer
  // that opened on a filled field could not be swiped closed. The drawer moves focus itself, as a sheet does
  // (focusFirstControl in content-parts.tsx): to the first control in view, with the caret at a field's end, or to its
  // scrolling middle when that comes first.
  const autoFocus = React.useContext(AutoFocusContext)
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        onOpenAutoFocus={(event) => {
          onOpenAutoFocus?.(event)
          if (
            autoFocus &&
            !event.defaultPrevented &&
            event.currentTarget instanceof HTMLElement &&
            focusFirstControl(event.currentTarget, "drawer-body")
          )
            event.preventDefault()
        }}
        className={cn(
          "group/drawer-content fixed z-50 flex h-auto flex-col bg-background text-sm text-foreground data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-xl data-[vaul-drawer-direction=bottom]:border-t data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:rounded-r-xl data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:rounded-l-xl data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-xl data-[vaul-drawer-direction=top]:border-b data-[vaul-drawer-direction=left]:sm:max-w-sm data-[vaul-drawer-direction=right]:sm:max-w-sm",
          className
        )}
        {...props}
      >
        <div className="mx-auto mt-4 hidden h-1 w-[100px] shrink-0 rounded-full bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {/* Aperia: what sits between the header and the footer goes in a body that scrolls, with no wrapper from the app. */}
        {contentParts(children, {
          header: [DrawerHeader, "drawer-header"],
          footer: [DrawerFooter, "drawer-footer"],
          body: "drawer-body",
          bodyClassName:
            "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-2",
          formClassName: "flex min-h-0 flex-1 flex-col",
        })}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-0.5 md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-base font-medium text-foreground", className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerNestedRoot,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
