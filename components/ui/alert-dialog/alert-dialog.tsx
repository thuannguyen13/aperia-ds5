"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
// Aperia: an action's working state, and focus back to what opened the dialog.
import { Spinner } from "@/components/ui/spinner"
import {
  openedFrom,
  returnFocus,
} from "@/components/ui/return-focus/return-focus"
// Aperia: the header and footer stay in view and what sits between them scrolls.
import { contentParts, PanelBody } from "@/components/ui/dialog/content-parts"
import { CENTERED_IN_VIEW, useVisibleArea } from "@/lib/visual-viewport"

// Aperia: while an action's Promise runs, and the line shown when it rejects, shared by the dialog's parts.
type Working = {
  pending: boolean
  error: string | null
  run: (work: Promise<unknown>, error: string) => void
}
const WorkingContext = React.createContext<Working | null>(null)

const isPromise = (value: unknown): value is Promise<unknown> =>
  typeof (value as Promise<unknown> | undefined)?.then === "function"

// Aperia: the app's bundler replaces `process.env.NODE_ENV`; one that does not leaves `process` undefined.
declare const process: { env: { NODE_ENV?: string } }
const development = () => {
  try {
    return process.env.NODE_ENV !== "production"
  } catch {
    return false
  }
}

// Aperia: its Cancel and action buttons are `type="button"` (Radix), so a confirmation inside a form never submits it.
function AlertDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Whether the dialog is open, for a dialog the app opens and closes itself. */
  open?: boolean
  /** Whether the dialog starts open, for a dialog that keeps its own state. */
  defaultOpen?: boolean
  /** Called when the dialog opens or closes, but not while its action runs. */
  onOpenChange?: (open: boolean) => void
}) {
  // Aperia: the dialog keeps its own open state too, so an action's Promise can close it when it resolves.
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  // Aperia: closing for any reason, the parent's too, drops the action's spinner and error, so each opening starts
  // clean.
  const [shown, setShown] = React.useState(open)
  if (shown !== open) {
    setShown(open)
    if (!open) {
      setPending(false)
      setError(null)
    }
  }
  // Aperia: one token per opening. An action's result lands only in the opening it started in, not in a later one or
  // after unmount.
  const opening = React.useRef<object | null>(null)
  const changed = React.useRef(onOpenChange)
  React.useEffect(() => {
    changed.current = onOpenChange
  })
  React.useEffect(() => {
    opening.current = {}
    return () => {
      opening.current = null
    }
  }, [open])
  const setOpen = (next: boolean) => {
    setOpenState(next)
    changed.current?.(next)
  }
  const working: Working = {
    pending,
    error,
    run: (work, message) => {
      const token = opening.current
      const current = () => token !== null && opening.current === token
      setError(null)
      setPending(true)
      work.then(
        () => {
          if (!current()) return
          setPending(false)
          setOpen(false)
        },
        (reason: unknown) => {
          // Aperia: the user sees the error line; the developer gets the cause.
          if (development())
            console.error("AlertDialogAction: the action failed.", reason)
          if (!current()) return
          setPending(false)
          setError(message)
        }
      )
    },
  }
  return (
    <WorkingContext value={working}>
      <AlertDialogPrimitive.Root
        data-slot="alert-dialog"
        open={open}
        // Aperia: while the action runs, Escape and Cancel do not close it, so the result has somewhere to land.
        onOpenChange={(next) => (pending && !next ? undefined : setOpen(next))}
        {...props}
      />
    </WorkingContext>
  )
}

function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

// Aperia: each size's width, 320px on a phone, and from `sm` up 384px (default) or 320px (sm).
const SIZES = {
  default: "max-w-xs sm:max-w-sm",
  sm: "max-w-xs",
}

