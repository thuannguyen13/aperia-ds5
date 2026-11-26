import { useEffect, useId, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Avatar,
  AvatarFallback,
  Button,
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FormSheet,
  Input,
  ReasonTooltip,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SheetForm,
  matches,
  useComboboxAnchor,
  useSheet,
  useSheetForm,
  type FormSchema,
} from "aperia-ds5"
import source from "./pickers.tsx?raw"
import {
  ProspectFieldWithAdd,
  ProspectPicker,
  colorsOf,
  region,
  useProspects,
} from "./pickers"

// The pickers an app writes from Combobox, Select and Field, on the Code tab of Pickers (site.ts). Hidden from the
// sidebar.

const meta: Meta<typeof ProspectPicker> = {
  title: "Design Language/Examples/Pickers",
  component: ProspectPicker,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "Record pickers and short lists written from Combobox, Select, and Field.",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ProspectPicker>

/** A field of one record, with its picture, name, city, and badge in each row. */
export const OneRecord: Story = {
  parameters: { docs: { source: { code: region(source, "picker") } } },
  render: function Render() {
    const [value, setValue] = useState<number | null>(1)
    return (
      <Field className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="example-prospect">Prospect</FieldLabel>
        <ProspectPicker
          id="example-prospect"
          prospects={useProspects().prospects}
          value={value}
          onChange={setValue}
        />
      </Field>
    )
  },
}

type Product = { id: number; name: string; letters: string; kept?: string }

const PRODUCTS: Product[] = [
  {
    id: 21,
    name: "Ask Nanci",
    letters: "AN",
    kept: "This item is in use and cannot be removed.",
  },
  { id: 22, name: "Merchant Portal", letters: "MP" },
  { id: 23, name: "Chargeback Shield", letters: "CS" },
  { id: 24, name: "Payout Insights", letters: "PI" },
  { id: 25, name: "Risk Monitor", letters: "RM" },
]

/** Several records as chips, where a chip that cannot be removed says why on hover. */
export const SeveralRecords: Story = {
  render: function Render() {
    const [value, setValue] = useState<Product[]>([PRODUCTS[0], PRODUCTS[2]])
    const anchor = useComboboxAnchor()
    return (
      <Field className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="example-products">Products</FieldLabel>
        <Combobox
          multiple
          items={PRODUCTS}
          value={value}
          // A kept product stays, whichever way the field tried to take it off.
          onValueChange={(next: Product[]) =>
            setValue([
              ...next,
              ...value.filter((each) => each.kept && !next.includes(each)),
            ])
          }
          itemToStringLabel={(product: Product) => product.name}
          filter={(product: Product, query) =>
            matches(product.name, query.trim())
          }
          autoHighlight
        >
          <ComboboxChips ref={anchor} className="w-full">
            <ComboboxValue>
              {(chips: Product[]) => (
                <>
                  {chips.map((product) => (
                    <ComboboxChip
                      key={product.id}
                      className="pl-0.5"
                      showRemove={!product.kept}
                    >
                      <ReasonTooltip reason={product.kept}>
                        <Avatar
                          size="xs"
                          shape="square"
                          colors={colorsOf(product.id)}
                          className="size-4"
                        >
                          <AvatarFallback className="text-[8px]!">
                            {product.letters}
                          </AvatarFallback>
                        </Avatar>
                        {product.name}
                      </ReasonTooltip>
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    id="example-products"
                    placeholder={
                      chips.length === 0 ? "Pick products" : undefined
                    }
                  />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
            <ComboboxList>
              {(product: Product) => (
                <ComboboxItem key={product.id} value={product}>
                  <Avatar
                    size="xs"
                    shape="square"
                    colors={colorsOf(product.id)}
                  >
                    <AvatarFallback>{product.letters}</AvatarFallback>
                  </Avatar>
                  {product.name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    )
  },
}

const STAGES = [
  { id: "lead", name: "Lead" },
  { id: "qualified", name: "Qualified" },
  { id: "proposal", name: "Proposal" },
  {
    id: "won",
    name: "Won",
    reason: "Add a signed contract before marking the deal won.",
  },
]

/** A short fixed list in a labeled field, with an option that says why it cannot be picked. */
export const ShortList: Story = {
  render: function Render() {
    const [stage, setStage] = useState("")
    const [error, setError] = useState<string>()
    return (
      <Field data-invalid={Boolean(error)} className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="example-stage">Stage</FieldLabel>
        <Select
          value={stage}
          onValueChange={(next) => {
            setStage(next)
            setError(undefined)
          }}
        >
          <SelectTrigger
            id="example-stage"
            className="w-full"
            aria-invalid={Boolean(error)}
            onBlur={() => setError(stage ? undefined : "Pick a stage.")}
          >
            <SelectValue placeholder="Pick a stage" />
          </SelectTrigger>
          <SelectContent position="popper">
            {STAGES.map((each) => (
              <SelectItem
                key={each.id}
                value={each.id}
                disabled={Boolean(each.reason)}
              >
                <ReasonTooltip reason={each.reason}>{each.name}</ReasonTooltip>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>{error}</FieldError>
      </Field>
    )
  },
}

/** A picker that waits on another pick, with the reason in the line under it. */
export const DisabledWithReason: Story = {
  name: "Disabled With a Reason",
  render: function Render() {
    const reasonId = useId()
    return (
      <Field className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="example-contact">Contact</FieldLabel>
        <Combobox items={[]} disabled>
          <ComboboxInput
            id="example-contact"
            placeholder="Pick a contact"
            disabled
            aria-describedby={reasonId}
            className="w-full"
          />
        </Combobox>
        <FieldDescription id={reasonId}>
          Pick a prospect first.
        </FieldDescription>
      </Field>
    )
  },
}

/** Type a name that is not listed, then pick its Add row. */
export const AddFromPicker: Story = {
  name: "Add From the Picker",
  parameters: { docs: { source: { code: region(source, "add") } } },
  render: function Render() {
    const { prospects, save } = useProspects()
    const [value, setValue] = useState<number | null>(null)
    return (
      <Field className="w-[28rem] max-w-full">
        <FieldLabel htmlFor="example-prospect-add">Prospect</FieldLabel>
        <ProspectFieldWithAdd
          id="example-prospect-add"
          prospects={prospects}
          value={value}
          onChange={setValue}
          save={save}
        />
      </Field>
    )
  },
}

type Opportunity = { name: string; prospect: number | null }

const opportunitySchema: FormSchema<Opportunity> = {
  safeParse(input) {
    const value = input as Opportunity
    const issues = [
      ...(value.name.trim()
        ? []
        : [{ path: ["name"], message: "Enter a name." }]),
      ...(value.prospect === null
        ? [{ path: ["prospect"], message: "Pick a prospect." }]
        : []),
    ]
    return issues.length > 0
      ? { success: false, error: { issues } }
      : { success: true, data: value }
  },
}

/** The same field in an Add Opportunity sheet, where Add Prospect opens a second sheet over the first. */
export const AddInSheet: Story = {
  parameters: { docs: { story: { inline: false, height: "560px" } } },
  render: function Render() {
    const { prospects, save } = useProspects()
    const sheet = useSheet(null)
    const form = useSheetForm<Opportunity>({
      name: "",
      prospect: null,
    })
    const { draft, set, errors } = form
    // Open on load, so the story shows the sheet.
    useEffect(() => sheet.show(null), [])
    function submit() {
      if (form.check(opportunitySchema, draft)) sheet.onOpenChange(false)
    }
    return (
      <>
        <Button variant="outline" onClick={() => sheet.show(null)}>
          Add Opportunity
        </Button>
        <FormSheet
          open={sheet.open}
          onOpenChange={sheet.onOpenChange}
          title="Add Opportunity"
        >
          <SheetForm
            form={form}
            onSubmit={submit}
            pending={false}
            submit="Add Opportunity"
          >
            <div className="flex flex-col gap-5">
              <Field data-invalid={Boolean(errors.name)}>
                <FieldLabel htmlFor="opportunity-name">Name</FieldLabel>
                <Input
                  id="opportunity-name"
                  value={draft.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(event) => set("name", event.target.value)}
                />
                <FieldError>{errors.name}</FieldError>
              </Field>
              <Field data-invalid={Boolean(errors.prospect)}>
                <FieldLabel htmlFor="opportunity-prospect">Prospect</FieldLabel>
                <ProspectFieldWithAdd
                  id="opportunity-prospect"
                  prospects={prospects}
                  value={draft.prospect}
                  onChange={(id) => set("prospect", id)}
                  save={save}
                  invalid={Boolean(errors.prospect)}
                />
                <FieldError>{errors.prospect}</FieldError>
              </Field>
            </div>
          </SheetForm>
        </FormSheet>
      </>
    )
  },
}
