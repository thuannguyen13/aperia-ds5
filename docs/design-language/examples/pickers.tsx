import { Fragment, useEffect, useState, useTransition } from "react"
import { PlusIcon } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  Field,
  FieldError,
  FieldLabel,
  FormSheet,
  Input,
  InputGroupAddon,
  SheetForm,
  matches,
  useComboboxAnchor,
  useSheet,
  useSheetForm,
  type FormSchema,
} from "aperia-ds5"

// The record pickers of the Pickers page, written as an app writes them, from the library's Combobox, FormSheet and
// SheetForm. The stories in pickers.stories.tsx show them, and their Code tab shows the regions marked here.

// #region data
export type Prospect = {
  id: number
  name: string
  acronym: string
  city: string
  logo?: string
  customer?: boolean
}

// A logo with a transparent ground: it sits on white, so it shows in Dark too.
const logo = (color: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="${color}"/><path d="M20 34h24M32 22v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`
  )

// An app's own colors, fixed by the record's id; plain values here.
const PAIRS = [
  { fill: "oklch(0.93 0.05 190)", text: "oklch(0.42 0.08 190)" },
  { fill: "oklch(0.93 0.05 250)", text: "oklch(0.45 0.12 250)" },
  { fill: "oklch(0.94 0.05 80)", text: "oklch(0.48 0.1 70)" },
  { fill: "oklch(0.93 0.04 320)", text: "oklch(0.45 0.1 320)" },
]
export const colorsOf = (id: number) => PAIRS[id % PAIRS.length]

export const PROSPECTS: Prospect[] = [
  {
    id: 1,
    name: "First National Bank",
    acronym: "FNB",
    city: "Omaha, NE",
    logo: logo("#0f766e"),
  },
  {
    id: 2,
    name: "Harbor Freight Payments",
    acronym: "HFP",
    city: "Chicago, IL",
    customer: true,
  },
  { id: 3, name: "Lakeview Credit Union", acronym: "LCU", city: "Madison, WI" },
  {
    id: 4,
    name: "Summit Merchant Services",
    acronym: "SMS",
    city: "Denver, CO",
    logo: logo("#1d4ed8"),
  },
  {
    id: 5,
    name: "Coastal Commerce Group",
    acronym: "CCG",
    city: "Tampa, FL",
    customer: true,
  },
  {
    id: 6,
    name: "Prairie State Processing",
    acronym: "PSP",
    city: "Springfield, IL",
  },
]
// #endregion

// #region picker
/** A company's picture: its logo, or else its letters. 20px in a row, 16px in the field. */
function Picture({ prospect, small }: { prospect: Prospect; small?: boolean }) {
  return (
    <Avatar
      size="xs"
      shape="square"
      colors={colorsOf(prospect.id)}
      className={small ? "size-4" : undefined}
    >
      {prospect.logo && (
        <AvatarImage src={prospect.logo} className="bg-white object-contain" />
      )}
      <AvatarFallback className={small ? "text-[8px]!" : undefined}>
        {prospect.acronym}
      </AvatarFallback>
    </Avatar>
  )
}

// The Add row is an item of the list, so the keyboard reaches it.
type AddRow = { name: string }
type Row = Prospect | AddRow
const ADD: AddRow = { name: "Add Prospect" }
// By the object itself, so no record's id can be taken for it.
const isAdd = (row: Row | null): row is AddRow => row === ADD

