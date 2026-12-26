"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"
// Aperia: the header and footer stay in view and what sits between them scrolls.
import {
  contentParts,
  useDescribedBy,
} from "@/components/ui/dialog/content-parts"
// Aperia: closing a dialog with fields waits for its action and asks before it drops what was typed.
import { useCloseGuard } from "@/components/ui/dialog/close-guard"
import {
  useBeforeCloseRoot,
  useMarkClose,
  type BeforeCloseCheck,
} from "@/components/ui/before-close/before-close"
// Aperia: closing gives focus back to what opened the dialog, with or without a trigger.
import { useOpenerFocus } from "@/components/ui/return-focus/return-focus"
// Aperia: the dialog stays in the part of the screen users see, above a software keyboard.
import { CENTERED_IN_VIEW, useVisibleArea } from "@/lib/visual-viewport"

// Aperia: the dialog's `pending`, for its × and footer: undefined for a dialog that does not set it.
const PendingContext = React.createContext<boolean | undefined>(undefined)

function Dialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  dirty,
  pending,
  onBeforeClose,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the dialog is open, for a dialog the app opens and closes itself. */
  open?: boolean
  /** Whether the dialog starts open, for a dialog that keeps its own state. */
  defaultOpen?: boolean
  /**
   * Called when the dialog opens or closes. Not called for a close that `dirty` asks about first, until users
   * discard, nor for one while `pending`.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Whether something was typed. Escape, a click outside, the × and Cancel (`DialogClose`) then show Unsaved Changes
   * before the dialog closes. An action that went through closes it by setting `open` to false, which asks nothing.
   */
  dirty?: boolean
  /** Whether the dialog's action runs. The dialog ignores every close, hides its ×, and disables its footer's buttons. */
  pending?: boolean
  /**
   * Checks before a close users ask for, by Cancel, the ×, Escape or a click outside, with how they asked. Return
   * false to keep the dialog open. Parts inside add their own checks with `useBeforeClose`.
   */
  onBeforeClose?: BeforeCloseCheck
}) {
  // Aperia: the dialog keeps its own open state too, so a close it asks about first can still close an uncontrolled
  // dialog. Radix's own state did the same; a dialog without `dirty` or `pending` behaves as it did.
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const setOpen = (next: boolean) => {
    setOpenState(next)
    onOpenChange?.(next)
  }
  // Aperia: a close users ask for waits while `pending` and asks first while `dirty` (close-guard.tsx), as a
  // SheetForm does.
  const { request, confirm } = useCloseGuard(
    () => ({ dirty: Boolean(dirty), pending: Boolean(pending) }),
    open,
    () => setOpen(false)
  )
  // Aperia: the dialog's checks run before `dirty` is asked about, and not while `pending` (before-close.tsx). They also
  // keep a form in a dialog opened from a sheet checking with the dialog, not the sheet.
  const checks = useBeforeCloseRoot(onBeforeClose, open, request, pending)
  return (
    <checks.Provider value={checks.surface}>
      <PendingContext value={pending}>
        <DialogPrimitive.Root
          data-slot="dialog"
          open={open}
          onOpenChange={(next) => (next ? setOpen(true) : checks.request())}
          {...props}
        />
        {dirty !== undefined && confirm}
      </PendingContext>
    </checks.Provider>
  )
}

