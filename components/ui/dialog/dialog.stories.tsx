import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./dialog"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { Badge } from "../badge/badge"
import { Field, FieldLabel, FieldSet } from "../field/field"
import { Input } from "../input/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Spinner } from "../spinner/spinner"
import { Textarea } from "../textarea/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"

const ROWS = [
  { name: "Northwind Payments", stage: "Proposal", ready: true },
  { name: "Harbor Lane Bistro", stage: "Negotiation", ready: true },
  { name: "Apex Digital Goods", stage: "Discovery", ready: false },
]

const PRICING = [
  {
    merchant: "Northwind Payments",
    mid: "4412 0098 1173",
    current: "2.65%",
    next: "2.49%",
    volume: "$184,250.00",
    change: "($294.80)",
  },
  {
    merchant: "Harbor Lane Bistro",
    mid: "4412 0098 2240",
    current: "2.90%",
    next: "2.75%",
    volume: "$42,610.00",
    change: "($63.92)",
  },
  {
    merchant: "Apex Digital Goods",
    mid: "4412 0098 3391",
    current: "2.49%",
    next: "2.49%",
    volume: "$96,020.00",
    change: "$0.00",
  },
  {
    merchant: "Cedar Street Dental",
    mid: "4412 0098 4407",
    current: "3.10%",
    next: "2.85%",
    volume: "$27,480.00",
    change: "($68.70)",
  },
]

const STAGES = ["Application", "Underwriting", "Risk Review"]

type SendBack = { stage: string; reason: string }

const UNTOUCHED: SendBack = { stage: "", reason: "" }

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * Send Back: pick an earlier stage and say why. `dirty` makes a close people ask for ask Discard Changes? first, and
 * `pending` holds the dialog open while the action runs. The action stands in for the app's server action.
 */
