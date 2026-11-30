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
// Shared by Dialog (its `dirty` and `pending`) and FormSheet (what its SheetForm reports). Not exported from the package.

/** Whether something was typed, and whether the panel's action runs. */
export type CloseGuard = { dirty: boolean; pending: boolean }

/**
 * A close users ask for waits while the action runs, as what it will have saved isn't known yet, and shows Unsaved
 * Changes first once something was typed; otherwise it closes at once. `read` gives the state at the moment users
 * ask, and `close` closes the panel. Returns the handler for a close users ask for, and the confirmation to render
 * beside the panel. Its Continue Editing gives focus back to where it was in the panel (AlertDialogContent).
 */
export function useCloseGuard(read: () => CloseGuard, close: () => void) {
  const [asking, setAsking] = React.useState(false)
  function request() {
    const { dirty, pending } = read()
    if (pending) return
    if (dirty) setAsking(true)
    else close()
  }
  const confirm = (
    <AlertDialog open={asking} onOpenChange={setAsking}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Unsaved Changes</AlertDialogTitle>
          <AlertDialogDescription>
            You have unsaved changes. Do you want to discard your changes?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Continue Editing</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => close()}>
            Discard Changes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
  return { request, confirm }
}
