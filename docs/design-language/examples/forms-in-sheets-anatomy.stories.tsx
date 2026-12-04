import { useEffect, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Trash2Icon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  SheetForm,
  Textarea,
  useSheetForm,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "aperia-ds5"
import { FormSection } from "../recipes"
import { WithoutDim } from "./anatomy-panel"

// A form in a sheet, open and alone in its frame, drawn in its own frame for an Anatomy drawing (anatomy.tsx, `story`). The
// sheet renders outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Forms in Sheets",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

type Contact = { name: string; email: string; phone: string; notes: string }

const DANA: Contact = {
  name: "Dana Whitfield",
  email: "dana.whitfield@harborfreightpay.com",
  phone: "",
  notes: "",
}

function ContactForm({ onDone }: { onDone: () => void }) {
  const form = useSheetForm(DANA)
  const { draft, set } = form
  return (
    <SheetForm
      form={form}
      onSubmit={onDone}
      pending={false}
      submit="Save Changes"
      start={
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Trash2Icon data-icon="inline-start" />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Delete Contact</AlertDialogTitle>
              <AlertDialogDescription>
                This permanently deletes {DANA.name}.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={onDone}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      }
    >
      <FieldGroup>
        <FormSection title="Details">
          <Field>
            <FieldLabel htmlFor="anatomy-name">Name</FieldLabel>
            <Input
              id="anatomy-name"
              value={draft.name}
              onChange={(event) => set("name", event.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="anatomy-email">Email</FieldLabel>
            <Input
              id="anatomy-email"
              type="email"
              value={draft.email}
              onChange={(event) => set("email", event.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="anatomy-phone">Phone (Optional)</FieldLabel>
            <Input
              id="anatomy-phone"
              type="tel"
              placeholder="(555) 555-0100"
              value={draft.phone}
              onChange={(event) => set("phone", event.target.value)}
            />
          </Field>
        </FormSection>
        <FormSection title="Notes">
          <Field>
            <FieldLabel htmlFor="anatomy-notes">Notes (Optional)</FieldLabel>
            <Textarea
              id="anatomy-notes"
              rows={3}
              placeholder="e.g. Prefers email before calls."
              value={draft.notes}
              onChange={(event) => set("notes", event.target.value)}
            />
          </Field>
        </FormSection>
      </FieldGroup>
    </SheetForm>
  )
}

function EditSheet() {
  const [open, setOpen] = useState(true)
  // The sheet takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
  useEffect(() => {
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 300)
    return () => clearTimeout(release)
  }, [])
  return (
    <div>
      <WithoutDim />
      {/* The frame is wide enough for the sheet's own layout (sm and up); the sheet sits in its middle. */}
      <style>{`[data-slot="sheet-content"] { right: auto !important; left: calc(50% - 12rem) !important; }`}</style>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              <span data-anatomy="2">Edit Contact</span>
            </SheetTitle>
          </SheetHeader>
          <ContactForm onDone={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  )
}

/** The sheet that edits a contact, open, with its Delete at the footer's start. */
export const FormsInSheets: Story = {
  render: () => <EditSheet />,
}
