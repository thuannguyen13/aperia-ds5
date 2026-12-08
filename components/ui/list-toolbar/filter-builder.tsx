"use client"

import { useState } from "react"
import { ChevronDownIcon, FilterIcon, PlusIcon, XIcon } from "lucide-react"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { IconButton } from "../icon-button/icon-button"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { cn } from "@/lib/utils"
import { FilterValueEditor } from "./filter-value"
import {
  describeValues,
  isComplete,
  newRule,
  operatorsOf,
  ruleId,
  takesNoValue,
  withIds,
  withOperator,
  type FilterField,
  type FilterOperator,
  type FilterRule,
} from "./filters"

// The columns every row shares, so Column, Operator and Value line up under their headings, then the ×. The ×
// column is the button's left padding plus the icon (22px): the button box keeps the same 8px gap from the Value field
// as the fields keep from each other, and its right padding reaches into the popover's, so the × itself ends on the
// popover's right content line, as the fields start on its left one.
const ROW =
  "grid grid-cols-[minmax(0,1fr)_10rem_minmax(0,1fr)_1.375rem] items-center gap-2"

/**
 * The filter builder: one Filter button that counts the filters on, and a popover where each filter is a row of
 * Column, Operator and Value, with Add Filter and Clear All under them. Add Filter adds an empty row at any time, so
 * users can lay out several rows and then fill them in. One column can hold several filters, such as MC Score ≥ 700
 * and MC Score ≤ 900, and every filter must pass. A row's column can change in place, which starts that filter over.
 * The toolbar stays one short row however many filters are on, and every change applies at once.
 */
