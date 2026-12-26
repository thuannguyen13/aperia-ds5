// A list's filters, one model for both of ListToolbar's forms: the rows a user builds in advanced filters (column,
// operator, value) and the fixed controls of simple filters. Pure, no React and no "use client", so a page on the server can
// read and apply filters too. Field types and operators follow Titan's lib/filters.ts.

import type { ReactNode } from "react"
import { dayOf, dayRangeLabel, formatDate, formatCurrency } from "@/lib/format"

/**
 * What a field holds, which sets its operators and the control its value is picked with. Text: `contains`,
 * `not_contains`, `equals`, `starts`, `ends`. Number and money: `eq`, `neq`, `gte`, `lte`. Enum: `is`, `is_not`. Day:
 * `is`, `before`, `after`, `between`. Boolean: `is`. Every type but boolean adds `empty` and `not_empty` on a
 * `nullable` field. `OPERATORS` holds the label users see for each.
 */
export type FilterType =
  | "text"
  | "number"
  | "money"
  | "enum"
  | "day"
  | "boolean"

/** One choice of an enum field: `text` names it on a chip, `media` leads it, `label` replaces the text in a list. */
export type FilterChoice = {
  value: string
  text: string
  /** A picture before the choice, such as a person's avatar. */
  media?: ReactNode
  /** Replaces the text in a list, such as a badge. */
  label?: ReactNode
  /** How many rows it leaves, shown at the end of its row in a list. */
  count?: number
}

/** What a row gives a field to match: an enum may give several values, such as a prospect's products. */
export type FilterValue =
  | string
  | number
  | boolean
  | Date
  | readonly string[]
  | null
  | undefined

/** A field a list can be filtered by. */
export type FilterField<Row = never> = {
  id: string
  /** Title Case, as a column heading: "Current Product". */
  label: string
  type: FilterType
  /** An enum's choices. */
  options?: FilterChoice[]
  /** The dropdown's choice that narrows nothing, such as "All products"; the label when left out. */
  all?: string
  /**
   * The width cap of an enum's list of choices in the filter popover. The list grows to fit its longest choice, up to
   * 20rem (a menu's cap), and a longer choice ends in "…". `false` lets it grow to its longest choice, never past the
   * screen.
   */
  maxWidth?: false
  /**
   * The column can be blank, such as a Created day some rows never got, so advanced filters offer "is empty" and "is
   * not empty" after its other operators. Neither takes a value. Leave it out on a column that always has a value,
   * where either would only lead to No Results or to every row. A yes or no column never offers them.
   */
  nullable?: boolean
  /** A row's value, for `filterRows`. A list filtered on the server leaves it out. */
  read?: (row: Row) => FilterValue
}

export type FilterOperator =
  | "contains"
  | "not_contains"
  | "equals"
  | "starts"
  | "ends"
  | "eq"
  | "neq"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "is"
  | "is_not"
  | "before"
  | "after"
  | "between"
  | "empty"
  | "not_empty"

/**
 * A filter that is on: a field, how it compares, and its values, all strings so a filter fits in a page's address.
 * Text and numbers have one value, an enum the choices picked (any of them matches), a boolean "true" or "false", a day
 * one YYYY-MM-DD, and between a From and a To, either one empty to leave that end open. Is empty and is not empty
 * take none: `values: []`.
 */
export type FilterRule = {
  field: string
  operator: FilterOperator
  values: string[]
  /**
   * Which row of advanced filters it is, so one column can hold several filters (MC Score `gte` 700 and `lte` 900). The
   * popover gives each rule one; rules read from a page's address may leave it out.
   */
  id?: string
}

// Number and money compare the same ways, so they share one list.
const SIZES: readonly { value: FilterOperator; label: string }[] = [
  { value: "eq", label: "is" },
  { value: "neq", label: "is not" },
  { value: "gte", label: "greater than or equals" },
  { value: "lte", label: "less than or equals" },
  { value: "empty", label: "is empty" },
  { value: "not_empty", label: "is not empty" },
]

// Operators no longer offered, each placed just before `before` when a rule still uses it. `gt` and `lt` stay in
// FilterOperator and in `matches`, so a saved filter or a page's address that holds one still filters, and its select
// and its chip still read it.
const RETIRED_SIZES: readonly {
  value: FilterOperator
  label: string
  before: FilterOperator
}[] = [
  { value: "gt", label: "greater than", before: "gte" },
  { value: "lt", label: "less than", before: "lte" },
]
const RETIRED: Partial<Record<FilterType, typeof RETIRED_SIZES>> = {
  number: RETIRED_SIZES,
  money: RETIRED_SIZES,
}

/**
 * Each type's operators, as a chip reads them ("MC Band is High, Critical"); the first is where a new filter starts.
 * Is empty and is not empty come last, and only a `nullable` field offers them (`operatorsOf`).
 */
export const OPERATORS: Record<
  FilterType,
  readonly { value: FilterOperator; label: string }[]
