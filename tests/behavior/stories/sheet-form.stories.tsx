import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import { Checkbox } from "@/components/ui/checkbox/checkbox"
import { Field, FieldLabel } from "@/components/ui/field/field"
import { Input } from "@/components/ui/input/input"
import {
  useBeforeClose,
  type CloseReason,
} from "@/components/ui/before-close/before-close"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog/dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet/sheet"
import { SheetForm } from "@/components/ui/sheet-form/sheet-form"
import { useSheetForm } from "@/components/ui/sheet-form/use-sheet-form"

// Test-only stories for tests/behavior/sheet-form.spec.ts: a SheetForm in a plain Sheet, checking before the sheet
// closes (before-close.tsx), as apps write it with no FormSheet.
const meta: Meta = {
  title: "Tests/Sheet Form",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** The app's own form component: one field bound to the draft, and a save that runs until "Finish Save" is pressed. */
function NoteForm({
  label = "Note",
  guard = true,
}: {
  label?: string
  guard?: boolean
}) {
  const form = useSheetForm({ note: "" })
  const [pending, setPending] = useState(false)
  return (
    <SheetForm
      form={form}
      onSubmit={() => setPending(true)}
      pending={pending}
      submit={`Save ${label}`}
      guard={guard}
    >
      <Input
        aria-label={label}
        value={form.draft.note}
        onChange={(event) => form.set("note", event.target.value)}
      />
    </SheetForm>
  )
}

/** A part that says how users asked to close the sheet, and keeps it open while "Upload Running" is on. */
function UploadCheck() {
  const [running, setRunning] = useState(false)
  const [asked, setAsked] = useState<CloseReason | "">("")
  useBeforeClose((reason) => {
    setAsked(reason)
    return !running
  })
  return (
    <div className="flex items-center gap-2 px-4">
      <Field orientation="horizontal">
        <Checkbox
          id="upload-running"
          checked={running}
          onCheckedChange={(next) => setRunning(next === true)}
        />
        <FieldLabel htmlFor="upload-running">Upload Running</FieldLabel>
      </Field>
      <output aria-label="Asked by">{asked}</output>
    </div>
  )
}

function NoteSheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Add Note
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add Note</SheetTitle>
            <SheetDescription>Northwind Payments</SheetDescription>
          </SheetHeader>
          {children}
        </SheetContent>
      </Sheet>
    </>
  )
}

/** A plain sheet, open on load, holding the app's form component. */
export const Guarded: Story = {
  render: () => (
    <NoteSheet>
      <NoteForm />
    </NoteSheet>
  ),
}

/** The same, with the form's check turned off. */
export const Unguarded: Story = {
  render: () => (
    <NoteSheet>
      <NoteForm guard={false} />
    </NoteSheet>
  ),
}

/** The form beside the app's own check, which keeps the sheet open while an upload runs. */
export const WithAppCheck: Story = {
  render: () => (
    <NoteSheet>
      <UploadCheck />
      <NoteForm />
    </NoteSheet>
  ),
}

/** A part in a dialog opened from the sheet, which keeps the dialog open on Escape and lets Cancel close it. */
function NoEscape() {
  useBeforeClose((reason) => reason !== "escape")
  return <p className="text-sm">Escape does not close this dialog.</p>
}

/** A sheet with a dialog opened from it, whose own check keeps it open on Escape. */
export const DialogInSheet: Story = {
  render: () => (
    <NoteSheet>
      <div className="px-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Pick a Template</DialogTitle>
            </DialogHeader>
            <NoEscape />
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </NoteSheet>
  ),
}
