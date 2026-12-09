import { test } from "node:test"
import assert from "node:assert/strict"
import { registerHooks } from "node:module"

// The filter model, run by Node as it is. filters.ts imports "@/lib/format", the repo's path alias, which Node does not
// know: this maps "@/" to the repo root and adds ".ts", as tsconfig's paths do.
const root = new URL("../../../", import.meta.url)
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) return next(new URL(`${specifier.slice(2)}.ts`, root).href, context)
    return next(specifier, context)
  },
})
const { OPERATORS, operatorsOf, isComplete, describeRule, matches, filterRows, withOperator } = await import("./filters.ts")

const empty = { field: "f", operator: "empty", values: [] }
const notEmpty = { field: "f", operator: "not_empty", values: [] }
const both = (type, raw) => [matches(type, empty, raw), matches(type, notEmpty, raw)]

test("Is empty and is not empty come last for text, number, money, enum and day, and boolean has neither", () => {
  for (const type of ["text", "number", "money", "enum", "day"])
    assert.deepEqual(
      OPERATORS[type].slice(-2),
      [
        { value: "empty", label: "is empty" },
        { value: "not_empty", label: "is not empty" },
      ],
      type
    )
  assert.deepEqual(OPERATORS.boolean, [{ value: "is", label: "is" }])
})

test("Only a nullable field offers is empty and is not empty", () => {
  for (const type of ["text", "number", "money", "enum", "day"]) {
    const plain = operatorsOf({ type }).map((each) => each.value)
    assert.ok(!plain.includes("empty") && !plain.includes("not_empty"), `${type} without nullable`)
    const nullable = operatorsOf({ type, nullable: true }).map((each) => each.value)
    assert.deepEqual(nullable.slice(-2), ["empty", "not_empty"], `${type} with nullable`)
  }
  assert.deepEqual(
    operatorsOf({ type: "boolean", nullable: true }).map((each) => each.value),
    ["is"]
  )
})

test("A rule already on is empty keeps it in its field's operators, so its select can show it", () => {
  const values = operatorsOf({ type: "day" }, "empty").map((each) => each.value)
  assert.ok(values.includes("empty"))
  assert.ok(!values.includes("not_empty"))
})

test("A rule on is empty or is not empty is complete with no values, and a chip reads its operator alone", () => {
  assert.equal(isComplete(empty), true)
  assert.equal(isComplete(notEmpty), true)
  assert.equal(describeRule({ type: "day" }, empty), "is empty")
  assert.equal(describeRule({ type: "text" }, notEmpty), "is not empty")
  // Other operators still need a value.
  assert.equal(isComplete({ field: "f", operator: "is", values: [] }), false)
})

test("Text: null, undefined, and text that is empty after trimming are empty", () => {
  for (const raw of [null, undefined, "", "   "]) assert.deepEqual(both("text", raw), [true, false], JSON.stringify(raw))
  assert.deepEqual(both("text", "Acme"), [false, true])
  assert.deepEqual(both("text", " a "), [false, true])
})

test("Number and money: null, undefined and \"\" are empty, and 0 is a value", () => {
  for (const type of ["number", "money"]) {
    for (const raw of [null, undefined, ""]) assert.deepEqual(both(type, raw), [true, false], `${type} ${JSON.stringify(raw)}`)
    assert.deepEqual(both(type, 0), [false, true], `${type} 0`)
    assert.deepEqual(both(type, "0"), [false, true], `${type} "0"`)
    assert.deepEqual(both(type, 250000), [false, true], `${type} 250000`)
  }
})

test("Enum: [] and nothing are empty", () => {
  for (const raw of [[], null, undefined, ""]) assert.deepEqual(both("enum", raw), [true, false], JSON.stringify(raw))
  assert.deepEqual(both("enum", ["lead"]), [false, true])
  assert.deepEqual(both("enum", "lead"), [false, true])
})

test("Day: a missing day, or one it cannot read, is empty", () => {
  for (const raw of [null, undefined, "", "not a day", new Date(Number.NaN)])
    assert.deepEqual(both("day", raw), [true, false], String(raw))
  assert.deepEqual(both("day", "2026-11-03"), [false, true])
  assert.deepEqual(both("day", "2026-11-03T20:05:00Z"), [false, true])
  assert.deepEqual(both("day", new Date("2026-11-03T20:05:00Z")), [false, true])
})

