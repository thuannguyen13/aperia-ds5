import { useEffect, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoreHorizontalIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Input } from "@/components/ui/input/input"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"

// Test-only stories for tests/behavior/dialog.spec.ts: states no story in components/ui/dialog shows.
const meta: Meta = {
  title: "Tests/Dialog",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** A title longer than the dialog is wide, open on load. */
export const LongTitle: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Flag Northwind Payments and Harbor Lane Bistro for Review by the Risk Team This Quarter
          </DialogTitle>
          <DialogDescription>The risk team reviews both merchants.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Send Flag</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/**
 * A dialog the app opens from its own state, with no `DialogTrigger`: from a Flag button, and from a menu item in More
 * Actions. A field before them gives focus somewhere else to be.
 */
export const OpenedFromAppState: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex items-center gap-2">
        <Input aria-label="Note" />
        <Button variant="outline" onClick={() => setOpen(true)}>
          Flag
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="More Actions">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setOpen(true)}>Flag for Review</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Flag for Review</DialogTitle>
              <DialogDescription>The risk team reviews the merchant.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={() => setOpen(false)}>Send Flag</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  },
}

/** A dialog with something typed, which the app closes itself when a test sends the page `app-close`. */
export const ClosedByTheApp: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true)
    const [reason, setReason] = useState("")
    useEffect(() => {
      const close = () => {
        setOpen(false)
        setReason("")
      }
      window.addEventListener("app-close", close)
      return () => window.removeEventListener("app-close", close)
    }, [])
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Send Back
        </Button>
        <Dialog open={open} onOpenChange={setOpen} dirty={reason !== ""}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Send Back for Changes</DialogTitle>
              <DialogDescription>The sales rep reads your reason.</DialogDescription>
            </DialogHeader>
            <Input aria-label="Reason" value={reason} onChange={(event) => setReason(event.target.value)} />
          </DialogContent>
        </Dialog>
      </>
    )
  },
}

/**
 * A dialog whose own check answers only when a test sends the page `check-answer`, and is taken off when it sends
 * `check-off`, with a field and a save that runs until a test sends `save-failed`.
 */
export const SlowCheck: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true)
    const [reason, setReason] = useState("")
    const [saving, setSaving] = useState(false)
    const [checks, setChecks] = useState(true)
    useEffect(() => {
      const failed = () => setSaving(false)
      const off = () => setChecks(false)
      window.addEventListener("save-failed", failed)
      window.addEventListener("check-off", off)
      return () => {
        window.removeEventListener("save-failed", failed)
        window.removeEventListener("check-off", off)
      }
    }, [])
    return (
      <Dialog
        open={open}
        onOpenChange={setOpen}
        dirty={reason !== ""}
        pending={saving}
        onBeforeClose={
          checks
            ? () =>
                new Promise((resolve) =>
                  window.addEventListener("check-answer", () => resolve(true), {
                    once: true,
                  })
                )
            : undefined
        }
      >
        <DialogContent data-checks={checks}>
          <DialogHeader>
            <DialogTitle>Send Back for Changes</DialogTitle>
            <DialogDescription>The sales rep reads your reason.</DialogDescription>
          </DialogHeader>
          <Input aria-label="Reason" value={reason} onChange={(event) => setReason(event.target.value)} />
          <DialogFooter>
            <Button onClick={() => setSaving(true)}>Send Back</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}

/** A dialog with the footer's own Close button, whose check shows how users last asked to close it. */
export const FooterClose: Story = {
  render: function Render() {
    const [open, setOpen] = useState(true)
    const [text, setText] = useState("")
    const [asked, setAsked] = useState("")
    return (
      <Dialog
        open={open}
        onOpenChange={setOpen}
        dirty={text !== ""}
        onBeforeClose={(how) => {
          setAsked(how)
          return true
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Back for Changes</DialogTitle>
            <DialogDescription>Asked by: {asked}</DialogDescription>
          </DialogHeader>
          <Input aria-label="Reason" value={text} onChange={(event) => setText(event.target.value)} />
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    )
  },
}

/**
 * A dialog whose own check saves before the close, as `pending` shows. The state that says so changes with the answer,
 * or a moment after it (`late`), as a data library's own state does.
 */
function SavesOnClose({ late }: { late: boolean }) {
  const [open, setOpen] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saves, setSaves] = useState(0)
  return (
    <>
      <p>{`Saves: ${saves}`}</p>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        pending={saving}
        onBeforeClose={async () => {
          setSaving(true)
          await new Promise((resolve) => setTimeout(resolve, 200))
          setSaves((count) => count + 1)
          if (late) setTimeout(() => setSaving(false), 100)
          else setSaving(false)
          return true
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Note</DialogTitle>
            <DialogDescription>Your note saves as you close.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  )
}

export const CheckThatSaves: Story = { render: () => <SavesOnClose late={false} /> }

export const CheckThatSavesLate: Story = { render: () => <SavesOnClose late /> }
