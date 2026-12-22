"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog/alert-dialog"

// Aperia: what a panel with a form does when users ask to close it, by Escape, a click outside, the × or Cancel.
// Shared by Dialog (its `dirty` and `pending`) and SheetForm (its check before close). Not exported from the package.

/** Whether something was typed, and whether the panel's action runs. */
export type CloseGuard = { dirty: boolean; pending: boolean }

/**
 * A close users ask for waits while the action runs, as what it will have saved isn't known yet, and shows Unsaved
 * Changes first once something was typed; otherwise it closes at once. `read` gives the state at the moment users
 * ask, `open` is whether the panel is open, and `close` closes it. Returns the handler for a close users ask for, and
 * the confirmation to render beside the panel. Its Continue Editing gives focus back to where it was in the panel
 * (AlertDialogContent).
 */
export function useCloseGuard(
  read: () => CloseGuard,
  open: boolean,
  close: () => void
) {
  const { ask, confirm } = useDiscardConfirm(open)
  function request() {
    const { dirty, pending } = read()
    if (pending) return
    if (dirty) void ask().then((discard) => discard && close())
    else close()
  }
  return { request, confirm }
}

/**
 * Unsaved Changes, asked as a promise: `ask` opens it and resolves true for Discard Changes, false for Continue
 * Editing, Escape or a click outside. `confirm` is the dialog to render. SheetForm's check before close uses it
 * (sheet-form.tsx), and `useCloseGuard` for Dialog. The question goes, answered false, when what asks it unmounts or
 * its panel closes (`open` false), such as when the app closes the panel itself.
 */
export function useDiscardConfirm(open: boolean) {
  const [asking, setAsking] = React.useState(false)
  if (asking && !open) setAsking(false)
  const answer = React.useRef<((discard: boolean) => void) | null>(null)
  React.useEffect(() => {
    if (!open) return
    return () => {
      answer.current?.(false)
      answer.current = null
    }
  }, [open])
  function settle(discard: boolean) {
    answer.current?.(discard)
    answer.current = null
  }
  function ask() {
    settle(false)
    setAsking(true)
    return new Promise<boolean>((resolve) => {
      answer.current = resolve
    })
  }
  const confirm = (
    <AlertDialog
      open={asking}
      onOpenChange={(open) => {
        setAsking(open)
        if (!open) settle(false)
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Unsaved Changes</AlertDialogTitle>
          <AlertDialogDescription>
            You have unsaved changes. Do you want to discard your changes?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Continue Editing</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => settle(true)}>
            Discard Changes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
  return { ask, confirm }
}