test("filterRows keeps only the blank rows under is empty, and the rest under is not empty", () => {
  const rows = [{ created: "2026-11-03" }, { created: null }, { created: "" }, { created: "2026-10-01" }]
  const fields = [{ id: "created", label: "Created", type: "day", nullable: true, read: (row) => row.created }]
  assert.equal(filterRows(rows, fields, [{ ...empty, field: "created" }]).length, 2)
  assert.deepEqual(
    filterRows(rows, fields, [{ ...notEmpty, field: "created" }]).map((row) => row.created),
    ["2026-11-03", "2026-10-01"]
  )
})

test("A rule read back from a page's address, with no values, still narrows the list", () => {
  // An address holds a rule as text; is empty has nothing after its operator.
  const address = new URLSearchParams({ created: "empty" }).toString()
  const [[field, operator]] = [...new URLSearchParams(address)]
  const rule = { field, operator, values: [] }
  assert.equal(isComplete(rule), true)
  const fields = [{ id: "created", label: "Created", type: "day", nullable: true, read: (row) => row.created }]
  assert.deepEqual(filterRows([{ created: null }, { created: "2026-11-03" }], fields, [rule]), [{ created: null }])
})

test("Switching to is empty or is not empty clears the value, and switching back starts with none", () => {
  const rule = { field: "created", operator: "is", values: ["2026-11-03"] }
  const cleared = withOperator(rule, "empty")
  assert.deepEqual(cleared, { field: "created", operator: "empty", values: [] })
  assert.deepEqual(withOperator(cleared, "not_empty").values, [])
  assert.deepEqual(withOperator(cleared, "is").values, [])
  assert.deepEqual(withOperator(cleared, "between").values, ["", ""])
  assert.deepEqual(withOperator({ ...rule, operator: "between", values: ["2026-11-01", "2026-11-30"] }, "empty").values, [])
})

// Labels users see live in filters.ts only (OPERATORS, and the retired gt and lt), so these tests read them from there
// and check their form, not their wording: a relabel changes filters.ts alone.
const TYPES = ["text", "number", "money", "enum", "day", "boolean"]
const WORDS = /^[a-z]+( [a-z]+)*$/

test("Every operator's label is lowercase words, never a symbol such as = ≠ > ≥ < ≤", () => {
  const labels = TYPES.flatMap((type) => OPERATORS[type].map((each) => [type, each.label]))
  // The retired gt and lt, which show only on a rule that still uses them.
  for (const type of ["number", "money"])
    for (const current of ["gt", "lt"])
      labels.push(...operatorsOf({ type }, current).map((each) => [`${type} with ${current}`, each.label]))
  for (const [type, label] of labels)
    assert.match(label, WORDS, `${type}: "${label}" must be lowercase words; write the comparison out, such as "is not" for ≠`)
})

test("Number and money offer eq, neq, gte and lte, then empty and not_empty, and no longer gt or lt", () => {
  for (const type of ["number", "money"])
    assert.deepEqual(
      OPERATORS[type].map((each) => each.value),
      ["eq", "neq", "gte", "lte", "empty", "not_empty"],
      type
    )
})

test("A rule still on gt or lt keeps it in its select, before gte or lte, and its chip and its filtering still work", () => {
  for (const type of ["number", "money"]) {
    const gt = operatorsOf({ type }, "gt").map((each) => each.value)
    assert.deepEqual(gt, ["eq", "neq", "gt", "gte", "lte"], `${type} with gt`)
    const lt = operatorsOf({ type }, "lt").map((each) => each.value)
    assert.deepEqual(lt, ["eq", "neq", "gte", "lt", "lte"], `${type} with lt`)
    const label = operatorsOf({ type }, "gt").find((each) => each.value === "gt").label
    assert.ok(describeRule({ type }, { field: "f", operator: "gt", values: ["700"] }).startsWith(`${label} `), `${type} chip`)
    assert.equal(matches(type, { field: "f", operator: "gt", values: ["700"] }, 701), true)
    assert.equal(matches(type, { field: "f", operator: "gt", values: ["700"] }, 700), false)
    assert.equal(matches(type, { field: "f", operator: "lt", values: ["700"] }, 699), true)
    assert.equal(matches(type, { field: "f", operator: "lt", values: ["700"] }, 700), false)
  }
})
