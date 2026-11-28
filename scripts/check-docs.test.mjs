// A fail case and a pass case for each writing check of scripts/check-docs.mjs. Run: npm run test:docs
import assert from "node:assert/strict"
import { test } from "node:test"

import { CONVERTED, RETIRED_RULES, checkPage } from "./check-docs.mjs"

const PAGE = "patterns/fixture.md"
const OTHER = "patterns/other.md"
CONVERTED.add(PAGE)
RETIRED_RULES[PAGE] = [2]

/** A converted page around a body: a title, a lead, one principle section. */
const page = (body, lead = "A fixture is a page for the tests.") =>
  `# Fixture\n\n${lead}\n\n## Principles\n\n- One.\n- Two.\n- Three.\n\n${body}`

const ctx = () => ({
  generated: new Set(),
  examples: new Map(),
  picked: new Set(),
  inSite: new Set(),
  sentences: [],
  ruleHeads: [],
  // The page Other has rules 1 and 3, and Page Layout-like titles resolve to it.
  rules: new Map([
    [OTHER, new Set([1, 3])],
    [PAGE, new Set([1])],
    ["patterns/empty.md", new Set()],
  ]),
  titles: new Map([
    ["Other Page", [OTHER]],
    ["Empty", ["patterns/empty.md"]],
  ]),
})

/** The findings of one check on a page, as "level:line" strings. */
const found = (check, text, file = PAGE) =>
  checkPage(file, text, ctx())
    .filter((f) => f.check === check)
    .map((f) => `${f.level}:${f.message}`)

const errors = (check, text, file) =>
  found(check, text, file).filter((m) => m.startsWith("error:"))

test("hedge words are errors in prose, tables, and headings", () => {
  for (const word of [
    "should",
    "might",
    "try to",
    "consider",
    "we recommend",
    "ideally",
    "whenever possible",
    "recommended",
  ]) {
    const bad = page(
      `## Rules\n\n### 1. Keep one scroll\n\nPeople ${word} keep it.\n`
    )
    assert.equal(errors("hedge", bad).length, 1, word)
  }
  assert.equal(errors("hedge", page("- It should scroll.\n")).length, 1)
  assert.equal(
    errors("hedge", page("| A | B |\n|---|---|\n| One | Consider this |\n"))
      .length,
    1
  )
  assert.equal(errors("hedge", page("## Consider the scroll\n")).length, 1)
})

test("hedge words pass in code, quoted text, links, and plain instructions", () => {
  const ok = page(
    'Use `shouldFocus` here. The label says "You should save". See [Scrolling](consider.md).\n\nKeep one scroll.\n'
  )
  assert.equal(errors("hedge", ok).length, 0)
  // "required" is a warning only, a field may be required.
  assert.deepEqual(
    found("hedge", page("A required field shows an asterisk.\n")).map((m) =>
      m.slice(0, 7)
    ),
    ["warning"]
  )
})

test("contractions are errors in prose and table cells, and Do/Don't labels pass", () => {
  assert.equal(errors("contraction", page("People don't scroll.\n")).length, 1)
  assert.equal(
    errors("contraction", page("| A | B |\n|---|---|\n| It | Isn't here |\n"))
      .length,
    1
  )
  const ok = page(
    "- **Don't:** Open a page with a toolbar.\n\nPeople do not scroll. Use `can't` and \"Can't save\".\n"
  )
  assert.equal(errors("contraction", ok).length, 0)
})

test("a sentence over 30 words is an error, in prose and in a table cell", () => {
  const long = `${"word ".repeat(31).trim()}.`
  assert.equal(errors("long", page(`${long}\n`)).length, 1)
  assert.equal(
    errors("long", page(`| A | B |\n|---|---|\n| One | ${long} |\n`)).length,
    1
  )
  const edge = `Word ${"word ".repeat(28).trim()}.`
  assert.equal(errors("long", page(`${edge} ${edge}\n`)).length, 0)
  assert.equal(
    errors("long", page(`| A | B |\n|---|---|\n| One | ${edge} ${edge} |\n`))
      .length,
    0
  )
  // Exactly 30 words is a warning, as before.
  const thirty = `${"word ".repeat(30).trim()}.`
  assert.deepEqual(
    found("long", page(`${thirty}\n`)).map((m) => m.slice(0, 7)),
    ["warning"]
  )
})