> = {
  text: [
    { value: "contains", label: "contains" },
    { value: "not_contains", label: "does not contain" },
    { value: "equals", label: "is" },
    { value: "starts", label: "starts with" },
    { value: "ends", label: "ends with" },
    { value: "empty", label: "is empty" },
    { value: "not_empty", label: "is not empty" },
  ],
  number: SIZES,
  money: SIZES,
  enum: [
    { value: "is", label: "is" },
    { value: "is_not", label: "is not" },
    { value: "empty", label: "is empty" },
    { value: "not_empty", label: "is not empty" },
  ],
  day: [
    { value: "is", label: "is" },
    { value: "before", label: "is before" },
    { value: "after", label: "is after" },
    { value: "between", label: "is between" },
    { value: "empty", label: "is empty" },
    { value: "not_empty", label: "is not empty" },
  ],
  boolean: [{ value: "is", label: "is" }],
}

/** A new filter on `field`: its type's first operator and no value yet, so it narrows nothing until one is picked. */
export const newRule = (
  field: Pick<FilterField, "id" | "type">
): FilterRule => ({
  field: field.id,
  operator: OPERATORS[field.type][0].value,
  values: [],
})

/** Whether an operator compares with no value: is empty and is not empty. */
export const takesNoValue = (operator: FilterOperator) =>
  operator === "empty" || operator === "not_empty"

/**
 * The operators a field offers: its type's, without `empty` and `not_empty` unless the field is `nullable`. A rule
 * already on one it does not offer, such as `empty` on a field that is not `nullable` or a retired `gt` read from a
 * page's address, keeps it in the list, so its select can show it.
 */
export function operatorsOf(
  field: Pick<FilterField, "type" | "nullable">,
  current?: FilterOperator
): readonly { value: FilterOperator; label: string }[] {
  const offered = OPERATORS[field.type].filter(
    (each) =>
      field.nullable || !takesNoValue(each.value) || each.value === current
  )
  const retired = RETIRED[field.type]?.find((each) => each.value === current)
  if (!retired) return offered
  const at = offered.findIndex((each) => each.value === retired.before)
  return [
    ...offered.slice(0, at),
    { value: retired.value, label: retired.label },
    ...offered.slice(at),
  ]
}

/**
 * The rule with another operator, its values reshaped when it moves to or from a span of days. Moving to or from is
 * empty or is not empty clears the value, since those take none.
 */
export function withOperator(
  rule: FilterRule,
  operator: FilterOperator
): FilterRule {
  if (operator === rule.operator) return rule
  if (takesNoValue(operator) || takesNoValue(rule.operator))
    return { ...rule, operator, values: operator === "between" ? ["", ""] : [] }
  const values =
    operator === "between"
      ? [rule.values[0] ?? "", ""]
      : rule.operator === "between"
        ? [rule.values[0] || rule.values[1] || ""].filter(Boolean)
        : rule.values
  return { ...rule, operator, values }
}

let lastId = 0
/** A new id for a filter row. */
export const ruleId = () => `rule-${++lastId}`

/**
 * `rules`, each with an id: its own, or one from its place in the list, the same on every render. The first change
 * sends them all back with their ids, so every row keeps its place from then on.
 */
export const withIds = (rules: readonly FilterRule[]): FilterRule[] =>
  rules.map((rule, index) =>
    rule.id ? rule : { ...rule, id: `rule-at-${index}` }
  )

/** Whether a filter narrows the list: it has a value to compare with, or its operator takes none (is empty). */
export function isComplete(rule: FilterRule): boolean {
  if (takesNoValue(rule.operator)) return true
  if (rule.operator === "between") return rule.values.some(Boolean)
  return rule.values.some((value) => value.trim() !== "")
}

/** A rule's values as a chip says them: "High, Critical", "$250,000", "11/01/2026–11/30/2026". Empty when none. */
export function describeValues(
  field: Pick<FilterField, "type" | "options">,
  rule: FilterRule
): string {
  const values = rule.values.filter((value) => value.trim() !== "")
  if (values.length === 0) return ""
  switch (field.type) {
    case "enum": {
      const texts = values.map(
        (value) =>
          field.options?.find((option) => option.value === value)?.text ?? value
      )
      // Two names fit on a chip; more read as a count.
      return texts.length > 2
        ? `${texts.slice(0, 2).join(", ")} +${texts.length - 2}`
        : texts.join(", ")
    }
    case "boolean":
      return values[0] === "true" ? "Yes" : "No"
    case "money":
      return formatCurrency(Number(values[0]))
    case "number":
      return Number(values[0]).toLocaleString("en-US")
    case "day":
      return rule.operator === "between"
        ? dayRangeLabel(rule.values[0] || null, rule.values[1] || null)
        : formatDate(values[0])
    default:
      return values[0]
  }
}

/**
 * What a rule says after its column's name on a chip: "is High, Critical", "from 11/01/2026 to 11/30/2026", "is
 * empty". A span of days reads "from" and "to", and a span with one end open reads "from 11/01/2026" or "until
 * 11/30/2026". Empty when the rule needs a value and has none.
 */
