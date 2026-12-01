import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRightIcon, XIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
} from "aperia-ds5"

// Open panels for the Design Language pages, which show them in their own frame (inline: false), so the overlay and
// the fixed position stay inside the example. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Panels",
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

export const Confirmation: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes the project and its files.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** The confirmation while its action runs: a spinner beside the label, and both buttons disabled. */
export const ConfirmationWorking: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes the project and its files.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled>
              <Spinner data-icon="inline-start" />
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** The confirmation after its action failed: the error above the buttons, and the dialog still open. */
export const ConfirmationError: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes the project and its files.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <FieldError>Project failed to delete. Try again.</FieldError>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

export const AreYouSure: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              Please confirm you want to continue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

export const BlueDelete: Story = {
  render: () => (
    <>
      <Page />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes the project and its files.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** The reason dialog: the change as badges, then the reason, as Status Change With a Reason builds it. */
export const ReasonDialog: Story = {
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

function ContactFields() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <Input id="name" />
      </Field>
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" placeholder="name@example.com" />
      </Field>
      <Field>
        <FieldLabel htmlFor="phone">Phone (Optional)</FieldLabel>
        <Input id="phone" />
      </Field>
      <Field>
        <FieldLabel htmlFor="notes">Notes (Optional)</FieldLabel>
        <Textarea id="notes" />
      </Field>
    </FieldGroup>
  )
}

export const RecordSheet: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Edit Contact</SheetTitle>
          </SheetHeader>
          <ContactFields />
          <SheetFooter className="flex-row">
            <Button variant="destructive" className="mr-auto">
              Delete
            </Button>
            <Button variant="outline">Cancel</Button>
            <Button>Save</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
}

// The component's Send Back dialog (dialog.stories.tsx, Unsaved Input and Working) in the two states its stories do not
// hold still: asking Unsaved Changes after a close with something typed, and refused after its action.
const STAGES = ["Application", "Underwriting", "Risk Review"]

function SendBack({ refused = false }: { refused?: boolean }) {
  return (
    <Dialog open>
      <DialogContent onOpenAutoFocus={keepFocus}>
        <DialogHeader>
          <DialogTitle>Send Back</DialogTitle>
          <DialogDescription>
            Send Harbor Lane Bistro back to an earlier stage to fix something
            there.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`stage-${refused}`}>Send Back to</FieldLabel>
            <Select defaultValue="Underwriting">
              <SelectTrigger id={`stage-${refused}`} className="w-full">
                <SelectValue />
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
            <FieldLabel htmlFor={`reason-${refused}`}>Reason</FieldLabel>
            <Textarea
              id={`reason-${refused}`}
              rows={3}
              defaultValue="The bank letter is missing its signature."
            />
          </Field>
        </FieldGroup>
        {refused && (
          <FieldError>
            Harbor Lane Bistro could not be sent back. Try again.
          </FieldError>
        )}
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Send Back</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** A close with something typed: Unsaved Changes over the dialog, as the dialog's `dirty` opens it. */
export const SendBackAsking: Story = {
  render: () => (
    <>
      <Page />
      <SendBack />
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Unsaved Changes</AlertDialogTitle>
            <AlertDialogDescription>
              You have unsaved changes. Do you want to discard your changes?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continue Editing</AlertDialogCancel>
            <AlertDialogAction variant="destructive">
              Discard Changes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** After a refused action: the error above the footer, and everything typed kept. */
export const SendBackRefused: Story = {
  render: () => (
    <>
      <Page />
      <SendBack refused />
    </>
  ),
}

const IMPORT_ROWS = [
  "Northwind Payments",
  "Harbor Lane Bistro",
  "Apex Digital Goods",
  "Cedar Ridge Dental",
  "Bluewater Outfitters",
  "Summit Freight",
  "Maple Street Bakery",
  "Ironwood Fitness",
  "Lakeside Pharmacy",
  "Copperline Auto",
  "Pinecrest Veterinary",
  "Redwood Hardware",
  "Silver Oak Realty",
  "Granite Peak Coffee",
]

function ImportRows() {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Row</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {IMPORT_ROWS.map((name) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>
                <Badge variant="outline">Ready</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

function ReviewImport({ box = false }: { box?: boolean }) {
  return (
    <>
      <Page />
      <Dialog open>
        <DialogContent size="lg" onOpenAutoFocus={keepFocus}>
          <DialogHeader>
            <DialogTitle>Review Import</DialogTitle>
            <DialogDescription>14 rows are ready to save.</DialogDescription>
          </DialogHeader>
          {box ? (
            <div className="max-h-28 overflow-y-auto">
              <ImportRows />
            </div>
          ) : (
            <ImportRows />
          )}
          <DialogFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Save 14 Rows</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

/** A long table straight under the header: the dialog scrolls it, and the title and buttons stay in view. */
export const ScrollByDialog: Story = { render: () => <ReviewImport /> }

/** The same table in a box of its own with a fixed height: a second scrollbar inside the dialog. */
export const ScrollInBox: Story = { render: () => <ReviewImport box /> }

const USAGE = [
  ["Tokens Used", "42%"],
  ["Chats Created", "18 of 50"],
  ["Files Uploaded", "6 of 20"],
]

function UsageRows() {
  return (
    <Card>
      <Table>
        <TableBody>
          {USAGE.map(([name, used]) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell className="text-right tabular-nums">{used}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

/** A dialog with its own title and ×, and only a wider width set. */
export const PartsAsTheyCome: Story = {
  render: () => (
    <>
      <Page />
      <Dialog open>
        <DialogContent size="lg" onOpenAutoFocus={keepFocus}>
          <DialogHeader>
            <DialogTitle>Usage</DialogTitle>
          </DialogHeader>
          <UsageRows />
        </DialogContent>
      </Dialog>
    </>
  ),
}

/** Don't: a dialog with its padding taken off, a title drawn as plain text, and a hand-built × with no name, which loses the dialog's spacing, its title's type and the close button's name and focus ring. */
export const PartsDrawnByApp: Story = {
  render: () => (
    <>
      <Page />
      <Dialog open>
        <DialogContent
          showCloseButton={false}
          // The overrides an app wrote to draw its own header.
          className="gap-0 p-0"
          size="lg"
          onOpenAutoFocus={keepFocus}
        >
          <DialogTitle className="sr-only">Usage</DialogTitle>
          <div className="flex h-14 items-center justify-between border-b px-4">
            <span className="text-sm font-medium">Usage</span>
            {/* eslint-disable-next-line aperia/no-hand-built-control -- the Don't of a Do/Don't pair: the × an app drew by hand */}
            <button className="flex size-7 items-center justify-center rounded-md text-muted-foreground">
              <XIcon className="size-4" />
            </button>
          </div>
          <div className="p-4">
            <UsageRows />
          </div>
        </DialogContent>
      </Dialog>
    </>
  ),
}
