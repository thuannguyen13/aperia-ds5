import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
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
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox/combobox"
import {
  Dialog,
  DialogClose,
  DialogContent,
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field/field"
import { Input } from "@/components/ui/input/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select/select"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet/sheet"

// Test-only stories for the software keyboard tests (dialog, alert-dialog, sheet, popover, dropdown-menu, select and
// combobox specs). Each panel holds fields, and opens on load or from a button low on the screen, where a keyboard
// opening over the bottom of the page would cover what opens under it.
const meta: Meta = {
  title: "Tests/Software Keyboard",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const LABELS = ["Legal Name", "DBA Name", "Tax ID", "Street", "City", "State", "ZIP Code", "Phone", "Email", "Website"]

function Fields() {
  return (
    <FieldGroup>
      {LABELS.map((label) => {
        const id = label.toLowerCase().replace(/\s+/g, "-")
        return (
          <Field key={id}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input id={id} />
          </Field>
        )
      })}
    </FieldGroup>
  )
}

/** A dialog with ten fields, open on load. */
export const DialogWithForm: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Merchant</DialogTitle>
        </DialogHeader>
        <Fields />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/** An alert dialog with a field, open on load. */
export const AlertDialogWithField: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Close Account?</AlertDialogTitle>
          <AlertDialogDescription>Type the account name to close it.</AlertDialogDescription>
        </AlertDialogHeader>
        <Input aria-label="Account name" />
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Close Account</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

function SheetWithForm({ side }: { side: "right" | "bottom" }) {
  return (
    <Sheet defaultOpen>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Edit Merchant</SheetTitle>
        </SheetHeader>
        <Fields />
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/** A sheet from the right with ten fields, open on load. */
export const SideSheetWithForm: Story = { render: () => <SheetWithForm side="right" /> }

/** A sheet from the bottom with ten fields, open on load. */
export const BottomSheetWithForm: Story = { render: () => <SheetWithForm side="bottom" /> }

const STATES = ["Alaska", "Arizona", "California", "Colorado", "Texas"]

/**
 * A popover, a menu, a select and a combobox whose buttons sit just above the middle of the screen, so there is room
 * under each until a keyboard covers the bottom of the screen.
 */
export const LowOnTheScreen: Story = {
  render: () => (
    <div className="flex h-dvh flex-col justify-center gap-2 p-4 pb-[10dvh]">
      <div className="flex flex-wrap items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Add Note</Button>
          </PopoverTrigger>
          <PopoverContent>
            <Field>
              <FieldLabel htmlFor="note">Note</FieldLabel>
              <Input id="note" />
            </Field>
            <Button>Add</Button>
          </PopoverContent>
        </Popover>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Actions</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem>Archive</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Select>
          <SelectTrigger aria-label="Region" className="w-40">
            <SelectValue placeholder="Pick a region" />
          </SelectTrigger>
          <SelectContent>
            {["Northeast", "Southeast", "Midwest", "Southwest", "West"].map((region) => (
              <SelectItem key={region} value={region}>
                {region}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="w-48">
          <Combobox items={STATES}>
            <ComboboxInput aria-label="State" placeholder="Select a state" className="w-full" />
            <ComboboxContent>
              <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </div>
    </div>
  ),
}