/** One prospect: type to narrow the list. With `onAdd`, the list ends in an Add row, which hands over what was typed. */
export function ProspectPicker({
  id,
  prospects,
  value,
  onChange,
  onAdd,
  invalid,
}: {
  id: string
  prospects: Prospect[]
  value: number | null
  onChange: (id: number | null) => void
  onAdd?: (typed: string) => void
  invalid?: boolean
}) {
  // The list lines up with the whole field, picture included.
  const anchor = useComboboxAnchor()
  const picked = prospects.find((prospect) => prospect.id === value) ?? null
  const [typed, setTyped] = useState("")
  return (
    <Combobox
      items={onAdd ? [...prospects, ADD] : prospects}
      value={picked as Row | null}
      onValueChange={(next: Row | null, details) => {
        if (!isAdd(next)) return onChange(next?.id ?? null)
        // The Add row opens the form and never becomes the value.
        details.cancel()
        onAdd?.(typed)
      }}
      // What was typed, not a picked name filling the field.
      onInputValueChange={(text, details) =>
        setTyped(details.reason === "input-change" ? text.trim() : "")
      }
      itemToStringLabel={(row: Row) => row.name}
      // Case, accents and punctuation aside, as every search; the Add row stays whatever is typed.
      filter={(row: Row, query) =>
        isAdd(row) || matches(row.name, query.trim())
      }
      autoHighlight
    >
      <div ref={anchor} className="w-full">
        <ComboboxInput
          id={id}
          placeholder="Pick a prospect"
          aria-invalid={invalid}
          className="w-full"
        >
          {picked && (
            <InputGroupAddon align="inline-start">
              <Picture prospect={picked} small />
            </InputGroupAddon>
          )}
        </ComboboxInput>
      </div>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(row: Row) =>
            isAdd(row) ? (
              <Fragment key="add">
                <ComboboxSeparator className="first:hidden" />
                <ComboboxItem value={row}>
                  <PlusIcon aria-hidden />
                  {typed ? `Add "${typed}"` : row.name}
                </ComboboxItem>
              </Fragment>
            ) : (
              <ComboboxItem key={row.id} value={row}>
                <Picture prospect={row} />
                <span className="truncate">{row.name}</span>
                <span className="truncate text-muted-foreground">
                  {row.city}
                </span>
                {row.customer && <Badge variant="secondary">Customer</Badge>}
              </ComboboxItem>
            )
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
// #endregion

// #region add
/**
 * The Prospect field with Add: the Add row opens the prospect form in a sheet, over the page or over the sheet the
 * field sits in, with what was typed as the name. A save closes the sheet and picks the new prospect, which shows once
 * the app's refreshed list holds it. Closing the sheet gives focus back to the field.
 */
export function ProspectFieldWithAdd({
  id,
  prospects,
  value,
  onChange,
  save,
  invalid,
}: {
  id: string
  prospects: Prospect[]
  value: number | null
  onChange: (id: number | null) => void
  save: SaveProspect
  invalid?: boolean
}) {
  // What was typed, which the form starts from; each opening is a fresh form.
  const sheet = useSheet("")
  return (
    <>
      <ProspectPicker
        id={id}
        prospects={prospects}
        value={value}
        onChange={onChange}
        onAdd={sheet.show}
        invalid={invalid}
      />
      <FormSheet
        open={sheet.open}
        onOpenChange={sheet.onOpenChange}
        title="Add Prospect"
      >
        <ProspectForm
          key={sheet.key}
          name={sheet.record}
          save={save}
          onSaved={(newId) => {
            sheet.onOpenChange(false)
            onChange(newId)
          }}
        />
      </FormSheet>
    </>
  )
}
// #endregion

// #region form
type NewProspect = { name: string; city: string }
export type SaveProspect = (
  prospect: NewProspect
) => Promise<
  { ok: true; id: number } | { ok: false; error: string; field?: string }
>

const prospectSchema: FormSchema<NewProspect> = {
  safeParse(input) {
    const value = input as NewProspect
    return value.name.trim()
      ? { success: true, data: value }
      : {
          success: false,
          error: {
            issues: [{ path: ["name"], message: "Enter the prospect's name." }],
          },
        }
  },
}

/** The app's one prospect form, the same one its Prospects page adds with: `name` starts the name, `onSaved` gets the id. */
export function ProspectForm({
  name = "",
  save,
  onSaved,
}: {
  name?: string
  save: SaveProspect
  onSaved: (id: number) => void
}) {
  const form = useSheetForm<NewProspect>({ name, city: "" })
  const { draft, set, errors, check } = form
  const [pending, startTransition] = useTransition()

  function submit() {
    const parsed = check(prospectSchema, draft)
    if (!parsed) return
    startTransition(async () => {
      const result = await save(parsed)
      if (result.ok) onSaved(result.id)
      else form.refused(result)
    })
  }

  return (
    <SheetForm
      form={form}
      onSubmit={submit}
      pending={pending}
      submit="Add Prospect"
    >
      <div className="flex flex-col gap-5">
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="prospect-name">Name</FieldLabel>
          <Input
            id="prospect-name"
            autoFocus
            placeholder="e.g. First National Bank"
            value={draft.name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => set("name", event.target.value)}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="prospect-city">City (Optional)</FieldLabel>
          <Input
            id="prospect-city"
            placeholder="e.g. Omaha, NE"
            value={draft.city}
            onChange={(event) => set("city", event.target.value)}
          />
        </Field>
      </div>
    </SheetForm>
  )
}
// #endregion

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * The page's prospects, as an app's server gives them: a save answers with the new id first, and the refreshed list
 * arrives a moment later. A name already listed is refused under the Name field.
 */
export function useProspects() {
  const [prospects, setProspects] = useState(PROSPECTS)
  const [next, setNext] = useState<Prospect | null>(null)
  // The refresh, after the save has answered.
  useEffect(() => {
    if (!next) return
    const timer = setTimeout(() => {
      setProspects((list) => [...list, next])
      setNext(null)
    }, 800)
    return () => clearTimeout(timer)
  }, [next])
  const save: SaveProspect = async ({ name, city }) => {
    await wait(600)
    const trimmed = name.trim()
    if (
      prospects.some(
        (each) => each.name.toLowerCase() === trimmed.toLowerCase()
      )
    )
      return {
        ok: false,
        error: "A prospect with this name already exists.",
        field: "name",
      }
    const id = Math.max(...prospects.map((each) => each.id)) + 1
    const acronym = trimmed
      .split(/\s+/)
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 3)
    setNext({ id, name: trimmed, acronym, city })
    return { ok: true, id }
  }
  return { prospects, save }
}

/** The text of one `#region` of this file, for a story's Code tab. */
export function region(source: string, name: string) {
  const start = source.indexOf(`// #region ${name}\n`)
  const end = source.indexOf("// #endregion", start)
  return source.slice(start + `// #region ${name}\n`.length, end).trim()
}
