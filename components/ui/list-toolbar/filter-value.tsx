"use client"

import { useId, useState } from "react"
import { SearchIcon } from "lucide-react"
import { Checkbox } from "../checkbox/checkbox"
import { Field, FieldGroup, FieldLabel } from "../field/field"
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import { DatePicker } from "../date-picker/date-picker"
import { Input } from "../input/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "../input-group/input-group"
import { cn } from "@/lib/utils"
import type {
  FilterChoice,
  FilterField,
  FilterOperator,
  FilterRule,
} from "./filters"

/** The rule with another operator, its values reshaped when it moves to or from a span of days. */
export function withOperator(
  rule: FilterRule,
  operator: FilterOperator
): FilterRule {
  if (operator === rule.operator) return rule
  const values =
    operator === "between"
      ? [rule.values[0] ?? "", ""]
      : rule.operator === "between"
        ? [rule.values[0] || rule.values[1] || ""].filter(Boolean)
        : rule.values
  return { ...rule, operator, values }
}

/**
 * Where a filter's value is picked, by its type: a list of choices (boxes to tick several for an enum, radio buttons
 * for yes or no, with a search above more than 8), a text or number field, an amount, a day, or a span of days. Every
 * change applies at once; `onDone` closes what holds it, after Enter in a field.
 */
export function FilterValueEditor({
  field,
  rule,
  onChange,
  onDone,
  autoFocus = false,
  sheet = false,
  labelledBy,
}: {
  field: FilterField
  rule: FilterRule
  onChange: (rule: FilterRule) => void
  onDone?: () => void
  /** Focus the field as it appears: in a chip's panel, not on a phone's sheet, where it would raise the keyboard. */
  autoFocus?: boolean
  /** On a phone's sheet rather than in a panel: the whole width, and a list on the sheet's own fill. */
  sheet?: boolean
  /** The id of a visible label, such as the phone step's "Value", which names the value instead of the column. */
  labelledBy?: string
}) {
  const named = labelledBy
    ? { "aria-labelledby": labelledBy }
    : { "aria-label": field.label }
  const set = (values: string[]) => onChange({ ...rule, values })
  const enter = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") onDone?.()
  }

  if (field.type === "enum" || field.type === "boolean")
    return (
      <ChoiceList
        field={field}
        rule={rule}
        onChange={onChange}
        labelledBy={labelledBy}
        sheet={sheet}
      />
    )

  if (field.type === "day") {
    return rule.operator === "between" ? (
      <DatePicker
        mode="range"
        {...named}
        className={sheet ? "w-full" : "w-56"}
        autoFocus={autoFocus}
        value={{ from: rule.values[0] ?? "", to: rule.values[1] ?? "" }}
        onChange={({ from, to }) => set([from, to])}
      />
    ) : (
      <DatePicker
        {...named}
        className={sheet ? "w-full" : "w-40"}
        autoFocus={autoFocus}
        value={rule.values[0] ?? ""}
        onChange={(day) => set([day])}
      />
    )
  }

  if (field.type === "money") {
    return (
      <InputGroup className={sheet ? "w-full" : "w-44"}>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          type="number"
          inputMode="decimal"
          {...named}
          autoFocus={autoFocus}
          value={rule.values[0] ?? ""}
          onChange={(event) => set([event.target.value])}
          onKeyDown={enter}
        />
      </InputGroup>
    )
  }

  return (
    <Input
      type={field.type === "number" ? "number" : "text"}
      inputMode={field.type === "number" ? "decimal" : undefined}
      {...named}
      className={sheet ? "w-full" : "w-56"}
      autoFocus={autoFocus}
      value={rule.values[0] ?? ""}
      onChange={(event) => set([event.target.value])}
      onKeyDown={enter}
    />
  )
}

/** Above this many choices, a list of choices gets a search; a shorter list is read at a glance. */
export const CHOICE_SEARCH_FROM = 8

/**
 * Aperia: a filter's choices as option rows, so what is picked shows: boxes to tick several for an enum, radio buttons
 * for yes or no, each a `Field` with its `FieldLabel`, spaced by the group. A search sits above them only when there
 * are more than `CHOICE_SEARCH_FROM`. In a panel the list scrolls past 288px; on a phone's sheet it runs on the sheet.
 */
