import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Item,
  ItemContent,
  ItemGroup,
  ItemTitle,
  ScrollArea,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "aperia-ds5"

// Open panels for the overlay component pages (Dialog, Alert Dialog, Sheet), which show them in their own frame
// (inline: false), so the overlay and the fixed position stay inside the example. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Overlays",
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

const DOCUMENTS = [
  "Merchant agreement",
  "Pricing schedule",
  "Risk review",
  "Underwriting notes",
  "Bank letter",
  "Processing statement",
  "Tax form",
  "Site inspection",
  "Owner identification",
  "Voided check",
  "Lease agreement",
  "Insurance certificate",
  "Reference letter",
  "Signed addendum",
]

function Documents() {
  return (
    <Card>
      <ItemGroup>
        {DOCUMENTS.map((name) => (
          <Item key={name} size="sm" className="rounded-none px-4">
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </Card>
  )
}

/** A review dialog with a confirmation opened over it: two dimmed layers, and two questions at once. */
export const DialogOverDialog: Story = {
  render: () => (
    <>
      <Page />
      <Dialog open>
        <DialogContent size="lg" onOpenAutoFocus={keepFocus}>
          <DialogHeader>
            <DialogTitle>Review Documents</DialogTitle>
            <DialogDescription>
              13 documents are ready to save.
            </DialogDescription>
          </DialogHeader>
          <Documents />
          <DialogFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Save 13 Documents</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* The second dialog brings its own dim, over the first dialog, and sits in the middle of the screen. */}
      <AlertDialog open>
        <AlertDialogContent onOpenAutoFocus={keepFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Skip Document?</AlertDialogTitle>
            <AlertDialogDescription>
              Merchant agreement is not saved.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Skip Document</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
}

/** A sheet of documents with Close in its footer, in view however long the list. */
export const SheetFooterButtons: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
          </SheetHeader>
          <Documents />
          <SheetFooter className="flex-row justify-end">
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
}

/** The same sheet with Close after the list: it scrolls out of view with the list. */
export const SheetButtonsInBody: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
          </SheetHeader>
          <Documents />
          <div className="flex justify-end">
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </>
  ),
}

/** A sheet whose list sits straight between the header and the footer: the sheet scrolls it. */
export const SheetOneScroll: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
          </SheetHeader>
          <Documents />
          <SheetFooter className="flex-row justify-end">
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
}

/** The list in a scroll area with a set height: a second scrollbar inside the sheet's own. */
export const SheetNestedScroll: Story = {
  render: () => (
    <>
      <Page />
      <Sheet open>
        <SheetContent onOpenAutoFocus={keepFocus}>
          <SheetHeader>
            <SheetTitle>Documents</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-72">
            <Documents />
          </ScrollArea>
          <p className="text-sm text-muted-foreground">
            14 documents. The wheel scrolls whichever box the pointer is over.
          </p>
          <SheetFooter className="flex-row justify-end">
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
}