function SendBackDialog({
  draft: start = UNTOUCHED,
  held = false,
}: {
  draft?: SendBack
  /** Keeps the action running, to show the dialog while it runs. */
  held?: boolean
}) {
  // Open on load, so the story shows the dialog.
  const [open, setOpen] = useState(true)
  const [draft, setDraft] = useState(start)
  const [sending, setSending] = useState(false)
  const pending = held || sending

  async function send(event: React.FormEvent) {
    event.preventDefault()
    setSending(true)
    // Stands in for the app's server action.
    await wait(1500)
    setSending(false)
    // An action that went through closes the dialog itself, which asks nothing.
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Each opening starts fresh.
        if (next) setDraft(UNTOUCHED)
        setOpen(next)
      }}
      dirty={draft.stage !== "" || draft.reason !== ""}
      pending={pending}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Send Back</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={send}>
          <DialogHeader>
            <DialogTitle>Send Back</DialogTitle>
            <DialogDescription>
              Send Harbor Lane Bistro back to an earlier stage to fix something
              there.
            </DialogDescription>
          </DialogHeader>
          {/* Disabled while the action runs, so nothing changes under it. */}
          <FieldSet disabled={pending}>
            <Field>
              <FieldLabel htmlFor="send-back-stage">Send Back to</FieldLabel>
              <Select
                value={draft.stage}
                onValueChange={(stage) => setDraft({ ...draft, stage })}
              >
                <SelectTrigger id="send-back-stage" className="w-full">
                  <SelectValue placeholder="Pick a stage" />
                </SelectTrigger>
                <SelectContent>
                  {STAGES.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="send-back-reason">Reason</FieldLabel>
              <Textarea
                id="send-back-reason"
                rows={3}
                value={draft.reason}
                onChange={(event) =>
                  setDraft({ ...draft, reason: event.target.value })
                }
              />
            </Field>
          </FieldSet>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" aria-busy={pending || undefined}>
              {pending && <Spinner data-icon="inline-start" />}
              Send Back
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

const meta: Meta<typeof Dialog> = {
  title: "Components/Containment/Dialog",
  component: Dialog,
  // Their props get a table each on the component's page.
  parameters: { docs: { subcomponents: { DialogContent, DialogFooter } } },
  // No controls: an open dialog would cover the page.
  argTypes: {
    open: { control: false },
    defaultOpen: { control: false },
    onOpenChange: { control: false },
    dirty: { control: false },
    pending: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Dialog>

/** A review dialog: rows to check before they save, at the `xl` size for a table. Many rows scroll between the title and the buttons. */
export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Review Import</Button>
      </DialogTrigger>
      <DialogContent size="xl">
        <DialogHeader>
          <DialogTitle>Review Import</DialogTitle>
          <DialogDescription>
            2 of 3 rows are ready to save. Fix the row marked Error, or skip it.
          </DialogDescription>
        </DialogHeader>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Row</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.stage}</TableCell>
                  <TableCell>
                    <Badge variant={row.ready ? "outline" : "destructive"}>
                      {row.ready ? "Ready" : "Error"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save 2 Rows</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/**
 * Each size with what it is for: `default` for a short step with a few fields, `lg` for a longer read or a two-column
 * layout, `xl` for a table to review. On a phone each keeps a margin on every side.
 */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Default</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Flag for Review</DialogTitle>
            <DialogDescription>
              Sends this quarter&apos;s figures to Dana Whitfield. Add what the
              numbers do not say.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="flag-note">Note</FieldLabel>
            <Input id="flag-note" />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Send Flag</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Large</Button>
        </DialogTrigger>
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>Approve with Conditions</DialogTitle>
            <DialogDescription>
              Set the terms Harbor Lane Bistro is approved on.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="terms-reserve">Reserve (%)</FieldLabel>
              <Input id="terms-reserve" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-cap">Reserve Cap</FieldLabel>
              <Input id="terms-cap" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-volume">Monthly Volume Cap</FieldLabel>
              <Input id="terms-volume" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-delay">
                Funding Delay (Days)
              </FieldLabel>
              <Input id="terms-delay" inputMode="numeric" />
            </Field>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Approve with Conditions</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Extra Large</Button>
        </DialogTrigger>
        <DialogContent size="xl">
          <DialogHeader>
            <DialogTitle>Review Pricing</DialogTitle>
            <DialogDescription>
              Check the new rates before they apply. 3 of 4 merchants change.
            </DialogDescription>
          </DialogHeader>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Merchant</TableHead>
                  <TableHead>MID</TableHead>
                  <TableHead className="text-right">Current Rate</TableHead>
                  <TableHead className="text-right">New Rate</TableHead>
                  <TableHead className="text-right">Monthly Volume</TableHead>
                  <TableHead className="text-right">Monthly Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRICING.map((row) => (
                  <TableRow key={row.mid}>
                    <TableCell>{row.merchant}</TableCell>
                    <TableCell>{row.mid}</TableCell>
                    <TableCell className="text-right">{row.current}</TableCell>
                    <TableCell className="text-right">{row.next}</TableCell>
                    <TableCell className="text-right">{row.volume}</TableCell>
                    <TableCell className="text-right">{row.change}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Apply to 3 Merchants</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
}

/**
 * Type a reason, then press Escape, click outside, or press the × or Cancel: the dialog asks Discard Changes? first.
 * With nothing typed, it closes at once. Send Back runs for a moment and closes it without asking.
 */
export const UnsavedInput: Story = {
  parameters: { docs: { story: { inline: false, height: "480px" } } },
  render: () => <SendBackDialog />,
}

/**
 * While the action runs: Escape and a click outside do nothing, the × is hidden, and the footer's buttons are
 * disabled. The action's button shows a spinner beside its label, and the app's fieldset disables the fields.
 */
export const Working: Story = {
  parameters: { docs: { story: { inline: false, height: "480px" } } },
  render: () => (
    <SendBackDialog
      draft={{
        stage: "Underwriting",
        reason: "The bank letter is missing its signature.",
      }}
      held
    />
  ),
}

/**
 * A dialog with no × at the top right, for a prompt whose footer already names the way out, such as Not Now. Escape
 * and a click outside still close it, as Not Now does.
 */
export const WithoutCloseButton: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Link Your Accounts</DialogTitle>
          <DialogDescription>
            Link a bank account so its balances show on your dashboard. You can
            link one later in Settings.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Not Now</Button>
          </DialogClose>
          <Button>Link Accounts</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
