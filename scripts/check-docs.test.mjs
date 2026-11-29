// A fail case and a pass case for each writing check of scripts/check-docs.mjs. Run: npm run test:docs
import assert from "node:assert/strict"
import { test } from "node:test"

import { CONVERTED, checkPage } from "./check-docs.mjs"
import { SITE_URL, SOON_LINE } from "./lib/site-map.mjs"

const PAGE = "patterns/fixture.md"
const OTHER = "patterns/other.md"
CONVERTED.add(PAGE)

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
  // Page titles, so a citation by title and number is found.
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
      `## Rules\n\n### Keep one scroll\n\nPeople ${word} keep it.\n`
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
    '## Rules\n\n### Keep one scroll\n\nSee the cases:\n\n- **Do:** Scroll.\n- **Don\'t:** Nest.\n\nThe label reads "Sales Rep: Prospects" and `a:b` at 10:30.\n'
  )
  assert.equal(errors("colon", ok).length, 0)
})

test("a rule has no number and appears once", () => {
  const numbered = page("## Rules\n\n### 1. One\n\nText.\n")
  assert.equal(
    errors("rules", numbered).filter((m) => /has a number/.test(m)).length,
    1
  )
  const dup = page("## Rules\n\n### One\n\nText.\n\n### One\n\nText.\n")
  assert.equal(errors("rules", dup).filter((m) => /twice/.test(m)).length, 1)
  const ok = page("## Rules\n\n### One\n\nText.\n\n### Two\n\nText.\n")
  assert.equal(errors("rules", ok).length, 0)
})