export function FilterBuilder({
  fields,
  rules,
  onRulesChange,
}: {
  fields: readonly FilterField[]
  /** The filters on, in the order they were added. */
  rules: readonly FilterRule[]
  /** Every change sends the whole list, each rule with its `id`. */
  onRulesChange: (rules: FilterRule[]) => void
}) {
  const [open, setOpen] = useState(false)
  // Rows added from Add Filter with no column picked yet, by id. They live only while the popover is open.
  const [drafts, setDrafts] = useState<string[]>([])
  const fieldOf = (id: string) => fields.find((field) => field.id === id)
  const rows = withIds(rules)
  const shown = rows.filter((rule) => fieldOf(rule.field))
  const on = shown.filter(isComplete).length
  const set = (next: FilterRule[]) => onRulesChange(next)
  const addDraft = () => setDrafts((list) => [...list, ruleId()])

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        // An empty builder opens on one empty row, so the first step is right there.
        setDrafts(next && shown.length === 0 ? [ruleId()] : [])
      }}
    >
      <PopoverTrigger asChild>
        <Button variant="outline">
          <FilterIcon data-icon="inline-start" />
          {/* Aperia: the name is the words in view, then what the count means, "Filter 2 filters on", so a voice user
              can say what they see. The space keeps "Filter" and the count apart in the name. */}
          Filter{" "}
          {on > 0 && (
            <>
              <Badge className="tabular-nums">{on}</Badge>
              <span className="sr-only"> filters on</span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      {/* Aperia: no title, since the Filter button right above it names it; a screen reader hears it as Filters. A
          phone's sheet, which covers the button, keeps its title (Surfaces and Elevation; owner, 2026-12-07). */}
      <PopoverContent
        align="start"
        aria-label="Filters"
        className="w-[min(45rem,calc(100vw-2rem))] gap-0 p-0"
      >
        <div className="flex flex-col gap-2 p-3">
          {shown.length + drafts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No filters applied.</p>
          ) : (
            <div
              className={cn(ROW, "text-xs text-muted-foreground")}
              aria-hidden
            >
              <span>Column</span>
              <span>Operator</span>
              <span>Value</span>
            </div>
          )}
          {shown.map((rule) => {
            const field = fieldOf(rule.field)!
            return (
              <BuilderRow
                key={rule.id}
                field={field}
                rule={rule}
                columns={fields}
                onChange={(next) =>
                  set(rows.map((each) => (each.id === rule.id ? next : each)))
                }
                onRemove={() => set(rows.filter((each) => each.id !== rule.id))}
              />
            )
          })}
          {drafts.map((id) => (
            <div key={id} className={ROW}>
              <ColumnSelect
                columns={fields}
                onPick={(field) => {
                  setDrafts((list) => list.filter((each) => each !== id))
                  set([...rows, { ...newRule(field), id }])
                }}
              />
              {/* Aperia: disabled until the row has its column, with the reason, as any blocked control is
                  (Disabled With a Reason). */}
              {["Operator", "Value"].map((name) => (
                <ReasonTooltip key={name} reason={PICK_COLUMN_FIRST}>
                  <Select disabled>
                    <SelectTrigger className="w-full" aria-label={name}>
                      <SelectValue />
                    </SelectTrigger>
                  </Select>
                </ReasonTooltip>
              ))}
              <IconButton
                label="Remove Filter"
                // Its right padding reaches past the column, so the × sits on the popover's right content line.
                className="-mr-1.5"
                onClick={() =>
                  setDrafts((list) => list.filter((each) => each !== id))
                }
              >
                <XIcon />
              </IconButton>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t px-3 py-2">
          {/* Aperia: the default size, 32 with 14px text, as the controls above it. */}
          <Button
            variant="ghost"
            // The label starts on the rows' left edge: the button's 8px padding goes back as a margin.
            className="-ml-2"
            onClick={addDraft}
          >
            <PlusIcon data-icon="inline-start" />
            Add Filter
          </Button>
          {/* Pinned to the right: the reason's wrapper would otherwise break the row's spacing. */}
          <div className="ml-auto">
            <ReasonTooltip
              reason={shown.length === 0 ? "No filters to clear." : undefined}
            >
              {/* Aperia: Clear All, the name the phone's sheet uses too. Ghost, as Add Filter: clearing filters changes only
                  what the list shows, so it is not Destructive. Its 10px right padding goes back as a margin, so its text
                  ends on the popover's right content line, under the rows' ×. */}
              <Button
                variant="ghost"
                className="-mr-2.5"
                disabled={shown.length === 0}
                onClick={() => {
                  set([])
                  setDrafts([ruleId()])
                }}
              >
                Clear All
              </Button>
            </ReasonTooltip>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** Why a row's Operator and Value are disabled. */
const PICK_COLUMN_FIRST = "Pick a column first."

/** Why a row's Value is disabled under is empty or is not empty: "Is empty takes no value." */
const takesNoValueReason = (label: string) =>
  `${label.charAt(0).toUpperCase()}${label.slice(1)} takes no value.`

/** The column a row filters on: any of the list's fields, since one column can hold several filters. */
function ColumnSelect({
  columns,
  value,
  onPick,
}: {
  columns: readonly FilterField[]
  value?: string
  onPick: (field: FilterField) => void
}) {
  return (
    <Select
      value={value}
      onValueChange={(id) => {
        const field = columns.find((each) => each.id === id)
        if (field) onPick(field)
      }}
    >
      <SelectTrigger className="w-full" aria-label="Column">
        <SelectValue placeholder="Pick a column" />
      </SelectTrigger>
      <SelectContent position="popper">
        {/* Aperia: the column's name alone. Its type is how the app stores it, not something users pick by. */}
        {columns.map((field) => (
          <SelectItem key={field.id} value={field.id}>
            {field.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** One filter as a row: its column, its operator and its value, then × to remove it. */
function BuilderRow({
  field,
  rule,
  columns,
  onChange,
  onRemove,
}: {
  field: FilterField
  rule: FilterRule
  columns: readonly FilterField[]
  onChange: (rule: FilterRule) => void
  onRemove: () => void
}) {
  const operators = operatorsOf(field, rule.operator)
  return (
    <div role="group" aria-label={`${field.label} filter`} className={ROW}>
      <ColumnSelect
        columns={columns}
        value={field.id}
        // Another column starts this filter over, in its place, with that column's first operator and no value.
        onPick={(next) =>
          next.id !== field.id && onChange({ ...newRule(next), id: rule.id })
        }
      />
      <Select
        value={rule.operator}
        onValueChange={(value) =>
          onChange(withOperator(rule, value as FilterOperator))
        }
        disabled={operators.length < 2}
      >
        <SelectTrigger
          className="w-full"
          aria-label={`${field.label} operator`}
        >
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
      <BuilderValue field={field} rule={rule} onChange={onChange} />
      <IconButton
        label="Remove Filter"
        aria-label={`Remove ${field.label} filter`}
        // Its right padding reaches past the column, so the × sits on the popover's right content line.
        className="-mr-1.5"
        onClick={onRemove}
      >
        <XIcon />
      </IconButton>
    </div>
  )
}

/**
 * A row's value: a field to type in for text, numbers, amounts and days, and for a list of choices a control that reads
 * as the choices picked and opens them, so several can be picked.
 */
function BuilderValue({
  field,
  rule,
  onChange,
}: {
  field: FilterField
  rule: FilterRule
  onChange: (rule: FilterRule) => void
}) {
  const [open, setOpen] = useState(false)
  // Aperia: is empty and is not empty take no value, so Value stays in its place, disabled, with the reason (Disabled
  // With a Reason), as a row with no column yet does.
  if (takesNoValue(rule.operator)) {
    const label = operatorsOf(field, rule.operator).find(
      (each) => each.value === rule.operator
    )!.label
    return (
      <ReasonTooltip reason={takesNoValueReason(label)}>
        <Select disabled>
          <SelectTrigger className="w-full" aria-label={`${field.label} value`}>
            <SelectValue />
          </SelectTrigger>
        </Select>
      </ReasonTooltip>
    )
  }
  if (field.type !== "enum" && field.type !== "boolean")
    return (
      <div className="min-w-0 [&>*]:w-full">
        <FilterValueEditor
          field={field}
          rule={rule}
          onChange={onChange}
          sheet
        />
      </div>
    )
  const values = describeValues(field, rule)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* Aperia: the library's outline Button, as wide as its column, at the weight of the selects beside it. Its name
          is the column, then the words in view, such as "Stage: Proposal, Negotiation". */}
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between font-normal"
        >
          <span className="min-w-0 truncate">
            <span className="sr-only">{field.label}: </span>
            <span className={cn(!values && "text-muted-foreground")}>
              {values || "Pick a value"}
            </span>
          </span>
          <ChevronDownIcon
            data-icon="inline-end"
            className="text-muted-foreground"
          />
        </Button>
      </PopoverTrigger>
      {/* Aperia: the list hugs its longest choice, at least 128 wide and at most a menu's 20rem (menu-fit.tsx), where a
          longer choice ends in "…"; a field with `maxWidth: false` lets it grow, never past the screen. No padding of
          its own: the list pads itself as a menu does. */}
      <PopoverContent
        align="start"
        className={cn(
          "w-max min-w-32 p-0",
          field.maxWidth === false
            ? "max-w-[calc(100vw_-_1rem)]"
            : "max-w-[min(20rem,calc(100vw_-_1rem))]"
        )}
      >
        <FilterValueEditor
          field={field}
          rule={rule}
          onChange={onChange}
          onDone={() => setOpen(false)}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}