function AlertDialogContent({
  className,
  size = "default",
  onOpenAutoFocus,
  onCloseAutoFocus,
  children,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> & {
  /** "sm" for a short question whose two buttons share the width. */
  size?: "default" | "sm"
}) {
  // Aperia: closing gives focus back to what opened it, even a row's icon, a menu item, or a field in a sheet.
  const opener = React.useRef<HTMLElement | null>(null)
  // Aperia: never taller than the screen, with 24px above and below, and takes no class from the app for it. The header
  // and footer stay in view, and what sits between them scrolls (content-parts.tsx).
  // Aperia: the size's width comes before the app's className, without the `data-size` selector, so an app's own
  // `sm:max-w-*` replaces it through cn(), as a Dialog's does. The selector outranked any class the app passed.
  // Aperia: centered in the part of the screen users see, above a software keyboard, as a Dialog is (visual-viewport.ts).
  useVisibleArea()
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(
          "group/alert-dialog-content fixed left-1/2 z-50 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl bg-background p-4 text-foreground shadow-lg ring-[0.5px] ring-border duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97",
          CENTERED_IN_VIEW,
          SIZES[size],
          className
        )}
        onOpenAutoFocus={(event) => {
          opener.current = openedFrom()
          onOpenAutoFocus?.(event)
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event)
          if (!event.defaultPrevented && returnFocus(opener.current))
            event.preventDefault()
        }}
        {...props}
      >
        {contentParts(children, {
          header: [AlertDialogHeader, "alert-dialog-header"],
          footer: [AlertDialogFooter, "alert-dialog-footer"],
          body: "alert-dialog-body",
        })}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  )
}

// Aperia: a header taller than the room the footer leaves, such as a long consequence on a short screen, scrolls between
// the dialog's top and its footer, which stays in view. While it scrolls, Tab reaches it, so the arrow keys scroll it
// (PanelBody in content-parts.tsx). Before, it pushed the footer off the screen.
function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <PanelBody
      data-slot="alert-dialog-header"
      className={cn(
        "grid min-h-0 grid-rows-[auto_1fr] overflow-y-auto place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const error = React.useContext(WorkingContext)?.error
  return (
    <>
      {/* Aperia: an action whose Promise rejected says so above the buttons. */}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div
        data-slot="alert-dialog-footer"
        className={cn(
          "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
          className
        )}
        {...props}
      />
    </>
  )
}

function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

// Aperia: a confirmation is never cut. Its title and description wrap a long value with no spaces, such as an email or an
// ID, inside the dialog.
function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "text-base font-medium wrap-anywhere sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-sm text-balance wrap-anywhere text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  variant = "default",
  size = "default",
  type = "button",
  disabled,
  error,
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<typeof AlertDialogPrimitive.Action>, "onClick"> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & {
    /** The button's look, one of Button's variants, such as "destructive" for a delete. */
    variant?: React.ComponentProps<typeof Button>["variant"]
    /** The button's size, one of Button's sizes. */
    size?: React.ComponentProps<typeof Button>["size"]
    /** A plain button, so a confirmation inside a form never submits the form. */
    type?: "button" | "submit" | "reset"
    // Aperia: while the Promise runs, the action shows a spinner beside its label, Cancel is disabled and Escape does
    // not close the dialog; it closes once the Promise resolves. A rejection shows `error` and is logged with
    // `console.error` in development. Radix closed the dialog at once; return nothing to keep that.
    /** Return a Promise, such as from an async function, to keep the dialog open until the Promise settles. */
    onClick?: (
      event: React.MouseEvent<HTMLButtonElement>
    ) => void | Promise<unknown>
    /** The line shown when the Promise rejects, by default the label and "failed. Try again." */
    error?: string
  }) {
  const working = React.useContext(WorkingContext)
  const pending = working?.pending ?? false
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Action
        data-slot="alert-dialog-action"
        className={cn(className)}
        // Aperia: a button, so a dialog opened inside a form never submits it.
        type={type}
        disabled={disabled || pending}
        onClick={(event) => {
          const result = onClick?.(event)
          if (!working || !isPromise(result)) return
          // Aperia: Radix closes the dialog on the action's click; a Promise keeps it open until it settles.
          event.preventDefault()
          working.run(
            result,
            error ??
              (typeof children === "string"
                ? `${children} failed. Try again.`
                : "That did not work. Try again.")
          )
        }}
        {...props}
      >
        {pending && <Spinner data-icon="inline-start" />}
        {children}
      </AlertDialogPrimitive.Action>
    </Button>
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  type = "button",
  disabled,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size"> & {
    /** The button's look, one of Button's variants. */
    variant?: React.ComponentProps<typeof Button>["variant"]
    /** The button's size, one of Button's sizes. */
    size?: React.ComponentProps<typeof Button>["size"]
    /** A plain button, so Cancel inside a form never submits the form. */
    type?: "button" | "submit" | "reset"
  }) {
  // Aperia: Cancel waits while the action runs.
  const pending = React.useContext(WorkingContext)?.pending ?? false
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Cancel
        data-slot="alert-dialog-cancel"
        className={cn(className)}
        type={type}
        disabled={disabled || pending}
        {...props}
      />
    </Button>
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