test("a citation by page and number is an error, on any page", () => {
  // By title, converted or not.
  assert.equal(errors("citation", page("See Other Page 2.\n")).length, 1)
  assert.equal(errors("citation", page("See Other Page 3 and 1.\n")).length, 1)
  assert.equal(errors("citation", page("See Empty 1.\n")).length, 1)
  // By link, in an unconverted page, and to another folder.
  const link = "# Old\n\nLead.\n\nSee [Other](other.md) 2.\n"
  assert.equal(errors("citation", link, "patterns/old.md").length, 1)
  assert.equal(
    errors("citation", page("See [Other](../patterns/other.md) 9.\n")).length,
    1
  )
  // In a table cell too.
  const cell = page("| Rule | Why |\n|---|---|\n| As [Other](other.md) 2 says. | It fits. |\n")
  assert.equal(errors("citation", cell).length, 1)
  // A link with the rule named in words is the form to use.
  const named = page("See the scroll rule on [Other](other.md).\n")
  assert.equal(errors("citation", named).length, 0)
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
    "## Rules\n\n### One\n\nText.\n\n## Reference\n\n### Voice\n\nText.\n\n## Composition\n\n- Use `Button`.\n"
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

test("principles: a component file warns past six and has no minimum, another page keeps three to six", () => {
  const COMPONENT = "components/fixture.md"
  CONVERTED.add(COMPONENT)
  const withPrinciples = (n) =>
    `# Fixture\n\nA fixture is a page for the tests.\n\n## Principles\n\n${Array.from({ length: n }, (_, i) => `- Item ${i}.`).join("\n")}\n`
  const count = (file, n) => found("principles", withPrinciples(n), file).length
  assert.equal(count(COMPONENT, 1), 0)
  assert.equal(count(COMPONENT, 6), 0)
  assert.equal(count(COMPONENT, 7), 1)
  assert.equal(count(PAGE, 2), 1)
  assert.equal(count(PAGE, 3), 0)
  assert.equal(count(PAGE, 7), 1)
})

test("a repeated sentence under When to use or When not to use is not flagged, elsewhere it is", () => {
  const sentence = "Use a combobox when people search a long list of records."
  const body = (section) =>
    `# Fixture\n\nA fixture is a page for the tests.\n\n## ${section}\n\n- ${sentence}\n`
  const run = (section) => {
    const c = ctx()
    checkPage("patterns/a.md", body(section), c)
    checkPage("patterns/b.md", body(section), c)
    return c.sentences.filter((s) => /combobox/.test(s.key)).length
  }
  assert.equal(run("When not to use"), 0)
  assert.equal(run("When to use"), 0)
  assert.equal(run("Rules"), 2)
})

test("the length target for a component file leaves room for Options and several rules, and flags a runaway page", () => {
  const COMPONENT = "components/fixture.md"
  CONVERTED.add(COMPONENT)
  const prose = (words) =>
    `# Fixture\n\nA fixture is a page for the tests.\n\n## Rules\n\n${Array.from({ length: words / 10 }, () => "Word ".repeat(9).trim() + ".").join("\n\n")}\n`
  assert.equal(found("length", prose(1600), COMPONENT).length, 0)
  assert.equal(found("length", prose(2400), COMPONENT).length, 1)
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
  const late = page(`## Rules\n\n### One\n\nText.\n\n${options}`)
  assert.equal(
    found("structure", late).filter((m) => /out of order/.test(m)).length,
    1
  )
})

test("a `soon` component's file holds the coming-soon line and no guidance, and only that file does", () => {
  const SOON = "components/soon-fixture.md"
  const soonCtx = () => ({ ...ctx(), soon: new Set([SOON]) })
  const soonFound = (text, file = SOON) =>
    checkPage(file, text, soonCtx())
      .filter((f) => f.check === "soon")
      .map((f) => f.message)
  const file = `# Fixture\n\nA fixture is a component for the tests.\n\n${SOON_LINE}\n`
  assert.equal(soonFound(file).length, 0)
  // Flagged but without the line, or with a guidance section.
  assert.equal(
    soonFound("# Fixture\n\nA fixture is a component for the tests.\n").length,
    1
  )
  assert.equal(soonFound(`${file}\n## Rules\n\nText.\n`).length, 1)
  // The line without the flag.
  assert.equal(soonFound(file, "components/other-fixture.md").length, 1)
})

test("Behavior sits after Principles and before The app decides, with only its own headings, in order", () => {
  const ok = page(
    "## Behavior\n\n### Layout and sizing\n\nIt sits in the middle.\n\n### Interaction\n\nEscape closes it.\n\n### States and feedback\n\n| State | What people see | What people can do |\n|---|---|---|\n| Working | A spinner | Wait |\n\n## The app decides\n\n- Which size it takes.\n"
  )
  assert.equal(found("structure", ok).length, 0)
  const plain = page("## Behavior\n\nIt fills its container.\n")
  assert.equal(found("structure", plain).length, 0)
  const early = `# Fixture\n\nA fixture is a page for the tests.\n\n## Behavior\n\nIt fills.\n\n## Principles\n\n- One.\n- Two.\n- Three.\n`
  assert.equal(
    found("structure", early).filter((m) => /out of order/.test(m)).length,
    1
  )
  const other = page("## Behavior\n\n### Looks\n\nIt is blue.\n")
  assert.equal(
    found("structure", other).filter((m) => /is not one of/.test(m)).length,
    1
  )
  const swapped = page(
    "## Behavior\n\n### Interaction\n\nA.\n\n### Layout and sizing\n\nB.\n"
  )
  assert.equal(
    found("structure", swapped).filter((m) => /out of order or appears twice/.test(m))
      .length,
    1
  )
})

test("SKILL.md links each page by its URL on the docs site, and that URL must reach a page the site serves", () => {
  const links = (text, file = "SKILL.md") => {
    const c = ctx()
    c.inSite.add("foundations/app-shell.md")
    return checkPage(file, text, c)
      .filter((f) => f.check === "link" && f.level === "error")
      .map((f) => f.message)
  }
  const skill = (body) => `# Skill\n\nWhat the skill is.\n\n${body}\n`
  // A page of the site map, an asset, the index, and a placeholder pass, in a link or a code span.
  assert.deepEqual(
    links(
      skill(
        `- [App Shell](${SITE_URL}/llms/foundations/app-shell.md)\n- [brand.example.css](${SITE_URL}/llms/assets/brand.example.css)\n- Fetch \`${SITE_URL}/llms.txt\`, then \`${SITE_URL}/llms/<path>.md\`.`
      )
    ),
    []
  )
  // A relative link fails in SKILL.md, which is read outside the docs site, and passes on a page.
  const relative = skill("- [App Shell](foundations/app-shell.md)")
  assert.equal(links(relative).filter((m) => /relative link/.test(m)).length, 1)
  assert.equal(
    links(relative, "patterns/fixture.md").filter((m) => /relative link/.test(m)).length,
    0
  )
  // A URL that names no page of the site map, or no file under assets/, fails on any page.
  for (const file of ["SKILL.md", "patterns/fixture.md"]) {
    assert.equal(links(skill(`- [Gone](${SITE_URL}/llms/foundations/gone.md)`), file).length, 1)
    assert.equal(links(skill(`- [CSS](${SITE_URL}/llms/assets/gone.css)`), file).length, 1)
  }
  // In SKILL.md, the hosted pages on another address fail, such as an old address after the site moved.
  assert.equal(
    links(skill("- Fetch `https://old-docs.example.com/llms.txt` first.")).length,
    1
  )
  assert.equal(
    links(skill("- Fetch `https://old-docs.example.com/llms.txt` first."), "patterns/fixture.md").length,
    0
  )
})
