import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListToolbar, NoResults } from "@/components/ui/list-toolbar/list-toolbar"
import { filterRows, type FilterField, type FilterRule } from "@/components/ui/list-toolbar/filters"

// Test-only stories for tests/behavior/list-toolbar.spec.ts: states no story in components/ui/list-toolbar shows.
const meta: Meta = {
  title: "Tests/List Toolbar",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
}

export default meta
type Story = StoryObj

type Prospect = { name: string; stage: string }
const PROSPECTS: Prospect[] = [
  { name: "Harbor Coffee", stage: "lead" },
  { name: "Parkway Auto", stage: "proposal" },
]
const FIELDS: FilterField<Prospect>[] = [
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    all: "All stages",
    options: [
      { value: "lead", text: "Lead" },
      { value: "proposal", text: "Proposal" },
      { value: "won", text: "Won" },
    ],
    read: (row) => row.stage,
  },
]

/**
 * A list with filters and no search, whose Stage filter is on Won, which no prospect is in, so it shows No Results with
 * Clear Filters.
 */
export const FiltersMatchNothing: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([{ field: "stage", operator: "is", values: ["won"] }])
    const rows = filterRows(PROSPECTS, FIELDS, rules)
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar filters={{ fields: FIELDS, form: "simple", value: rules, onChange: setRules }} />
        {rows.length === 0 ? (
          <NoResults className="surface" by="filters" onClear={() => setRules([])} />
        ) : (
          <ul>
            {rows.map((row) => (
              <li key={row.name}>{row.name}</li>
            ))}
          </ul>
        )}
      </div>
    )
  },
}

const STATES = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia"]

// Long choices, as an app's alert parameters, past the list's cap: 12 of them, so a search shows above them.
const PARAMETERS = [
  "P198 · Excessive Declined Authorizations in a Rolling 24-Hour Window",
  "P201 · Card Not Present Volume Above the Merchant's Ninety-Day Average",
  "P207 · Refund Ratio",
  "P212 · Chargeback Ratio Above the Network Threshold for Two Months",
  "P215 · Duplicate Transactions",
  "P220 · Split Sales",
  "P224 · Round-Dollar Authorizations",
  "P230 · Cross-Border Spike",
  "P233 · After-Hours Sales",
  "P241 · Manual Key Entry Share",
  "P246 · Velocity per Card",
  "P250 · BIN Attack Pattern",
].map((text, at) => ({ value: text.slice(0, 4), text, count: 102 + at * 37 }))

/**
 * Filters whose value lists are on either side of the search threshold: State has 10 choices (a search above them),
 * Status 2 (none), and Active is a yes or no. Parameter has 12 long choices, past the list's width cap, each with a three-digit count, and Rule the same with the cap off (`maxWidth: false`). Status is on with
 * no value, so its row reads Pick a value.
 */
export const ChoiceLists: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "state", operator: "is", values: ["Alaska"] },
      { field: "status", operator: "is", values: [] },
      { field: "active", operator: "is", values: [] },
      { field: "parameter", operator: "is", values: [] },
      { field: "rule", operator: "is", values: [] },
    ])
    return (
      <ListToolbar
        filters={{
          fields: [
            { id: "state", label: "State", type: "enum", options: STATES.map((value) => ({ value, text: value })) },
            {
              id: "status",
              label: "Status",
              type: "enum",
              options: [
                { value: "open", text: "Open" },
                { value: "closed", text: "Closed" },
              ],
            },
            { id: "active", label: "Active", type: "boolean" },
            { id: "parameter", label: "Parameter", type: "enum", options: PARAMETERS },
            { id: "rule", label: "Rule", type: "enum", options: PARAMETERS, maxWidth: false },
          ],
          value: rules,
          onChange: setRules,
        }}
      />
    )
  },
}

type Merchant = { name: string; stage: string; volume: number }
const MERCHANTS: Merchant[] = Array.from({ length: 40 }, (_, at) => ({
  name: `Merchant ${at + 1}`,
  stage: ["lead", "proposal", "won"][at % 3],
  volume: (at + 1) * 10000,
}))
const STAGE: FilterField<Merchant> = { ...(FIELDS[0] as unknown as FilterField<Merchant>), read: (row) => row.stage }
const VOLUME: FilterField<Merchant> = { id: "volume", label: "Annual Volume", type: "money", read: (row) => row.volume }

/** Advanced filters with Stage on Proposal (13 of 40 rows), with the count of rows the list shows under the toolbar. */
export const Counted: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([{ field: "stage", operator: "is", values: ["proposal"] }])
    const rows = filterRows(MERCHANTS, [STAGE, VOLUME], rules)
    return (
      <div className="flex flex-col gap-3">
        <ListToolbar filters={{ fields: [STAGE, VOLUME], value: rules, onChange: setRules }} />
        <p data-rows-shown="">{rows.length} rows</p>
      </div>
    )
  },
}

/** Twelve filters on, more than the phone's sheet shows at once, so its list scrolls under the fixed footer. */
export const LongFilterList: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>(
      Array.from({ length: 12 }, (_, at) => ({ field: "volume", operator: "gte", values: [String((at + 1) * 1000)] }))
    )
    return <ListToolbar filters={{ fields: [STAGE, VOLUME], value: rules, onChange: setRules }} />
  },
}

type Lead = { name: string; created: string | null; stage: string }
// Three of eight leads have no Created day, as imported leads often do.
const LEADS: Lead[] = [
  { name: "Harbor Coffee", created: "2026-11-03", stage: "lead" },
  { name: "Parkway Auto", created: null, stage: "proposal" },
  { name: "Lakeside Grocers", created: "2026-10-21", stage: "won" },
  { name: "Summit Dental", created: "", stage: "lead" },
  { name: "Northwind Books", created: "2026-09-14", stage: "proposal" },
  { name: "Cedar Florist", created: null, stage: "lead" },
  { name: "Bayview Bakery", created: "2026-11-18", stage: "won" },
  { name: "Ridge Outfitters", created: "2026-08-30", stage: "lead" },
]
const LEAD_FIELDS: FilterField<Lead>[] = [
  { id: "created", label: "Created", type: "day", nullable: true, read: (row) => row.created },
  { ...(FIELDS[0] as unknown as FilterField<Lead>), read: (row) => row.stage },
]

/**
 * Advanced filters on a Created day that three of eight leads have none of, so Created offers is empty and is not
 * empty; Stage is never blank, so it does not. The leads the filters leave are listed under the toolbar.
 */
export const BlankDays: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([])
    const rows = filterRows(LEADS, LEAD_FIELDS, rules)
    return (
      <div className="flex flex-col gap-3">
        <ListToolbar filters={{ fields: LEAD_FIELDS, value: rules, onChange: setRules }} />
        <ul aria-label="Leads">
          {rows.map((row) => (
            <li key={row.name}>{row.name}</li>
          ))}
        </ul>
      </div>
    )
  },
}
