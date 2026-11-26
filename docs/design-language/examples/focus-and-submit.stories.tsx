import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { PlusIcon } from "lucide-react"
import {
  Button,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  Field,
  FieldLabel,
  FormSheet,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SheetForm,
  useSheet,
  useSheetForm,
} from "aperia-ds5"

// Cases that sit between components: where focus returns after a sheet opened from a popup that closes, and which form
// a submit belongs to when forms sit inside one another through portals. Hidden from the sidebar; Playwright drives
// them (focus return, SheetForm's submit).

const meta: Meta = {
  title: "Design Language/Examples/Focus and Submit",
  tags: ["!dev", "!autodocs"],
}

export default meta
type Story = StoryObj

/** A sheet with one field; closing it returns focus to whatever opened it. */
function NoteSheet({ sheet }: { sheet: ReturnType<typeof useSheet<string>> }) {
  const form = useSheetForm({ note: sheet.record })
  return (
    <FormSheet
      open={sheet.open}
      onOpenChange={sheet.onOpenChange}
      title={sheet.record}
    >
      <SheetForm
        form={form}
        onSubmit={() => sheet.onOpenChange(false)}
        pending={false}
        submit="Save"
      >
        <Field>
          <FieldLabel htmlFor="note">Note</FieldLabel>
          <Input
            id="note"
            value={form.draft.note}
            onChange={(event) => form.set("note", event.target.value)}
          />
        </Field>
      </SheetForm>
    </FormSheet>
  )
}

/** A command that opens a sheet: the palette closes, and the sheet returns focus to the Search button. */
export const CommandOpensSheet: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    const sheet = useSheet("")
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="Search prospects" />
            <CommandList>
              <CommandEmpty>Nothing matches.</CommandEmpty>
              {["Harbor Freight Payments", "Lakeview Credit Union"].map(
                (name) => (
                  <CommandItem
                    key={name}
                    onSelect={() => {
                      setOpen(false)
                      sheet.show(name)
                    }}
                  >
                    {name}
                  </CommandItem>
                )
              )}
            </CommandList>
          </Command>
        </CommandDialog>
        <NoteSheet key={sheet.key} sheet={sheet} />
      </>
    )
  },
}

type Row = { name: string }
const ADD: Row = { name: "Add Prospect" }
const ROWS: Row[] = [{ name: "Harbor Freight Payments" }, ADD]

/** A picker whose search sits in its popup, with an Add row: the sheet returns focus to the picker's button. */
export const TriggerPickerAdds: Story = {
  render: function Render() {
    const [value, setValue] = useState<Row | null>(null)
    const [open, setOpen] = useState(false)
    const sheet = useSheet("")
    return (
      <>
        <Combobox
          items={ROWS}
          open={open}
          onOpenChange={setOpen}
          value={value}
          onValueChange={(next: Row | null, details) => {
            if (next !== ADD) return setValue(next)
            details.cancel()
            setOpen(false)
            sheet.show("Add Prospect")
          }}
          itemToStringLabel={(row: Row) => row.name}
          autoHighlight
        >
          <ComboboxTrigger
            render={
              <Button variant="outline" className="w-64 justify-between" />
            }
          >
            <ComboboxValue placeholder="Pick a prospect" />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search" showTrigger={false} />
            <ComboboxList>
              {(row: Row) => (
                <ComboboxItem key={row.name} value={row}>
                  {row === ADD && <PlusIcon aria-hidden />}
                  {row.name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <NoteSheet key={sheet.key} sheet={sheet} />
      </>
    )
  },
}

/**
 * A plain form in a popover inside a sheet's form. Its submit adds a tag and never saves the sheet; its Tag is
 * required, and a button outside it submits it through the form attribute.
 */
export const FormInsideSheetForm: Story = {
  render: function Render() {
    const sheet = useSheet("Edit Prospect")
    const [saves, setSaves] = useState(0)
    const [tags, setTags] = useState<string[]>([])
    const form = useSheetForm({})
    return (
      <>
        <Button variant="outline" onClick={() => sheet.show("Edit Prospect")}>
          Edit Prospect
        </Button>
        <p>
          Sheet saves: <output id="saves">{saves}</output>. Tags:{" "}
          <output id="tags">{tags.join(", ")}</output>
        </p>
        <FormSheet
          open={sheet.open}
          onOpenChange={sheet.onOpenChange}
          title="Edit Prospect"
        >
          <SheetForm
            form={form}
            onSubmit={() => setSaves((count) => count + 1)}
            pending={false}
            submit="Save Changes"
          >
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Add Tag</Button>
              </PopoverTrigger>
              <PopoverContent>
                <form
                  id="tag-form"
                  className="flex flex-col gap-2"
                  onSubmit={(event) => {
                    event.preventDefault()
                    const data = new FormData(event.currentTarget)
                    setTags((list) => [...list, String(data.get("tag"))])
                  }}
                >
                  <Input name="tag" id="tag" required aria-label="Tag" />
                  <Button type="submit">Add</Button>
                </form>
                <Button type="submit" form="tag-form" variant="ghost">
                  Add From Outside
                </Button>
              </PopoverContent>
            </Popover>
          </SheetForm>
        </FormSheet>
      </>
    )
  },
}