test("a colon inside a sentence is an error; list colons and labels pass", () => {
  assert.equal(errors("colon", page("Use one scroll: the page's.\n")).length, 1)
  assert.equal(
    errors("colon", page("| A | B |\n|---|---|\n| One | Two: three |\n"))
      .length,
    1
  )
  assert.equal(errors("colon", page("## Keep: one scroll\n")).length, 1)
  const ok = page(
    '## Rules\n\n### 1. Keep one scroll\n\nSee the cases:\n\n- **Do:** Scroll.\n- **Don\'t:** Nest.\n\nThe label reads "Sales Rep: Prospects" and `a:b` at 10:30.\n'
  )
  assert.equal(errors("colon", ok).length, 0)
})

test("a rule number is unique and a retired one never comes back", () => {
  const dup = page("## Rules\n\n### 1. One\n\nText.\n\n### 1. Two\n\nText.\n")
  assert.equal(errors("rules", dup).filter((m) => /twice/.test(m)).length, 1)
  const back = page("## Rules\n\n### 1. One\n\nText.\n\n### 2. Two\n\nText.\n")
  assert.equal(errors("rules", back).filter((m) => /retired/.test(m)).length, 1)
  const ok = page("## Rules\n\n### 1. One\n\nText.\n\n### 3. Three\n\nText.\n")
  assert.equal(errors("rules", ok).length, 0)
  // A gap the registry does not know is a warning, so it is registered.
  const gap = page("## Rules\n\n### 1. One\n\nText.\n\n### 4. Four\n\nText.\n")
  assert.equal(found("rules", gap).filter((m) => /missing/.test(m)).length, 1)
  assert.equal(found("rules", ok).filter((m) => /missing/.test(m)).length, 0)
})

test("a citation points at a rule the page has, on any page", () => {
  // By title, converted or not.
  assert.equal(errors("citation", page("See Other Page 2.\n")).length, 1)
  assert.equal(errors("citation", page("See Other Page 3 and 1.\n")).length, 0)
  assert.equal(errors("citation", page("See Other Page 1, 4.\n")).length, 1)
  // By link, and in an unconverted page.
  const link = "# Old\n\nLead.\n\nSee [Other](other.md) 2.\n"
  assert.equal(errors("citation", link, "patterns/old.md").length, 1)
  const okLink = "# Old\n\nLead.\n\nSee [Other](other.md) 3.\n"
  assert.equal(errors("citation", okLink, "patterns/old.md").length, 0)
  // A page with no rules, and a link to another folder.
  assert.equal(errors("citation", page("See Empty 1.\n")).length, 1)
  assert.equal(
    errors("citation", page("See [Other](../patterns/other.md) 9.\n")).length,
    1
  )
  // Quantities, code, and quoted text are not citations.
  const ok = page(
    'Show Other Page 2 columns. Use `Other Page 2`. The label is "Other Page 2".\n'
  )
  assert.equal(errors("citation", ok).length, 0)
})

test("the lead names no prop, ARIA attribute, or value", () => {
  const lead = (text) => errors("lead", page("", text))
  assert.equal(lead("A sidebar with `collapsible` set.").length, 1)
  assert.equal(lead("A sidebar that sets `aria-label` on its nav.").length, 1)
  assert.equal(lead("A sidebar that sets aria-label on its nav.").length, 1)
  assert.equal(lead("A sidebar that is 16px wide.").length, 1)
  assert.equal(lead("A sidebar with --sidebar-width.").length, 1)
  assert.equal(lead("A sidebar in #0058cc.").length, 1)
  assert.equal(lead("A sidebar with ARIA roles.").length, 1)
  assert.equal(
    lead("A checkbox turns one option on or off, in a form that holds 2 layouts.").length,
    0
  )
  // No lead at all.
  assert.equal(
    errors("lead", "# Fixture\n\n## Principles\n\n- One.\n- Two.\n- Three.\n")
      .length,
    1
  )
})

test("an old name for a part is a warning, never an error", () => {
  const warn = found("part", page("Put it in the side nav and the modal.\n"))
  assert.equal(warn.length, 2)
  assert.ok(warn.every((m) => m.startsWith("warning:")))
  assert.equal(
    found("part", page("Put it in the sidebar and the dialog.\n")).length,
    0
  )
  assert.equal(found("part", page('Say "modal" and use `Modal`.\n')).length, 0)
})

test("an unconverted page gets none of the converted-only checks", () => {
  const old =
    "# Old\n\nLead.\n\n## Anatomy\n\nPeople should scroll, don't they.\n"
  assert.equal(errors("hedge", old, "patterns/old.md").length, 0)
  assert.equal(errors("lead", old, "patterns/old.md").length, 0)
})

