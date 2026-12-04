import { useEffect, useRef, useTransition } from "react"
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
} from "../alert-dialog/alert-dialog"
import { IN_USE_DELETE } from "../app-shell/record-actions"
import { Button } from "../button/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../field/field"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import { SheetForm } from "./sheet-form"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../sheet/sheet"
import { useSheet } from "./use-sheet"
import { useSheetForm, type FormSchema } from "./use-sheet-form"

/** One titled part of a long form, with a line above it, as wide as its fields. The first part has no line. */
function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="border-t pt-5 first:border-t-0 first:pt-0">
      <FieldSet>
        <FieldLegend variant="legend" className="mb-4 font-semibold">
          {title}
        </FieldLegend>
        {description && (
          <FieldDescription className="-mt-3">{description}</FieldDescription>
        )}
        <FieldGroup>{children}</FieldGroup>
      </FieldSet>
    </div>
  )
}

type Contact = { name: string; email: string; phone: string; notes: string }

const EMPTY: Contact = { name: "", email: "", phone: "", notes: "" }
const DANA: Contact = {
  name: "Dana Whitfield",
  email: "dana.whitfield@harborfreightpay.com",
  phone: "(312) 555-0148",
  notes: "Decides on processing. Prefers email before calls.",
}

// An app checks with zod; any schema with safeParse fits, so the story writes a small one by hand.
const contactSchema: FormSchema<Contact> = {
  safeParse(input) {
    const value = input as Contact
    const issues: { path: PropertyKey[]; message: string }[] = []
    if (!value.name.trim())
      issues.push({ path: ["name"], message: "Enter the contact's name." })
    if (!/^\S+@\S+\.\S+$/.test(value.email))
      issues.push({ path: ["email"], message: "Enter a valid email address." })
    return issues.length > 0
      ? { success: false, error: { issues } }
      : { success: true, data: value }
  },
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** What the app's server action returns: ok, or a refusal naming a field or not. */
type Result = { ok: true } | { ok: false; error: string; field?: string }

/**
 * The contact form as an app writes it: `useSheetForm` for the draft and messages, `SheetForm` for the body and
 * footer. `save` stands in for the server action.
 */
function ContactForm({
  contact,
  save,
  onDone,
  pending: held = false,
  readOnly = false,
  deleteReason,
  remove,
  submitOnMount = false,
}: {
  contact: Contact | null
  save: (contact: Contact) => Promise<Result>
  onDone: () => void
  pending?: boolean
  readOnly?: boolean
  deleteReason?: string
  /** Stands in for the app's delete action. Without it, the delete goes through at once. */
  remove?: () => Promise<void>
  submitOnMount?: boolean
}) {
  const form = useSheetForm(contact ?? EMPTY)
  const { draft, set, errors, check } = form
  const [saving, startTransition] = useTransition()
  const pending = held || saving

  function submit() {
    const parsed = check(contactSchema, draft)
    if (!parsed) return
    startTransition(async () => {
      const result = await save(parsed)
      if (result.ok) onDone()
      else form.refused(result)
    })
  }

  // Shows the messages a save with nothing typed gets, for the story.
  useEffect(() => {
    if (submitOnMount) submit()
  }, [])

  return (
    <SheetForm
      form={form}
      onSubmit={submit}
      pending={pending}
      submit={contact ? "Save Changes" : "Add Contact"}
      readOnly={readOnly}
      start={
        contact &&
        !readOnly && (
          // The record's Delete and the confirmation it asks first, which opens over the sheet.
          <AlertDialog>
            <ReasonTooltip reason={deleteReason}>
              <AlertDialogTrigger asChild>
                {/* SheetForm disables it while the save runs. */}
                <Button variant="destructive" disabled={Boolean(deleteReason)}>
                  <Trash2Icon data-icon="inline-start" />
                  Delete
                </Button>
              </AlertDialogTrigger>
            </ReasonTooltip>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirm Delete Contact</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently deletes {contact.name}.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={remove ? () => remove().then(onDone) : onDone}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )
      }
    >
      {/* The group spaces the sections, as it spaces fields. */}
      <FieldGroup>
        <FormSection title="Details">
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor="contact-name">Name</FieldLabel>
            <Input
              id="contact-name"
              autoFocus
              placeholder="e.g. Dana Whitfield"
              value={draft.name}
              aria-invalid={Boolean(errors.name)}
              onChange={(event) => set("name", event.target.value)}
            />
            <FieldError>{errors.name}</FieldError>
          </Field>
          <Field data-invalid={Boolean(errors.email)}>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input
              id="contact-email"
              type="email"
              placeholder="name@example.com"
              value={draft.email}
              aria-invalid={Boolean(errors.email)}
              onChange={(event) => set("email", event.target.value)}
            />
            <FieldError>{errors.email}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="contact-phone">Phone (Optional)</FieldLabel>
            <Input
              id="contact-phone"
              type="tel"
              placeholder="(555) 555-0100"
              value={draft.phone}
              onChange={(event) => set("phone", event.target.value)}
            />
          </Field>
        </FormSection>
        <FormSection title="Notes">
          <Field>
            <FieldLabel htmlFor="contact-notes">Notes (Optional)</FieldLabel>
            <Textarea
              id="contact-notes"
              rows={4}
              placeholder="e.g. Decides on processing."
              value={draft.notes}
              onChange={(event) => set("notes", event.target.value)}
            />
          </Field>
        </FormSection>
      </FieldGroup>
    </SheetForm>
  )
}

/** The page's Add Contact button and the sheet it opens, keyed per opening by `useSheet`. */
function ContactSheet({
  contact = null,
  save = async () => {
    await wait(1200)
    return { ok: true }
  },
  ...rest
}: {
  contact?: Contact | null
  save?: (contact: Contact) => Promise<Result>
  pending?: boolean
  readOnly?: boolean
  deleteReason?: string
  remove?: () => Promise<void>
  submitOnMount?: boolean
}) {
  const sheet = useSheet<Contact | null>(contact)
  // Open on load, so the story shows the sheet.
  useEffect(() => {
    sheet.show(contact)
  }, [])
  return (
    <>
      <Button variant="outline" onClick={() => sheet.show(contact)}>
        {contact ? "Edit Contact" : "Add Contact"}
      </Button>
      <Sheet open={sheet.open} onOpenChange={sheet.onOpenChange}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              {sheet.record ? "Edit Contact" : "Add Contact"}
            </SheetTitle>
          </SheetHeader>
          <ContactForm
            key={sheet.key}
            contact={sheet.record}
            save={save}
            onDone={() => sheet.onOpenChange(false)}
            {...rest}
          />
        </SheetContent>
      </Sheet>
    </>
  )
}

/** The parts of a form sheet, as every form writes them. */
function SheetFormUsage() {
  const sheet = useSheet<Contact | null>(null)
  const form = useSheetForm(EMPTY)
  return (
    <Sheet open={sheet.open} onOpenChange={sheet.onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add Contact</SheetTitle>
        </SheetHeader>
        <SheetForm
          form={form}
          onSubmit={() => {}}
          pending={false}
          submit="Add Contact"
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="contact-name">Name</FieldLabel>
              <Input
                id="contact-name"
                value={form.draft.name}
                onChange={(event) => form.set("name", event.target.value)}
              />
            </Field>
          </FieldGroup>
        </SheetForm>
      </SheetContent>
    </Sheet>
  )
}

const meta: Meta<typeof SheetForm> = {
  title: "Pattern Components/SheetForm",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: SheetForm,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: {
      story: { inline: false, height: "640px" },
      usage: SheetFormUsage,
    },
  },
}

export default meta
type Story = StoryObj<typeof SheetForm>

/** Add a contact. Type a name, then press Escape: the sheet asks before discarding it. */
export const AddContact: Story = {
  render: () => <ContactSheet />,
}

/** Save with nothing typed: each message sits under its field, and focus moves to the first. */
export const FieldErrors: Story = {
  render: () => <ContactSheet submitOnMount />,
}

/** The server refuses the save: the message sits under the field it names, and the sheet keeps what was typed. */
export const RefusedByServer: Story = {
  render: () => (
    <ContactSheet
      contact={DANA}
      save={async () => {
        await wait(800)
        return {
          ok: false,
          error: "A contact with this email already exists.",
          field: "email",
        }
      }}
    />
  ),
}

/** A refusal no field shows sits above the buttons. Press Save Changes. */
export const RefusedAboveButtons: Story = {
  render: () => (
    <ContactSheet
      contact={DANA}
      save={async () => {
        await wait(800)
        return {
          ok: false,
          error:
            "This prospect was changed by someone else. Close the sheet and open it again.",
        }
      }}
    />
  ),
}

/** While the save runs: the fields are disabled and the save shows a spinner beside its label. */
export const Saving: Story = {
  render: () => <ContactSheet contact={DANA} pending />,
}

/** An existing record: its Delete sits at the footer's start and asks first. */
export const EditWithDelete: Story = {
  render: () => <ContactSheet contact={DANA} />,
}

/** A delete that fails once, so the confirmation shows its error and stays open until pressed again. */
export const DeleteFailsOnce: Story = {
  render: function Render() {
    const tries = useRef(0)
    return (
      <ContactSheet
        contact={DANA}
        remove={async () => {
          await wait(800)
          tries.current += 1
          if (tries.current === 1) throw new Error("Server error")
        }}
      />
    )
  },
}

/** A record in use: Delete stays focusable and says why on hover or focus. */
export const DeleteBlocked: Story = {
  render: () => <ContactSheet contact={DANA} deleteReason={IN_USE_DELETE} />,
}

/** For someone who may not change it: the fields are disabled, and the footer holds Close. */
export const ReadOnly: Story = {
  render: () => <ContactSheet contact={DANA} readOnly />,
}
