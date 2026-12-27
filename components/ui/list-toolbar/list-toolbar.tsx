"use client"

import * as React from "react"
import { useId, useState } from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterIcon,
  PlusIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { DatePicker } from "../date-picker/date-picker"
import {
  Empty,
  EmptyDescription,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../empty/empty"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../field/field"
import { IconButton } from "../icon-button/icon-button"
import { Item } from "../item/item"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../input-group/input-group"
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../sheet/sheet"
import { SortControl } from "../sort-control/sort-control"
import { Switch } from "../switch/switch"
import { OwnBodyContext } from "@/components/ui/sheet/own-body"
import { SheetBar } from "@/components/ui/sheet/sheet-bar"
import { cn } from "@/lib/utils"
import { FilterBuilder } from "./filter-builder"
import { FilterValueEditor } from "./filter-value"
import {
  describeRule,
  describeValues,
  isComplete,
  newRule,
  operatorsOf,
  ruleId,
  ruleOn,
  takesNoValue,
  withIds,
  withOperator,
  withRule,
  type FilterChoice,
  type FilterField,
  type FilterOperator,
  type FilterRule,
} from "./filters"

// A dropdown's choice that narrows nothing: Radix needs a real value for every option, and no choice's value is this.
const ALL = "__all__"

/** The list's filters: what it can filter by, those on, and which form the toolbar shows them in. */
export type ListFilters = {
  fields: readonly FilterField[]
  value: FilterRule[]
  onChange: (rules: FilterRule[]) => void
  /**
   * `advanced` (the default): one Filter button that counts the filters on and opens them in a popover as rows of
   * Column, Operator and Value, where a row's column can change in place. `simple`: every field is a fixed control on
   * the row, one click to pick, for a list with four filters or fewer. An enum is a select of one choice, a boolean a
   * switch, and a day a date picker of a span of days. Text, number and amount fields need advanced filters.
   */
  form?: "advanced" | "simple"
}

// Aperia: the toolbar takes its props or its parts (docs/guidelines/components.md#principles, principle 4). "props" marks what the app
// passes in a toolbar built from props, where a part would set a piece twice; "parts" marks the parts themselves.
const ToolbarMode = React.createContext<"props" | "parts" | null>(null)

// Aperia: where a part renders. The toolbar renders its parts once for the wide row and, below sm, once for each of
// the phone's two rows, so each row's markup is in the order users see it: "top" holds the search, Filter and Sort,
// "bottom" the app's controls and the actions. Each part renders its form for the place, or nothing.
type Place = "wide" | "top" | "bottom"
const ToolbarPlace = React.createContext<Place>("wide")

function usePart(name: string) {
  const place = React.use(ToolbarPlace)
  const mode = React.use(ToolbarMode)
  if (!mode) throw new Error(`${name} must be inside a ListToolbar.`)
  if (mode === "props")
    throw new Error(
      `ListToolbar takes its props or its parts, not both: ${name} sits in a toolbar given search, filters, sort or actions. Move every prop into its part.`
    )
  return place
}

/**
 * A list's one toolbar: its search and filters on the left; the app's own controls, Sort and the list's actions (such
 * as Import or Add Prospect) on the right. Every list page has this one, above its list, as a section of the page. It
 * holds only what changes or adds to the list: what picks a list's scope, such as a report date, is the app's own,
 * outside it. The list's count is under the list, with its pages (`ListPager`).
 *
 * Write it with its props, where `children` is a slot for the app's own control before Sort; or with its parts as
 * children: `ListToolbarSearch`, `ListToolbarFilters` (or the app's own filter), and `ListToolbarEnd` holding the app's
 * controls, `ListToolbarSort` and `ListToolbarActions`. One or the other, never both.
 *
 * Filters come in two forms on one model (`FilterField`, `FilterRule`), so either form, the phone's sheet and Clear All
 * work the same. Advanced filters, the default, are one Filter button that opens a popover where each filter on is a
 * row of Column, Operator and Value, added from Add Filter. Simple filters (`form: "simple"`), for a list with four
 * filters or fewer, are fixed controls on the toolbar. Apply them with `filterRows`, or send them to the server.
 *
 * On a phone the first row is the search, then Filter (counting those on) and Sort as icon buttons; the app's controls
 * and the actions take the row under it, when the list has any. The filters are set in a sheet from the bottom that
 * opens on one line per filter, and a tap opens that filter alone.
 *
 * The wide row and the phone's rows are each in the markup, all but one hidden by CSS, so the server renders the right
 * one with no flash and each is read in the order it shows: a control the app passes in renders in each, so it keeps
 * its state with the list (controlled), not in itself.
 */
export function ListToolbar({
  search,
  filters,
  sort,
  actions,
  shown,
  total,
  className,
  children,
}: {
  /** `ListToolbarSearch`: the list's search. It finds rows in this list only, and its placeholder names what it searches. */
  search?: ListSearch
  /**
   * `ListToolbarFilters`: the list's filters. `form` is `advanced` (the default), one Filter button that opens a
   * popover, or `simple`, fixed controls on the row for enum, boolean, and day fields. A field's type sets its
   * operators, such as `contains` for text, `gte` for numbers and amounts, `is_not` for choices, and `between` for days.
   * `OPERATORS` holds the label users see for each.
   */
  filters?: ListFilters
  /**
   * Rows the search and filters leave. No longer shown: the phone's filter sheet has no count line.
   * @deprecated Kept so apps that pass it still compile.
   */
  shown?: number
  /**
   * Rows in all. No longer shown, as `shown`.
   * @deprecated Kept so apps that pass it still compile.
   */
  total?: number
  /** `ListToolbarSort`: what the list sorts by, from the list's own order, and which way (`SortControl`). */
  sort?: React.ComponentProps<typeof SortControl>
  /** `ListToolbarActions`: the list's own actions, such as Import or Add Prospect, at the end with the primary last. */
  actions?: React.ReactNode
  /** Merged into the toolbar's own classes. */
  className?: string
  /**
   * With the props, a slot for the app's own control, which sits before Sort and the actions. Without them, the
   * toolbar's parts. Text beside a part goes in an element such as a `span`: bare text shows on both of a phone's rows.
   */
  children?: React.ReactNode
}) {
  const shortcut = [search, filters, sort, actions, shown, total].some(
    (value) => value !== undefined
  )
  const content = shortcut ? (
    <>
      {search && <ListToolbarSearch {...search} />}
      {filters && <ListToolbarFilters {...filters} />}
      {(children || sort || actions) && (
        <ListToolbarEnd>
          <ToolbarMode value="props">{children}</ToolbarMode>
          {sort && <ListToolbarSort {...sort} />}
          {actions && <ListToolbarActions>{actions}</ListToolbarActions>}
        </ListToolbarEnd>
      )}
    </>
  ) : (
    children
  )
  return (
    <ToolbarMode value="parts">
      <div
        data-slot="list-toolbar"
        className={cn(
          "flex shrink-0 flex-wrap items-center gap-3 max-sm:hidden",
          className
        )}
      >
        <ToolbarPlace value="wide">{content}</ToolbarPlace>
      </div>
      <div
        data-slot="list-toolbar"
        // The first line is as wide as the toolbar, so the rest needs the wrap, whatever `className` sets for the wide row.
        className={cn(
          "flex shrink-0 items-center gap-2 sm:hidden",
          className,
          "flex-wrap"
        )}
      >
        {/* The first line, shown when it holds the search, Filter or Sort (`data-top-row`), at any depth. Everything else
            shows on the lines under it, so here it is hidden, unless it is an element of the app's own that holds one
            of them. The margin takes back the wrap's gap, so an element left with nothing to show, which is 0 wide, fits
            at the end of this line and starts none of its own. */}
        <div className="-me-2 hidden w-full items-center gap-2 has-data-top-row:flex [&_:not([data-top-row],[data-top-row]_*,:has([data-top-row]))]:hidden [&_:has([data-slot=list-toolbar-search])]:flex-1 [&>*_[data-slot=list-toolbar-search]]:flex-1">
          <ToolbarPlace value="top">{content}</ToolbarPlace>
        </div>
        {/* The lines under it: everything else, straight in the toolbar's own wrap, so with nothing to show there is no
            line and no gap. For the same reason an element of the app's own gives up its box where it holds only parts
            of the first line, which each leave a mark here (SHOWN_ABOVE). One that holds a control too keeps it, and so
            does one whose classes hide it at some width, so the app's own class decides; with nothing in it but marks,
            that one is hidden here. */}
        <div className="contents [&_:has([data-shown-above]):not(:has(a,button,input:not([type=hidden]),select,textarea),[class~=hidden],[class*=':hidden'])]:contents [&_:has([data-shown-above]):not(:has(:not([data-shown-above],[type=hidden])))]:hidden">
          <ToolbarPlace value="bottom">{content}</ToolbarPlace>
        </div>
      </div>
    </ToolbarMode>
  )
}

/** What a part of the phone's first line renders under it, so the CSS there finds the elements around it. */
const SHOWN_ABOVE = <span hidden data-shown-above />

/** The list's search: what it searches, and its value. */
export type ListSearch = {
  placeholder: string
  value: string
  onChange: (value: string) => void
}

/** The list's search. It finds rows in this list only, and its placeholder names what it searches. */
export function ListToolbarSearch({
  placeholder,
  value,
  onChange,
  className,
}: ListSearch & { className?: string }) {
  const place = usePart("ListToolbarSearch")
  if (place === "bottom") return SHOWN_ABOVE
  return (
    // On the row it gives up width before a filter wraps to a second line; on a phone it takes the room the icons leave.
    <InputGroup
      data-slot="list-toolbar-search"
      data-top-row={place === "top" || undefined}
      className={cn("w-full sm:max-w-64 sm:min-w-40 sm:flex-1", className)}
    >
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        data-list-search=""
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </InputGroup>
  )
}

/**
 * The list's filters: on the row, one Filter button that opens a popover (advanced) or fixed controls (`form:
 * "simple"`); on a phone, a Filter icon button that counts the filters on and opens them in a sheet from the bottom.
 * An app with its own filter writes it here instead, following Filters' guidance.
 */
export function ListToolbarFilters(filters: ListFilters) {
  const place = usePart("ListToolbarFilters")
  const [open, setOpen] = useState(false)
  // The sheet shows its list of filters, or one step: "add" (pick a column), a rule's id (advanced filters), or a
  // field's id (simple filters).
  const [step, setStep] = useState<string | null>(null)
  const fields = filters.fields
  // The list's filters, which the wide row changes at once.
  const live = filters.value
  const form = filters.form ?? "advanced"
  const fieldOf = (rule: FilterRule) =>
    fields.find((field) => field.id === rule.field)
  // A rule on a field the list no longer offers is left alone, not shown.
  const on = live.filter((rule) => fieldOf(rule)).filter(isComplete)
  // Simple filters on the wide row hold one filter per column, so they change by column.
  const changeLive = (field: string, rule: FilterRule | null) =>
    filters.onChange(withRule(live, field, rule))

  // Aperia: the phone's sheet works on a draft of the filters, taken when it opens. Apply Filters gives it to the list
  // and closes; closing any other way drops it, and the list keeps its filters.
  const [draft, setDraft] = useState<FilterRule[]>([])
  const rules = draft
  const change = (field: string, rule: FilterRule | null) =>
    setDraft(withRule(draft, field, rule))
  // The sheet's advanced filters may hold several per column, so they change by id. The draft has its ids already.
  const rows = withIds(draft)
  const changeRow = (id: string | undefined, rule: FilterRule | null) =>
    setDraft(
      rule
        ? rows.map((each) => (each.id === id ? rule : each))
        : rows.filter((each) => each.id !== id)
    )
  const shownRules = rules.filter((rule) => fieldOf(rule))
  const shownRows = rows.filter((rule) => fieldOf(rule))
  const clearAll = () => setDraft([])
  const stepRule =
    form === "advanced" ? shownRows.find((rule) => rule.id === step) : undefined
  const stepField =
    form === "simple" ? fields.find((field) => field.id === step) : undefined

  if (place === "bottom") return SHOWN_ABOVE
  if (place === "wide")
    return (
      // The Filter button or the fixed controls, on the row. Aperia: `contents`, so fixed controls wrap one by one with
      // the rest of the row.
      <div data-slot="list-toolbar-filters" className="contents">
        {form === "simple" ? (
          fields.map((field) => (
            <FilterDropdown
              key={field.id}
              field={field}
              rule={ruleOn(live, field.id)}
              onChange={(rule) => changeLive(field.id, rule)}
            />
          ))
        ) : (
          <FilterBuilder
            fields={fields}
            rules={live}
            onRulesChange={filters.onChange}
          />
        )}
      </div>
    )
  return (
    <>
      {/* A phone: Filter as an icon button. Aperia: no chips for the filters that are on; Filter's count badge says how
          many, and the sheet lists and clears them. */}
      <div data-slot="list-toolbar-filters" data-top-row className="flex">
        {fields.length > 0 && (
          <IconButton
            label={on.length > 0 ? `Filter, ${on.length} on` : "Filter"}
            variant="outline"
            size="icon"
            className="relative shrink-0"
            onClick={() => {
              setDraft(withIds(live))
              setStep(null)
              setOpen(true)
            }}
          >
            <FilterIcon />
            {on.length > 0 && (
              // Aperia: the library's Badge, pinned to the button's corner.
              <Badge
                aria-hidden
                className="absolute -top-1.5 -right-1.5 tabular-nums"
              >
                {on.length}
              </Badge>
            )}
          </IconButton>
        )}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        {/* Aperia: the steps below lay out their own scrolling body, so the sheet adds none. */}
        <OwnBodyContext value={true}>
          <SheetContent side="bottom" className="gap-0">
            {/* Aperia: the header holds the title and close; Clear All and Apply Filters sit in the fixed footer. */}
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div
              data-sheet-body=""
              className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4"
            >
              {step === "add" ? (
                <FilterStep
                  title="Add Filter"
                  onBack={() => setStep(null)}
                  list
                >
                  <RowList>
                    {/* Aperia: the column's name alone, as in the desktop builder's Column select. */}
                    {fields.map((field) => (
                      <StepRow
                        key={field.id}
                        onClick={() => {
                          const rule = { ...newRule(field), id: ruleId() }
                          setDraft([...rows, rule])
                          setStep(rule.id)
                        }}
                      >
                        <span className="flex-1">{field.label}</span>
                      </StepRow>
                    ))}
                  </RowList>
                </FilterStep>
              ) : stepRule && fieldOf(stepRule) ? (
                <FilterStep
                  title={fieldOf(stepRule)!.label}
                  onBack={() => setStep(null)}
                >
                  <RuleEditor
                    field={fieldOf(stepRule)!}
                    rule={stepRule}
                    onChange={(next) => changeRow(stepRule.id, next)}
                  />
                </FilterStep>
              ) : stepField ? (
                <FilterStep
                  title={stepField.label}
                  onBack={() => setStep(null)}
                >
                  <SheetDropdown
                    field={stepField}
                    rule={ruleOn(rules, stepField.id)}
                    onChange={(rule) => change(stepField.id, rule)}
                    bare
                  />
                </FilterStep>
              ) : form === "simple" ? (
                <RowList>
                  {fields.map((field) =>
                    // A yes or no filter is set in place, one tap; the others open their own step.
                    field.type === "boolean" ? (
                      <div key={field.id} className="px-3 py-2">
                        <SheetDropdown
                          field={field}
                          rule={ruleOn(rules, field.id)}
                          onChange={(rule) => change(field.id, rule)}
                        />
                      </div>
                    ) : (
                      <StepRow key={field.id} onClick={() => setStep(field.id)}>
                        <Summary
                          label={field.label}
                          value={
                            ruleOn(rules, field.id)
                              ? describeValues(field, ruleOn(rules, field.id)!)
                              : (field.all ?? "Any")
                          }
                        />
                        <ChevronRightIcon className="size-4 text-muted-foreground" />
                      </StepRow>
                    )
                  )}
                </RowList>
              ) : (
                <>
                  {shownRows.length === 0 && (
                    <p className="py-3 text-sm text-muted-foreground">
                      No filters applied.
                    </p>
                  )}
                  {shownRows.length > 0 && (
                    <RowList>
                      {shownRows.map((rule) => {
                        const field = fieldOf(rule)!
                        const values = describeRule(field, rule)
                        return (
                          // The row opens the filter; its own × removes it, as on a desktop filter row.
                          <div
                            key={rule.id}
                            // The row's hover and focus cover its × too, so the line reads as one row.
                            className="flex items-center pr-2 hover:bg-muted/50 has-[>button:first-child:focus-visible]:bg-muted/50 has-[>button:first-child:focus-visible]:outline-2 has-[>button:first-child:focus-visible]:-outline-offset-2 has-[>button:first-child:focus-visible]:outline-ring"
                          >
                            <StepRow
                              className="min-w-0 flex-1 hover:bg-transparent focus-visible:bg-transparent focus-visible:outline-none"
                              onClick={() => setStep(rule.id!)}
                            >
                              <Summary label={field.label} value={values} />
                            </StepRow>
                            <IconButton
                              label="Remove Filter"
                              aria-label={`Remove ${field.label} filter`}
                              onClick={() => changeRow(rule.id, null)}
                            >
                              <XIcon />
                            </IconButton>
                          </div>
                        )
                      })}
                    </RowList>
                  )}
                  <Button
                    variant="ghost"
                    className="mt-2 -ml-2.5 self-start"
                    onClick={() => setStep("add")}
                  >
                    <PlusIcon data-icon="inline-start" />
                    Add Filter
                  </Button>
                </>
              )}
            </div>
            {/* Clear All empties the draft; Apply Filters gives the draft to the list and closes. */}
            <SheetBar
              start={
                <ReasonTooltip
                  reason={
                    shownRules.length === 0 ? "No filters to clear." : undefined
                  }
                >
                  <Button
                    variant="outline"
                    disabled={shownRules.length === 0}
                    onClick={() => {
                      clearAll()
                      setStep(null)
                    }}
                  >
                    Clear All
                  </Button>
                </ReasonTooltip>
              }
            >
              <Button
                onClick={() => {
                  filters.onChange(draft)
                  setOpen(false)
                }}
              >
                Apply Filters
              </Button>
            </SheetBar>
          </SheetContent>
        </OwnBodyContext>
      </Sheet>
    </>
  )
}

/**
 * The end of the row: the app's own controls, then `ListToolbarSort` and `ListToolbarActions`. It stays together when
 * the row wraps. On a phone its Sort joins the search's row, and the app's controls and the actions take the row under it.
 */
export function ListToolbarEnd({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const place = usePart("ListToolbarEnd")
  return (
    <div
      data-slot="list-toolbar-end"
      className={cn(
        place === "wide" ? "ml-auto flex items-center gap-3" : "contents",
        className
      )}
      {...props}
    />
  )
}

/** The list's Sort (`SortControl`): a button with its order on the row, an icon button on a phone. */
export function ListToolbarSort(
  props: React.ComponentProps<typeof SortControl>
) {
  const place = usePart("ListToolbarSort")
  if (place === "bottom") return SHOWN_ABOVE
  return (
    <div
      data-slot="list-toolbar-sort"
      data-top-row={place === "top" || undefined}
      className="contents"
    >
      <SortControl {...props} iconOnly={place === "top" || props.iconOnly} />
    </div>
  )
}

/**
 * The list's own actions, such as Import or Add Prospect, with the primary last. On a phone they take a row of their
 * own at the end, each the same width, in the same order, with the primary last.
 */
export function ListToolbarActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const place = usePart("ListToolbarActions")
  if (place === "top") return null
  return (
    <div
      data-slot="list-toolbar-actions"
      className={cn(
        "flex items-center gap-2",
        // Aperia: on a phone, a row of their own in equal columns (a grid: flex would count each button's padding), in
        // the desktop's order with the primary last. A button in a ReasonTooltip fills its wrapper's column (ReasonTooltip).
        place === "bottom" && "grid basis-full auto-cols-fr grid-flow-col",
        className
      )}
      {...props}
    />
  )
}

const pickRule = (field: FilterField, value: string): FilterRule | null =>
  value === ALL ? null : { field: field.id, operator: "is", values: [value] }

const switchRule = (field: FilterField, checked: boolean): FilterRule | null =>
  checked ? { field: field.id, operator: "is", values: ["true"] } : null

// A span with either end open; no end, no filter.
const spanRule = (
  field: FilterField,
  from: string,
  to: string
): FilterRule | null =>
  from || to
    ? { field: field.id, operator: "between", values: [from, to] }
    : null

/** A fixed filter on the toolbar's row: a select of one choice, a switch, or a span of days. */
function FilterDropdown({
  field,
  rule,
  onChange,
}: {
  field: FilterField
  rule: FilterRule | undefined
  onChange: (rule: FilterRule | null) => void
}) {
  const id = `filter-${field.id}`
  if (field.type === "boolean")
    return (
      <Field orientation="horizontal" className="w-auto">
        <Switch
          id={id}
          checked={rule?.values[0] === "true"}
          onCheckedChange={(checked) => onChange(switchRule(field, checked))}
        />
        <FieldLabel htmlFor={id} className="font-normal whitespace-nowrap">
          {field.label}
        </FieldLabel>
      </Field>
    )
  if (field.type === "day")
    return (
      <DatePicker
        mode="range"
        // Its name while no day is picked, as a select shows its name.
        placeholder={field.label}
        aria-label={`Filter by ${field.label}`}
        value={{ from: rule?.values[0] ?? "", to: rule?.values[1] ?? "" }}
        onChange={({ from, to }) => onChange(spanRule(field, from, to))}
      />
    )
  if (field.type !== "enum") return null
  return (
    <Select
      value={rule?.values[0] ?? ALL}
      onValueChange={(value) => onChange(pickRule(field, value))}
    >
      {/* The count only in the list: picked, it is the "N of M" beside the filters, and it cut off here. */}
      <SelectTrigger
        className="w-40 **:data-count:hidden"
        aria-label={`Filter by ${field.label}`}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          <SelectItem value={ALL}>{field.all ?? field.label}</SelectItem>
          {(field.options ?? []).map((choice) => (
            <SelectItem key={choice.value} value={choice.value}>
              {choice.media}
              {choice.label ?? choice.text}
              {choice.count !== undefined && (
                <span data-count className="shrink-0 whitespace-nowrap text-muted-foreground tabular-nums">
                  {choice.count}
                </span>
              )}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

/** A fixed filter in the phone's sheet: its choices as radios, a switch, or a span of days under its name. */
function SheetDropdown({
  field,
  rule,
  onChange,
  bare = false,
}: {
  field: FilterField
  rule: FilterRule | undefined
  onChange: (rule: FilterRule | null) => void
  /** In its own step, which names it: no name over the choices. */
  bare?: boolean
}) {
  const id = `filter-${field.id}-sheet`
  if (field.type === "boolean")
    return (
      <Field orientation="horizontal" className="justify-between">
        <FieldLabel htmlFor={id}>{field.label}</FieldLabel>
        <Switch
          id={id}
          checked={rule?.values[0] === "true"}
          onCheckedChange={(checked) => onChange(switchRule(field, checked))}
        />
      </Field>
    )
  if (field.type === "day")
    return (
      <div className="flex flex-col gap-2">
        {!bare && (
          <p id={id} className="text-sm font-medium">
            {field.label}
          </p>
        )}
        <DatePicker
          mode="range"
          aria-label={bare ? field.label : undefined}
          aria-labelledby={bare ? undefined : id}
          className="w-full"
          value={{ from: rule?.values[0] ?? "", to: rule?.values[1] ?? "" }}
          onChange={({ from, to }) => onChange(spanRule(field, from, to))}
        />
      </div>
    )
  if (field.type !== "enum") return null
  return (
    <div className="flex flex-col gap-2">
      {!bare && <p className="text-sm font-medium">{field.label}</p>}
      <RadioGroup
        value={rule?.values[0] ?? ALL}
        onValueChange={(value) => onChange(pickRule(field, value))}
        aria-label={field.label}
      >
        {[
          { value: ALL, text: field.all ?? field.label } as FilterChoice,
          ...(field.options ?? []),
        ].map((choice) => (
          // Aperia: an option row as Radio Group composes it, a Field with its FieldLabel, spaced by the group.
          <Field key={choice.value} orientation="horizontal">
            <RadioGroupItem id={`${id}-${choice.value}`} value={choice.value} />
            <FieldLabel
              htmlFor={`${id}-${choice.value}`}
              className="min-w-0 gap-2 font-normal"
            >
              {choice.media}
              <span className="min-w-0 truncate">
                {choice.label ?? choice.text}
              </span>
              {choice.count !== undefined && (
                <span className="ml-auto shrink-0 whitespace-nowrap text-muted-foreground tabular-nums">
                  {choice.count}
                </span>
              )}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </div>
  )
}

/** One step of the phone's sheet: a way back to the list, the step's name, and what it sets. */
function FilterStep({
  title,
  onBack,
  list = false,
  children,
}: {
  title: string
  onBack: () => void
  /** A list of lines to pick from, which sit together, rather than the controls of one filter. */
  list?: boolean
  children: React.ReactNode
}) {
  return (
    <section aria-label={title} className="flex flex-col">
      <div className="-ml-2.5 flex items-center gap-1 py-1">
        <IconButton label="Back to Filters" size="icon" onClick={onBack}>
          <ChevronLeftIcon />
        </IconButton>
        <h3 className="text-sm font-medium">{title}</h3>
      </div>
      <div className={cn("flex flex-col pt-2", !list && "gap-3")}>
        {children}
      </div>
    </section>
  )
}

/** The lines of the phone's sheet, in one card with a line between each. */
function RowList({ children }: { children: React.ReactNode }) {
  return (
    // Aperia: `shrink-0`, so a long list scrolls in the sheet's body rather than being cut off inside the card.
    <div className="flex shrink-0 flex-col divide-y divide-border overflow-hidden surface">
      {children}
    </div>
  )
}

/** A line of the phone's sheet that opens a step: the whole line is the target, at a thumb's height. */
function StepRow({
  onClick,
  className,
  children,
}: {
  onClick: () => void
  className?: string
  children: React.ReactNode
}) {
  return (
    // Aperia: the library's Item as the whole line's button, square in the card. Focus shows as a table row shows it,
    // inside the line, since the card clips the Item's own ring.
    <Item
      asChild
      className={cn(
        "rounded-none text-left hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      <button type="button" onClick={onClick}>
        {children}
      </button>
    </Item>
  )
}

/** A filter on one line: its column, then what it is set to, or "Pick a value" while it has none. */
function Summary({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="font-medium">{label}</span>
      <span className="truncate text-muted-foreground">
        {value || "Pick a value"}
      </span>
    </span>
  )
}

/**
 * One filter's step on a phone. Aperia: the two parts of a filter as labeled fields, as the desktop row's headings name
 * them: Operator, a select, when the column has more than one operator, then Value. `empty` and `not_empty` take
 * no value, so under them the step holds Operator alone.
 */
function RuleEditor({
  field,
  rule,
  onChange,
}: {
  field: FilterField
  rule: FilterRule
  onChange: (rule: FilterRule) => void
}) {
  const id = useId()
  const operators = operatorsOf(field, rule.operator)
  const choices = field.type === "enum" || field.type === "boolean"
  const value = (
    <FilterValueEditor
      field={field}
      rule={rule}
      onChange={onChange}
      labelledBy={`${id}-value`}
      sheet
    />
  )
  return (
    <FieldGroup>
      {operators.length > 1 && (
        <Field>
          <FieldLabel htmlFor={`${id}-operator`}>Operator</FieldLabel>
          <Select
            value={rule.operator}
            onValueChange={(next) =>
              onChange(withOperator(rule, next as FilterOperator))
            }
          >
            <SelectTrigger id={`${id}-operator`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              {operators.map((each) => (
                <SelectItem key={each.value} value={each.value}>
                  {each.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      )}
      {takesNoValue(rule.operator) ? null : choices ? (
        // A list of choices is a group, named by its legend.
        <FieldSet>
          <FieldLegend id={`${id}-value`} variant="label">
            Value
          </FieldLegend>
          {value}
        </FieldSet>
      ) : (
        <Field>
          <FieldLabel id={`${id}-value`}>Value</FieldLabel>
          {value}
        </Field>
      )}
    </FieldGroup>
  )
}

const shows = (element: Element) => element.getClientRects().length > 0

/**
 * Where a list starts for the keyboard: the search of the nearest list toolbar before `element`, or that toolbar's first
 * control when it has no search. A page with several lists takes the toolbar closest before the empty state.
 */
function toolbarStart(element: HTMLElement) {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const before = [
      ...node.querySelectorAll<HTMLElement>('[data-slot="list-toolbar"]'),
    ].filter(
      (toolbar) =>
        shows(toolbar) &&
        toolbar.compareDocumentPosition(element) &
          Node.DOCUMENT_POSITION_FOLLOWING
    )
    const toolbar = before.at(-1)
    if (!toolbar) continue
    const search = toolbar.querySelector<HTMLElement>("[data-list-search]")
    if (search && shows(search)) return search
    return [
      ...toolbar.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ),
    ].find(shows)
  }
  return undefined
}

// Aperia: the UI Style Guide's line for nothing found, the same whatever narrowed the list.
const NO_RESULTS_LINE = "Modify your criteria and search again."

/**
 * What a search or a set of filters finds nothing for: "No Results" and "Modify your criteria and search again.". `by`
 * names what narrowed the list: a search, filters, or both. Left out, it is both with `onClear` and a search without.
 * `onClear` adds Clear Filters, a list's way back, where there are filters to clear.
 */
export function NoResults({
  by,
  onClear,
  className,
}: {
  by?: "search" | "filters" | "both"
  onClear?: () => void
  className?: string
}) {
  const narrowedBy = by ?? (onClear ? "both" : "search")
  return (
    <Empty className={className}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchIcon />
        </EmptyMedia>
        <EmptyTitle>No Results</EmptyTitle>
        <EmptyDescription>{NO_RESULTS_LINE}</EmptyDescription>
      </EmptyHeader>
      {onClear && narrowedBy !== "search" && (
        <EmptyContent>
          <Button
            variant="outline"
            onClick={(event) => {
              // Aperia: Clear Filters goes with the empty state it sits in, which took focus to the page. Focus moves
              // to the list's search, or its toolbar's first control, before the rows come back.
              const from = event.currentTarget
              onClear()
              toolbarStart(from)?.focus()
            }}
          >
            Clear Filters
          </Button>
        </EmptyContent>
      )}
    </Empty>
  )
}