test("a converted page may have one Reference section, after Rules and before Composition", () => {
  const ok = page(
    "## Rules\n\n### 1. One\n\nText.\n\n## Reference\n\n### Voice\n\nText.\n\n## Composition\n\n- Use `Button`.\n"
  )
  assert.equal(found("structure", ok).length, 0)
  const late = page(
    "## Composition\n\n- Use `Button`.\n\n## Reference\n\n### Voice\n\nText.\n"
  )
  assert.equal(
    found("structure", late).filter((m) => /out of order/.test(m)).length,
    1
  )
  const twice = page("## Reference\n\nA.\n\n## Reference\n\nB.\n")
  assert.equal(
    found("structure", twice).filter((m) => /twice/.test(m)).length,
    1
  )
})

/** A converted page with the given sections in front of Principles. */
const withBefore = (before) =>
  `# Fixture\n\nA fixture is a page for the tests.\n\n${before}## Principles\n\n- One.\n- Two.\n- Three.\n`

test("When to use and When not to use sit between the lead and Principles, in that order", () => {
  const ok = withBefore(
    "## When to use\n\n- One case.\n\n## When not to use\n\n- Another case, a [Combobox](combobox.md).\n\n"
  )
  assert.equal(found("structure", ok).length, 0)
  assert.equal(
    found("structure", withBefore("## When to use\n\n- One case.\n\n")).length,
    0
  )
  const swapped = withBefore(
    "## When not to use\n\n- A.\n\n## When to use\n\n- B.\n\n"
  )
  assert.equal(
    found("structure", swapped).filter((m) => /out of order/.test(m)).length,
    1
  )
  const late = `${withBefore("")}\n## When to use\n\n- B.\n`
  assert.equal(
    found("structure", late).filter((m) => /out of order/.test(m)).length,
    1
  )
  const twice = withBefore(
    "## When to use\n\n- A.\n\n## When to use\n\n- B.\n\n"
  )
  assert.equal(
    found("structure", twice).filter((m) => /twice/.test(m)).length,
    1
  )
})

test("a lead that points at another component is flagged, one that describes its subject passes", () => {
  const flagged = (text) =>
    found("lead", page("", text)).filter((m) => /the lead has/.test(m))
  for (const lead of [
    "A select picks one value from a list. Use a [Combobox](combobox.md) for long lists.",
    "A select picks one value from a list, [Combobox](combobox.md) instead.",
    "A select picks one value from a list. For more than 10 options, use a `Combobox`.",
    "A select picks one value from a list. See the Combobox for long lists.",
    "A select picks one value from a list. Use the Combobox for long lists.",
    "A checkbox is a yes or no. Use an alternative for a choice.",
    "Instead of a long list, a select picks one value.",
  ])
    assert.equal(flagged(lead).length > 0, true, lead)
  for (const lead of [
    "A select picks one value from a list.",
    "A select is used by the user to pick one value from a list.",
    "A `Select` shows its options in a menu, and a user opens it with the keyboard.",
    "A select picks one value. Seeing the list needs a click.",
    "A field is a label with a control. For a form, a field holds one value.",
  ])
    assert.equal(flagged(lead).length, 0, lead)
})

test("a converted component file may skip Principles, any other converted page may not", () => {
  const COMPONENT = "components/fixture.md"
  CONVERTED.add(COMPONENT)
  const only =
    "# Fixture\n\nA fixture is a page for the tests.\n\n## When to use\n\n- A case.\n\n## When not to use\n\n- Another case.\n"
  const missing = (file) =>
    found("structure", only, file).filter((m) => /missing/.test(m))
  assert.equal(missing(COMPONENT).length, 0)
  assert.equal(missing(PAGE).length, 1)
})

test("Options comes before Choosing a …, and each choice has one section of its own", () => {
  const options = "## Options\n\n### Variants\n\n| Variant | For |\n|---|---|\n| `default` | Save |\n\n"
  const variant = "## Choosing a variant\n\n| Case | Variant |\n|---|---|\n| Save | `default` |\n\n"
  const size = "## Choosing a size\n\n| Case | Size |\n|---|---|\n| A page | `default` |\n\n"
  const structure = (body) => found("structure", page(body))
  assert.equal(structure(options + variant + size).length, 0)
  assert.equal(structure(options).length, 0)
  assert.equal(
    structure(variant + options).filter((m) => /out of order/.test(m)).length,
    1
  )
  assert.equal(
    structure(options + size + size).filter((m) => /twice/.test(m)).length,
    1
  )
  const late = page(`## Rules\n\n### 1. One\n\nText.\n\n${options}`)
  assert.equal(
    found("structure", late).filter((m) => /out of order/.test(m)).length,
    1
  )
})
