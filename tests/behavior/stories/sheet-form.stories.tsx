import { useEffect, useState } from "react"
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

/** Runs `act` when a test sends the page `name`, as an app acts on its own while users are in the sheet. */
function useAppEvent(name: string, act: () => void) {
  useEffect(() => {
    window.addEventListener(name, act)
    return () => window.removeEventListener(name, act)
  })
}

function NoteSheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  useAppEvent("app-close", () => setOpen(false))
  useAppEvent("app-open", () => setOpen(true))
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

/** The app puts another form in the open sheet, such as the next record's. */
export const SwappedForm: Story = {
  render: function Render() {
    const [record, setRecord] = useState(1)
    useAppEvent("next-record", () => setRecord(record + 1))
    return (
      <NoteSheet>
        <NoteForm key={record} />
      </NoteSheet>
    )
  },
}

/** A check that allows the close only once a test sends the page `check-answer`. */
function SlowCheck({ upload = 1, on = true }: { upload?: number; on?: boolean }) {
  useBeforeClose(
    () =>
      new Promise((resolve) =>
        window.addEventListener("check-answer", () => resolve(true), {
          once: true,
        })
      ),
    on
  )
  return <p className="px-4 text-sm">{`Closing waits for upload ${upload}.`}</p>
}

/** The slow check beside the form, each of which the app can swap for the next record's while the check waits. */
export const SlowCheckAndSwappedForm: Story = {
  render: function Render() {
    const [record, setRecord] = useState(1)
    const [check, setCheck] = useState(1)
    useAppEvent("next-record", () => setRecord(record + 1))
    useAppEvent("next-check", () => setCheck(check + 1))
    return (
      <NoteSheet>
        <SlowCheck key={`check-${check}`} upload={check} />
        <NoteForm key={record} />
      </NoteSheet>
    )
  },
}

/** The slow check beside the form, which the app turns off when a test sends the page `upload-done`. */
export const SlowCheckTurnedOff: Story = {
  render: function Render() {
    const [uploading, setUploading] = useState(true)
    useAppEvent("upload-done", () => setUploading(false))
    return (
      <NoteSheet>
        <SlowCheck on={uploading} />
        <NoteForm />
      </NoteSheet>
    )
  },
}

/** The sheet's own check, its `onBeforeClose`, never answers, and the app takes it off when a test sends `upload-done`. */
export const OwnCheckTurnedOff: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true)
    const [uploading, setUploading] = useState(true)
    useAppEvent("upload-done", () => setUploading(false))
    return (
      <Sheet
        open={open}
        onOpenChange={setOpen}
        onBeforeClose={uploading ? () => new Promise(() => {}) : undefined}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add Note</SheetTitle>
            <SheetDescription>Northwind Payments</SheetDescription>
          </SheetHeader>
          <NoteForm />
        </SheetContent>
      </Sheet>
    )
  },
}

/** The app turns the form's own check off when a test sends the page `guard-off`. */
export const GuardTurnedOff: Story = {
  render: function Render() {
    const [guard, setGuard] = useState(true)
    useAppEvent("guard-off", () => setGuard(false))
    return (
      <NoteSheet>
        <NoteForm guard={guard} />
      </NoteSheet>
    )
  },
}

/** The app mounts a sheet per record, so the next record's sheet replaces one whose check still waits. */
export const SheetPerRecord: Story = {
  render: function Render() {
    const [record, setRecord] = useState<number | null>(1)
    useAppEvent("next-record", () => setRecord((record ?? 0) + 1))
    if (record === null) return <p>No record is open.</p>
    return (
      <Sheet key={record} open onOpenChange={() => setRecord(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{`Record ${record}`}</SheetTitle>
            <SheetDescription>Northwind Payments</SheetDescription>
          </SheetHeader>
          <SlowCheck />
        </SheetContent>
      </Sheet>
    )
  },
}

/** The app's own editor, which asks in place before a close, and is gone once users choose Leave. */
function Editor({ onLeave }: { onLeave: () => void }) {
  const [answer, setAnswer] = useState<((leave: boolean) => void) | null>(null)
  useBeforeClose(async () => {
    const leave = await new Promise<boolean>((resolve) =>
      setAnswer(() => resolve)
    )
    setAnswer(null)
    if (leave) onLeave()
    return leave
  })
  return (
    <div className="flex gap-2 px-4">
      <p className="text-sm">Editing</p>
      {answer && <Button onClick={() => answer(true)}>Leave</Button>}
    </div>
  )
}

/** A check that says yes and takes its own part away in the same step. */
export const CheckThatLeaves: Story = {
  render: function Render() {
    const [editing, setEditing] = useState(true)
    return (
      <NoteSheet>
        {editing && <Editor onLeave={() => setEditing(false)} />}
      </NoteSheet>
    )
  },
}

/** The app's own check, which takes its time to answer. */
export const WithSlowCheck: Story = {
  render: () => (
    <NoteSheet>
      <SlowCheck />
    </NoteSheet>
  ),
}
