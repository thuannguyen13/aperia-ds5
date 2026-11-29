import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRightIcon, TriangleAlertIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  Badge,
  Field,
  FieldLabel,
  Textarea,
} from "aperia-ds5"

// The Alert Dialog page's open panels, each in its own frame (inline: false) so the dim and the fixed position stay
// inside the example. The working and refused states are the real dialog: a play function presses the action, and the
// action's own Promise decides what shows. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Alert Dialog Panels",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

// An open panel takes focus on load, which would scroll the docs page to the frame.
const keepFocus = (event: Event) => event.preventDefault()

function Page() {
  return <div className="h-svh bg-background" />
}

/** The footer's action, pressed once the dialog is on the screen. */
const pressAction: Story["play"] = async () => {
  for (let tries = 0; tries < 50; tries++) {
    const action = document.querySelector<HTMLElement>(
      "[data-slot=alert-dialog-action]"
    )
    if (action) {
      action.click()
      return
    }
    await new Promise((done) => setTimeout(done, 50))
  }
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

function Delete({ work }: { work?: () => Promise<unknown> }) {
  return (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Prospect?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes Harbor Lane Bistro and its 3 contacts.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              error="Prospect failed to delete. Try again."
              onClick={work}
            >
              Delete Prospect
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/** A delete confirmation, open: the question, the consequence, Cancel, and the action. */
export const Open: Story = { render: () => <Delete /> }

/** The action pressed, its work still running: a spinner on the action, and Cancel waiting. */
export const Working: Story = {
  render: () => <Delete work={() => new Promise(() => {})} />,
  play: pressAction,
}

/** The work refused: the error above the buttons, and the dialog still open. */
export const Refused: Story = {
  render: () => (
    <Delete work={() => wait(50).then(() => Promise.reject(new Error("x")))} />
  ),
  play: pressAction,
}

/** A status change that needs a reason: the change as two badges, then the reason field. */
export const Reason: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Change to Lost?</AlertDialogTitle>
            <AlertDialogDescription className="sr-only">
              Northwind Payments moves from Demo to Lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center gap-2" aria-hidden>
            <Badge variant="secondary">Demo</Badge>
            <ArrowRightIcon className="size-4 text-muted-foreground" />
            <Badge variant="outline">Lost</Badge>
          </div>
          <Field>
            <FieldLabel htmlFor="reason">Reason for Change</FieldLabel>
            <Textarea
              id="reason"
              rows={3}
              placeholder="e.g. Chose another processor."
            />
          </Field>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Change to Lost</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** A notice with an icon, answered with Close. */
export const Notice: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <TriangleAlertIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Usage Limit Reached</AlertDialogTitle>
            <AlertDialogDescription>
              Your usage resets on December 1.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** A long consequence on a short screen: the header and footer stay in view, and the text between them scrolls. */
export const LongText: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete
              harbor-lane-bistro-quarterly-volume-export-2026-11-final-v2-reviewed.csv?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {Array.from(
                { length: 24 },
                (_, i) => `Line ${i + 1} of what goes.`
              ).join(" ")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">
              Delete File
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** The small size. */
export const Small: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent size="sm" onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Send to Next Stage?</AlertDialogTitle>
            <AlertDialogDescription>
              Dana moves to Proposal.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Send</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}