export function describeRule(
  field: Pick<FilterField, "type" | "options">,
  rule: FilterRule
): string {
  if (takesNoValue(rule.operator))
    return rule.operator === "empty" ? "is empty" : "is not empty"
  const values = describeValues(field, rule)
  if (!values) return ""
  if (field.type === "day" && rule.operator === "between") {
    const [from = "", to = ""] = rule.values
    if (from && to) return `from ${formatDate(from)} to ${formatDate(to)}`
    return from ? `from ${formatDate(from)}` : `until ${formatDate(to)}`
  }
  const operator = operatorsOf(field, rule.operator).find(
    (each) => each.value === rule.operator
  )
  return `${operator?.label ?? ""} ${values}`
}

// A row's day as YYYY-MM-DD, or null when it has none it can read: nothing, an invalid Date, or text that does not start
// with a day.
const asDay = (raw: FilterValue) =>
  raw instanceof Date
    ? Number.isNaN(raw.getTime())
      ? null
      : dayOf(raw)
    : typeof raw === "string" && /^\d{4}-\d{2}-\d{2}/.test(raw)
      ? raw.slice(0, 10)
      : null

/** Whether a row's value is blank, for is empty and is not empty. 0 and false are values. */
function isBlank(type: FilterType, raw: FilterValue): boolean {
  if (raw == null) return true
  switch (type) {
    case "day":
      return asDay(raw) === null
    case "number":
    case "money":
      return raw === ""
    case "enum":
      if (Array.isArray(raw)) return raw.length === 0
      return typeof raw === "string" && raw.trim() === ""
    default:
      return typeof raw === "string" && raw.trim() === ""
  }
}

/** Whether one row's value passes a complete rule. DataTable filters its columns with it. */
export function matches(
  type: FilterType,
  rule: FilterRule,
  raw: FilterValue
): boolean {
  if (takesNoValue(rule.operator)) {
    const blank = isBlank(type, raw)
    return rule.operator === "empty" ? blank : !blank
  }
  const [first = "", second = ""] = rule.values
  switch (type) {
    case "enum": {
      const has = (
        Array.isArray(raw) ? raw : raw == null ? [] : [String(raw)]
      ).some((value) => rule.values.includes(value))
      return rule.operator === "is_not" ? !has : has
    }
    case "boolean":
      return String(Boolean(raw)) === first
    case "number":
    case "money": {
      const want = Number(first)
      if (Number.isNaN(want)) return true
      // An empty value equals nothing, so only `neq` keeps it.
      if (raw == null || raw === "") return rule.operator === "neq"
      const have = Number(raw)
      switch (rule.operator) {
        case "eq":
          return have === want
        case "neq":
          return have !== want
        case "gt":
          return have > want
        case "gte":
          return have >= want
        case "lt":
          return have < want
        case "lte":
          return have <= want
      }
      return true
    }
    case "day": {
      const day = asDay(raw)
      if (!day) return false
      switch (rule.operator) {
        case "is":
          return day === first
        case "before":
          return day < first
        case "after":
          return day > first
        case "between":
          // Both ends count, and an empty end is open.
          return (!first || day >= first) && (!second || day <= second)
      }
      return true
    }
    default: {
      // Case doesn't split text: "acme" finds "Acme Payments".
      const text = (raw == null ? "" : String(raw)).toLowerCase()
      const want = first.trim().toLowerCase()
      switch (rule.operator) {
        case "contains":
          return text.includes(want)
        case "not_contains":
          return !text.includes(want)
        case "equals":
          return text === want
        case "starts":
          return text.startsWith(want)
        case "ends":
          return text.endsWith(want)
      }
      return true
    }
  }
}

/** The rows every complete filter passes (filters combine with AND), in their order. */
export function filterRows<Row>(
  rows: Row[],
  fields: readonly FilterField<Row>[],
  rules: readonly FilterRule[]
): Row[] {
  const active = rules.filter(isComplete).flatMap((rule) => {
    const field = fields.find((each) => each.id === rule.field)
    return field?.read ? [{ rule, field, read: field.read }] : []
  })
  if (active.length === 0) return rows
  return rows.filter((row) =>
    active.every(({ rule, field, read }) =>
      matches(field.type, rule, read(row))
    )
  )
}

/** The rule on `field`, if one is: a list reads a fixed filter's value with it. */
export const ruleOn = (rules: readonly FilterRule[], field: string) =>
  rules.find((rule) => rule.field === field)

/** `rules` with the rule on `field` replaced by `rule`, or removed when `rule` is null. One rule per field. */
export function withRule(
  rules: readonly FilterRule[],
  field: string,
  rule: FilterRule | null
): FilterRule[] {
  const at = rules.findIndex((each) => each.field === field)
  if (!rule) return rules.filter((each) => each.field !== field)
  if (at === -1) return [...rules, rule]
  return rules.map((each, index) => (index === at ? rule : each))
}