function ChoiceList({
  field,
  rule,
  onChange,
  labelledBy,
  sheet,
}: {
  field: FilterField
  rule: FilterRule
  onChange: (rule: FilterRule) => void
  labelledBy?: string
  sheet: boolean
}) {
  const id = useId()
  const [query, setQuery] = useState("")
  const many = field.type === "enum"
  const options: FilterChoice[] =
    field.type === "boolean"
      ? [
          { value: "true", text: "Yes" },
          { value: "false", text: "No" },
        ]
      : [...(field.options ?? [])]
  const searchable = options.length > CHOICE_SEARCH_FROM
  const term = query.trim().toLowerCase()
  const shown = term
    ? options.filter((option) => option.text.toLowerCase().includes(term))
    : options
  const named = labelledBy
    ? { "aria-labelledby": labelledBy }
    : { "aria-label": field.label }
  // Aperia: in the panel each choice is a menu row, as DropdownMenu's and Command's are: `--list-row` tall (32, 36 on
  // touch), 6 in from the list's 4 of padding, a fill under the pointer, and no gap between rows. A field puts its box
  // at the top, beside a label's first line, so with a mouse the row centers the box and its one line of words in the
  // taller row; touch already centers them in its 36. On the phone's sheet the rows stay the form's option rows,
  // spaced by their group.
  const row = sheet
    ? undefined
    : "min-h-(--list-row) gap-1.5 rounded-md px-1.5 pointer-coarse:min-h-(--list-row) pointer-fine:has-[>[data-slot=checkbox],>[data-slot=radio-group-item]]:items-center pointer-fine:*:data-[slot=checkbox]:mt-0 pointer-fine:*:data-[slot=radio-group-item]:mt-0 hover:bg-accent hover:text-accent-foreground"
  // The option's words, its picture and its count, the label of its box or radio button.
  const words = (option: FilterChoice) => (
    <FieldLabel
      htmlFor={`${id}-${option.value}`}
      className="min-w-0 gap-2 font-normal"
    >
      {option.media}
      <span className="min-w-0 truncate">{option.label ?? option.text}</span>
      {option.count !== undefined && (
        <span className="ml-auto text-muted-foreground tabular-nums">
          {option.count}
        </span>
      )}
    </FieldLabel>
  )
  return (
    // Aperia: in the panel the search sits in 4 of padding over the list, as Command's input does, and the list scrolls
    // past 10 rows in its own 4 of padding, so no row, box or focus ring meets the scroller's edge and is cut.
    <div className={cn("flex flex-col", sheet ? "gap-3" : "min-w-0")}>
      {searchable && (
        <InputGroup className={cn(!sheet && "m-1 mb-0 w-auto")}>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            placeholder={`Search ${field.label.toLowerCase()}`}
            aria-label={`Search ${field.label}`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
      )}
      <div
        className={cn(
          !sheet &&
            "max-h-[calc(var(--list-row)*10+0.5rem)] overflow-y-auto overscroll-contain p-1"
        )}
      >
        {shown.length === 0 ? (
          <p
            className={cn(
              "py-1 text-sm text-muted-foreground",
              !sheet && "px-1.5"
            )}
          >
            No Results
          </p>
        ) : many ? (
          <FieldGroup
            data-slot="checkbox-group"
            role="group"
            // In the panel: no gap between rows, and not a size container (FieldGroup's `@container`), so the list can
            // be as wide as its longest choice.
            className={cn(
              !sheet &&
                "[container-type:normal] gap-0 data-[slot=checkbox-group]:gap-0 pointer-coarse:data-[slot=checkbox-group]:gap-0"
            )}
            {...named}
          >
            {shown.map((option) => (
              <Field
                key={option.value}
                orientation="horizontal"
                className={row}
              >
                <Checkbox
                  id={`${id}-${option.value}`}
                  checked={rule.values.includes(option.value)}
                  onCheckedChange={(checked) =>
                    onChange({
                      ...rule,
                      values: checked
                        ? [...rule.values, option.value]
                        : rule.values.filter((each) => each !== option.value),
                    })
                  }
                />
                {words(option)}
              </Field>
            ))}
          </FieldGroup>
        ) : (
          <RadioGroup
            value={rule.values[0] ?? ""}
            onValueChange={(value) => onChange({ ...rule, values: [value] })}
            className={cn(!sheet && "gap-0 pointer-coarse:gap-0")}
            {...named}
          >
            {shown.map((option) => (
              <Field
                key={option.value}
                orientation="horizontal"
                className={row}
              >
                <RadioGroupItem
                  id={`${id}-${option.value}`}
                  value={option.value}
                />
                {words(option)}
              </Field>
            ))}
          </RadioGroup>
        )}
      </div>
    </div>
  )
}