function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({
  onClick,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  // Aperia: a close from here is a Cancel to the dialog's checks (before-close.tsx).
  const mark = useMarkClose()
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      onClick={(event) => {
        mark("cancel")
        onClick?.(event)
      }}
      {...props}
    />
  )
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-overlay duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

// Aperia: a few widths, each for one kind of content, from `sm` up. Below `sm` every size keeps its 16px margin on
// each side, and a wider size keeps the same margin on a screen narrower than it. An app's own `sm:max-w-*` replaces
// the size's width (cn), for a dialog that is a real exception.
const SIZES = {
  // 384px (container sm): a short step with a few fields, or a short message or summary.
  default: "sm:max-w-sm",
  // 672px (container 2xl): a longer read or a two-column layout, such as rows of several fields or cards side by side.
  lg: "sm:max-w-[min(var(--container-2xl),calc(100%-2rem))]",
  // 1152px (container 6xl): a table to review, such as an import's rows.
  xl: "sm:max-w-[min(var(--container-6xl),calc(100%-2rem))]",
}

function DialogContent({
  className,
  children,
  size = "default",
  showCloseButton = true,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onInteractOutside,
  ref,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  /**
   * The dialog's width from `sm` up, by what it holds. "default" (384px) for a short step with a few fields, "lg"
   * (672px) for a longer read or a two-column layout, "xl" (1152px) for a table to review.
   */
  size?: "default" | "lg" | "xl"
  /** Whether the × at the top right shows. */
  showCloseButton?: boolean
}) {
  // Aperia: while the dialog's action runs, its × hides at once and keeps its place, so the title does not move.
  const pending = React.useContext(PendingContext)
  // Aperia: with no DialogDescription, nothing describes the dialog, and Radix does not warn (content-parts.tsx).
  const described = useDescribedBy(
    children,
    [DialogDescription, "dialog-description"],
    props,
    ref
  )
  // Aperia: a dialog is never taller than the screen, with 24px above and below, and takes no class from the app for
  // it. The header and footer stay in view, and what sits between them scrolls (content-parts.tsx). Its parts stack
  // from the top: in a dialog made taller, the space goes below the content and the footer stays at the bottom.
  // Aperia: with the × showing, a long title ends before it instead of running under it.
  // Aperia: closing gives focus back to the element that had focus when the dialog opened, such as the button or the
  // menu's button that opened it from the app's state, where Radix returns it only to a trigger (return-focus.ts).
  const opener = useOpenerFocus()
  // Aperia: tells the dialog's checks how users asked to close it (before-close.tsx).
  const mark = useMarkClose()
  // Aperia: centered in the part of the screen users see, and never taller than it, so a software keyboard that opens
  // over the page (iPad and iPhone Safari) does not cover the dialog (visual-viewport.ts).
  useVisibleArea()
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-size={size}
        className={cn(
          "fixed left-1/2 z-50 flex w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl bg-background p-4 text-sm text-foreground shadow-lg ring-[0.5px] ring-border duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97 [&:has(>[data-slot=dialog-close])_[data-slot=dialog-title]]:pr-6",
          CENTERED_IN_VIEW,
          SIZES[size],
          className
        )}
        onOpenAutoFocus={(event) => {
          opener.opened()
          onOpenAutoFocus?.(event)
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
        {contentParts(children, {
          header: [DialogHeader, "dialog-header"],
          footer: [DialogFooter, "dialog-footer"],
          body: "dialog-body",
        })}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            asChild
            onClick={() => mark("close-button")}
          >
            <Button
              variant="ghost"
              className={cn(
                "absolute top-2 right-2",
                pending && "invisible transition-none"
              )}
              size="icon-sm"
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a Close button after the footer's own buttons. */
  showCloseButton?: boolean
}) {
  const footer = cn(
    "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
    className
  )
  const buttons = (
    <>
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </>
  )
  // Aperia: in a dialog that sets `pending`, the footer is a fieldset, so its buttons are disabled while the action runs.
  // It stays one through every state, so its buttons are not mounted again. Other dialogs keep their div.
  const pending = React.useContext(PendingContext)
  if (pending === undefined)
    return (
      <div data-slot="dialog-footer" className={footer} {...props}>
        {buttons}
      </div>
    )
  return (
    <fieldset
      data-slot="dialog-footer"
      disabled={pending}
      // A fieldset is as wide as its content at least; the footer is as wide as the dialog, as the div is.
      className={cn("min-w-0", footer)}
      {...(props as React.ComponentProps<"fieldset">)}
    >
      {buttons}
    </fieldset>
  )
}

// Aperia: a title stays on one line and ends with "…", with 4px of padding (taken back by its margin) so the clip leaves
// the tails of g and y whole. A description is never cut: it wraps a long value with no spaces, such as an email or an
// ID, inside the dialog.
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "-my-1 truncate py-1 text-base leading-none font-medium",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm wrap-anywhere text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
