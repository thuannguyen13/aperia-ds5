// A fail case and a pass case for each writing check of scripts/check-docs.mjs. Run: npm run test:docs
import assert from "node:assert/strict"
import { test } from "node:test"

import { CONVERTED, checkBareSizeGenerated, checkHouseStyle, checkExampleText, checkMdxTables, checkPage, checkPagerFences } from "./check-docs.mjs"
import { SITE_URL, NO_GUIDANCE_LINE } from "./lib/site-map.mjs"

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
  // "required" is never flagged: a field may be required, and a machine cannot tell.
  assert.deepEqual(found("hedge", page("A required field shows an asterisk.\n")), [])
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
  // The no-guidance line is the Preview label's fixed wording; the same colon elsewhere is still an error.
  assert.equal(errors("colon", page(`${NO_GUIDANCE_LINE}\n`)).length, 0)
  assert.equal(errors("colon", page("Preview: this page has a colon.\n")).length, 1)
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

test("an old name for a part is an error, except in a page's title and on Copy", () => {
  const bad = found("part", page("Put it in the side nav and the modal.\n"))
  assert.equal(bad.length, 2)
  assert.ok(bad.every((m) => m.startsWith("error:")))
  assert.match(bad[1], /the shared name is "dialog"/)
  assert.equal(found("part", "# Separator\n\nLead.\n", "components/separator.md").length, 0)
  assert.equal(found("part", page("| Below, modal, panel | Does not name the part |\n|---|---|\n"), "foundations/copy.md").length, 0)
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

test("no word limit: a long sentence and a long page are judged by the writer, not counted", () => {
  const sentence = `${"word ".repeat(60).trim()}.`
  assert.equal(found("long", page(`${sentence}\n`)).length, 0)
  assert.equal(found("long", page(`| A | B |\n|---|---|\n| One | ${sentence} |\n`)).length, 0)
  const COMPONENT = "components/fixture.md"
  CONVERTED.add(COMPONENT)
  const body = `# Fixture\n\nA fixture is a page for the tests.\n\n## Rules\n\n${Array.from({ length: 300 }, () => "Word ".repeat(9).trim() + ".").join("\n\n")}\n`
  assert.equal(found("length", body, COMPONENT).length, 0)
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

test("a no-guidance component's file holds the no-guidance line and no guidance, and only that file does", () => {
  const SOON = "components/soon-fixture.md"
  const soonCtx = () => ({ ...ctx(), soon: new Set([SOON]) })
  const soonFound = (text, file = SOON) =>
    checkPage(file, text, soonCtx())
      .filter((f) => f.check === "soon")
      .map((f) => f.message)
  const file = `# Fixture\n\nA fixture is a component for the tests.\n\n${NO_GUIDANCE_LINE}\n`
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
        `- [App Shell](${SITE_URL}/llms/foundations/app-shell.md)\n- Fetch \`${SITE_URL}/llms.txt\`, then \`${SITE_URL}/llms/<path>.md\`.`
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

test("SKILL.md links a page, never a section of it", () => {
  const named = (body, file = "SKILL.md") => {
    const c = ctx()
    c.inSite.add("components/card.md")
    return checkPage(file, `# Skill\n\nWhat the skill is.\n\n${body}\n`, c).filter((f) =>
      /names a section of a page/.test(f.message)
    ).length
  }
  const card = `${SITE_URL}/llms/components/card.md`
  // The page alone, and a table row that goes on after its link, pass.
  assert.equal(named(`- [ ] A card sits inside another card ([Card](${card})).`), 0)
  assert.equal(named(`| A group | [\`Card\`](${card}), with a header only when nothing else names the group |`), 0)
  assert.equal(named(`- Read [Card](${card}), then [Card](${card}).`), 0)
  // A section after the link, an anchor, a section in the sentence, or "the … rule on" fails.
  assert.equal(named(`- [ ] A card sits inside another card ([Card](${card}), When not to use).`), 1)
  assert.equal(named(`- [ ] A touch target is small ([Card](${card}), the touch target rule).`), 1)
  assert.equal(named(`- Place it where [Card](${card}), Choosing a place, says.`), 1)
  assert.equal(named(`- [ ] A row has an Open button, against the row-actions rule on [Card](${card}).`), 1)
  assert.equal(named(`- [ ] A card sits inside another card ([Card](${card}#when-not-to-use)).`), 1)
  // A page may link a section of another page.
  assert.equal(named(`- See [Card](${card}#when-not-to-use).`, "patterns/fixture.md"), 0)
})

// ── The owner's corrections (2026-11-29). Each fail case is the owner's own example; each pass case is from a page the
// owner reviewed (Overview, Get Started, Accessibility, Copy, App Shell, Page Layout, Select, Dialog).

test("a lead that says what its subject is is an error, a lead that says what it does for people passes", () => {
  const purpose = (lead, file) => found("purpose", page("", lead), file)
  assert.equal(purpose("A dialog is a window over the page for a focused task.", "components/dialog.md").length, 1)
  assert.equal(purpose("A form sheet is a sheet with a form in its body.").length, 1)
  assert.ok(purpose("A sort control is the one button that opens a panel.")[0].startsWith("error:"))
  for (const lead of [
    "A dialog brings a focused task into view without taking people away from the current page.",
    "A select lets people pick one value from a list of options that stays out of the way until they need it.",
    "Color shows people what is content, what is an action, and what only frames them, in Light and in Dark.",
    "Page layout places a page's sections in the page column, the area under the pane header that scrolls.",
    "An empty state tells people that a place has nothing in it and what they can do about it.",
  ])
    assert.equal(purpose(lead).length, 0, lead)
  // Overview and Get Started have their own form.
  assert.equal(purpose("Aperia's design language is the shared set of foundations.", "overview.md").length, 0)
})

test("reader roles, app domains, titles, and coding agents are errors on a people page", () => {
  const audience = (body, file) => errors("audience", page(body), file)
  for (const body of [
    "These pages are for designers, product owners, and developers.",
    "A product manager reads it.",
    "QA checks each state.",
    "The apps are enterprise finance and AI tools.",
    "It is not for consumer apps.",
    "The VP of Design approved it.",
    "Coding agents read this page first.",
  ])
    assert.ok(audience(body).length >= 1, body)
  // The guides name their readers, For Developers talks about agents, and a link names a guide by its title.
  assert.equal(audience("Designers and developers start here.", "overview.md").length, 0)
  assert.equal(audience("Coding agents read these pages.", "get-started/for-developers.md").length, 0)
  assert.equal(
    audience("Load Inter in the app. See [For Developers](../get-started/for-developers.md). Aperia's UI Style Guide V4.3 sets the words.").length,
    0
  )
  assert.equal(audience('People see a "Enterprise" plan and `agent` in code.').length, 0)
  // SKILL.md is for agents.
  assert.equal(audience("Coding agents read the pages.", "SKILL.md").length, 0)
})

test("a condition every screen meets is an error", () => {
  assert.equal(errors("condition", page("The sidebar sits on every screen after sign-in.\n")).length, 1)
  assert.equal(errors("condition", page("Once people are logged in, the shell shows.\n")).length, 1)
  assert.equal(errors("condition", page("The sidebar sits on every screen.\n")).length, 0)
})

test("\"the page\" where the window is meant is an error", () => {
  for (const body of [
    "A dialog opens over a dimmed page.",
    "A sheet dims the page behind it.",
    "The page dims while the sheet is open.",
  ])
    assert.equal(errors("window", page(body)).length, 1, body)
  assert.equal(
    errors("window", page("A sheet opens over every pane, and the window dims behind it. It does not dim the page column's tiles.")).length,
    0
  )
})

test("a Do or a Don't for one named screen is an error, general words with an example after such as pass", () => {
  const named = (verdict) => found("named-screen", page(`## Rules\n\n### Open forms in a sheet\n\nText.\n\n- ${verdict}\n`))
  assert.equal(named("**Do:** Open Add Contact and Edit Contact in the same sheet.").length, 1)
  assert.equal(named("**Don't:** Put Add Contact's four fields in a dialog.").length, 1)
  assert.equal(named("**Do:** Show the Add Prospect form's own fields with no Add row.").length, 1)
  for (const verdict of [
    "**Do:** Open a record's form in a sheet, such as Add Contact.",
    "**Do:** Put Add Prospect at the right end of the list toolbar.",
    '**Do:** Write "Add Contact" on a new list when the app\'s other lists say "Add".',
    "**Do:** Reopen a closed form empty after Discard Changes, such as an Add Note sheet.",
    "**Don't:** Open the Other Page dialog from a menu.",
  ])
    assert.equal(named(verdict).length, 0, verdict)
})

test("code in Behavior, and a rule that is a code instruction, are flagged; a token pill and a named prop are not", () => {
  const code = (body) => found("code-place", page(body))
  assert.ok(code("## Behavior\n\nA `link` badge underlines.\n")[0].startsWith("error:"))
  assert.equal(code("## Behavior\n\n| State | What people see |\n|---|---|\n| Open | `rows` grow |\n").length, 1)
  // A heading that is code is an error.
  assert.equal(errors("code-place", page("## Rules\n\n### Set `required` on the group\n\nText.\n")).length, 1)
  assert.equal(errors("code-place", page("## Rules\n\n### Import charts from the chart subpath\n\nText.\n")).length, 1)
  // A prop set to a value under Rules is code.
  assert.equal(code("## Rules\n\n### Take a ZIP code as text\n\nUse `inputMode=\"numeric\"` for a code.\n").length, 1)
  // Accessibility's rules name a prop, a class, or a component, and Page Layout's principles a container step.
  const ok = page(
    "## Rules\n\n### Keep the focus line\n\nBuild a row as an `opensOnClick` row. A control takes a `focus-visible` ring.\n\n- **Don't:** Remove the outline with `outline-none`.\n- **Do:** Open page 4 from a link that carries it, such as `?page=4`.\n\n## Composition\n\n- Use `inputMode=\"numeric\"`.\n"
  ).replace("## Principles\n\n- One.", "## Principles\n\n- A split stacks under `@min-page-lg`.")
  assert.deepEqual(code(ok), [])
})

test("filler under The app decides is an error; a choice the app makes passes", () => {
  const decides = (bullet) => errors("decides", page(`## The app decides\n\n- ${bullet}\n`))
  for (const bullet of ["Which items the menu lists.", "What the dialog holds between its header and its footer.", "What it holds."])
    assert.equal(decides(bullet).length, 1, bullet)
  for (const bullet of [
    "Which sections a page has after its page header, such as a row of tiles.",
    "Which pages the top bar lists, in a shell without a sidebar.",
    "What an empty list shows.",
    "Whether the dialog has a description under its title.",
  ])
    assert.equal(decides(bullet).length, 0, bullet)
})

test("a removed component or pattern page, named as a page or in code, is an error; the plain words pass", () => {
  for (const body of [
    "Use a Drawer on a phone.",
    "Show the time with `RelativeTime`.",
    "See People and Pictures for avatars.",
    "See [History](history.md) for the feed.",
    "Put the record's facts on the Details page.",
    "A Carousel shows the products.",
    "See the row-actions rule on [Tables](../patterns/tables.md).",
    "Follow the Tables page for a row's actions.",
  ])
    assert.ok(errors("removed", page(body)).length >= 1, body)
  assert.equal(
    errors("removed", page("Sort by a column and a direction. Show a record's details and its history. Hide those facts in a tab named Details. Tables and boards share the toolbar.")).length,
    0
  )
})

test("a row of a Choosing table that is a question is an error", () => {
  const choosing = (row) => errors("choosing", page(`## Choosing a size\n\n| Rule | Why |\n|---|---|\n${row}\n`))
  assert.equal(choosing("| Is it on a table row? | Short rows fit more. |").length, 1)
  assert.equal(choosing("| Use `sm` on a table row. | Short rows fit more. |").length, 0)
  assert.equal(choosing('| Use `default` for "Delete Project?". | It is a confirmation. |').length, 0)
})

test("a When not to use bullet that sends people to a component it never links is an error", () => {
  const alt = (body) => {
    const c = ctx()
    c.titles.set("Combobox", ["components/combobox.md"])
    c.titles.set("Toggle Group", ["components/toggle-group.md"])
    return checkPage("components/fixture.md", `# Fixture\n\nA fixture lets people test.\n\n## When not to use\n\n${body}\n`, c)
      .filter((f) => f.check === "alternative")
      .map((f) => f.level)
  }
  assert.deepEqual(alt("- For more than 10 options, use a Combobox."), ["error"])
  // Select: the second bullet names the Combobox the first one linked.
  assert.deepEqual(
    alt("- For more than 10 options, use a [Combobox](combobox.md).\n- For a list people add to, use a Combobox with an Add row."),
    []
  )
  // A view named in an example is a word on the screen, not the alternative.
  assert.deepEqual(alt("- For a pick between views, such as Board and Table, use a [Toggle Group](toggle-group.md)."), [])
})

test("an Options table covers one option: no size column beside another option, no other option in a size table", () => {
  const options = (heading, columns) =>
    page(
      `## Options\n\n### ${heading}\n\n| ${columns.join(" | ")} |\n|${columns.map(() => "---").join("|")}|\n| ${columns.map(() => "x").join(" | ")} |\n`
    )
  // The owner's correction on Sheet: sides and sizes in one table.
  const mixed = errors("options-table", options("Sides", ["Side", "Size", "For"]))
  assert.equal(mixed.length, 1)
  assert.match(mixed[0], /An Options table covers one option\. Put sizes in their own Sizes table/)
  assert.equal(errors("options-table", options("Variants", ["Variant", "Width", "For"])).length, 1)
  assert.equal(errors("options-table", options("Kinds", ["Kind", "Dimensions", "For"])).length, 1)
  // The reverse: a table about sizes that names another option.
  assert.equal(errors("options-table", options("Sizes", ["Size", "Side", "For"])).length, 1)
  assert.equal(errors("options-table", options("Trigger sizes", ["Size", "Orientation", "For"])).length, 1)
  // Tables about size pass, whatever their size column is called.
  for (const [heading, columns] of [
    ["Sizes", ["Size", "Height", "For"]],
    ["Entry sizes", ["Size", "Height", "For"]],
    ["Control heights", ["Height", "Controls", "For"]],
    ["Popover widths", ["Width", "For"]],
    ["Widths", ["Width", "Fills", "For"]],
    ["Sizes", ["Size", "Step", "For"]],
    ["Sides", ["Side", "Opens from", "For"]],
  ])
    assert.equal(errors("options-table", options(heading, columns)).length, 0, heading)
  // Only Options tables: a lookup table elsewhere may hold sizes beside anything.
  assert.equal(
    errors(
      "options-table",
      page("## Reference\n\n### Sides\n\n| Side | Size | For |\n|---|---|---|\n| x | x | x |\n")
    ).length,
    0
  )
})

test("an Options table that names another option in a later column is an error, whatever the two options are", () => {
  const options = (heading, columns) =>
    page(
      `## Options\n\n### ${heading}\n\n| ${columns.join(" | ")} |\n|${columns.map(() => "---").join("|")}|\n| ${columns.map(() => "x").join(" | ")} |\n`
    )
  // Sheet's table before the owner's correction, as it was.
  const sheet = page(
    "## Options\n\n### Sides\n\n| Side | Size | For |\n|---|---|---|\n| `right` | 576 wide, full height | A record's details or a preview, such as a note's full text |\n| `left` | 576 wide, full height | A panel that opens from a button at the start of the screen |\n| `bottom` | The screen's width, up to 85% of its height | A panel that opens from a bar at the bottom of the screen |\n| `top` | The screen's width, up to 85% of its height | A panel that opens from a bar at the top of the screen |\n"
  )
  assert.equal(errors("options-table", sheet).length, 1)
  // Two options neither of which is a size.
  for (const [heading, columns] of [
    ["Sides", ["Side", "Alignment", "For"]],
    ["Variants", ["Variant", "Side", "For"]],
    ["Orientations", ["Orientation", "Variant", "For"]],
    ["Shapes", ["Shape", "Kind", "For"]],
    ["Media", ["Variant", "Max width", "For"]],
  ]) {
    const mixed = errors("options-table", options(heading, columns))
    assert.equal(mixed.length, 1, heading)
    assert.match(mixed[0], /An Options table covers one option\./)
  }
  // The first column names the table's own option, even when the heading names the part it belongs to.
  for (const [heading, columns] of [
    ["Media", ["Variant", "Holds", "For"]],
    ["Frames", ["Variant", "Frame", "For"]],
    ["Alignments", ["Align", "The menu's edge", "For"]],
    ["Upload states", ["State", "Where the file is", "For"]],
    ["Line heights", ["Line height", "With", "For"]],
  ])
    assert.equal(errors("options-table", options(heading, columns)).length, 0, heading)
})

test("a size in Layout and sizing names the screen it holds on, when Behavior says the component changes with the screen", () => {
  const behavior = (layout, more = "") =>
    page(
      `## Behavior\n\n### Layout and sizing\n\n- On a phone, a sheet from any edge fills the screen.\n${layout}\n\n### Interaction\n\n${more || "- Escape closes it."}\n`
    )
  const sized = (text) => errors("size-screen", text)
  // Sheet's sizes before the owner's correction: true from the tablet width up only.
  const old = sized(
    behavior(
      "- A sheet from the left or right is 576 wide and as tall as the screen less its margin, however little it holds. A sheet from the top or bottom spans the screen's width and is as tall as its content, up to 85% of the screen's height."
    )
  )
  assert.equal(old.length, 1)
  assert.match(old[0], /"576 wide"/)
  assert.match(old[0], /Say which screen this size holds on, such as "On a phone", "From the tablet width up" or "Below the medium width", or "at every width" when it does not change\./)
  // The same sizes with their screen, in the bullet or the paragraph.
  for (const said of [
    "- From the tablet width up, a sheet from the left or right is 576 wide. A sheet from the top or bottom is up to 85% of the screen's height.",
    "- A dialog is as tall as its content, up to the screen's height less 24, at every width.",
    "- Below 768 wide, the panel is 288 wide.",
    "- Below the medium width, the panel is 288px wide.",
    "- On a touch screen, each heading is at least 44 tall.",
    "- A popover is 720 wide, or the window's width less 32 in a narrower window.",
  ])
    assert.equal(sized(behavior(said)).length, 0, said)
  // Counts, and sizes of nothing, are not sizes.
  assert.equal(
    sized(behavior("- The year list runs from 100 years back to 10 ahead.\n- A record shows up to three actions.\n- Up to 3 toasts show.")).length,
    0
  )
  // Only Layout and sizing: a number of milliseconds or a size in Interaction is not checked here.
  assert.equal(sized(behavior("- A sheet floats.", "- A card opens after 700 milliseconds, 288 wide.")).length, 0)
  // A Behavior with no ### headings is read whole.
  assert.equal(sized(page("## Behavior\n\n- On a phone, the stack spans the top of the screen.\n- A toast is 356 wide.\n")).length, 1)
  // A page whose Behavior never says it changes with the screen, or says only that it does not, is not read.
  assert.equal(sized(page("## Behavior\n\n### Layout and sizing\n\n- A tooltip is as wide as its text, up to 320 wide.\n")).length, 0)
  assert.equal(
    sized(page("## Behavior\n\n### Layout and sizing\n\n- A cell's text past 320 wide ends in an ellipsis.\n- The box scrolls sideways, on a phone too.\n- A group keeps its size on a phone.\n")).length,
    0
  )
})

test("Typography shows size and weight only, never a color class or token", () => {
  const TYPOGRAPHY = "foundations/typography.md"
  const colors = (text) => errors("typography-color", text, TYPOGRAPHY)
  // A color chip in a table, the owner's case, and a color class in a code span or a code block.
  for (const bad of [
    "| Description | `text-sm` `text-muted-foreground` |\n",
    "| Caption | text-xs text-foreground |\n",
    "| Title | `text-2xl` `text-primary` |\n",
    "| Error | `text-destructive` |\n",
    "| Tile | `bg-muted` |\n",
    "| Link | `text-blue-600` |\n",
    "| Dark | `dark:text-white` |\n",
    "Set it in `text-muted-foreground`.\n",
    "```tsx\n<p className=\"text-sm text-muted-foreground\">Hint</p>\n```\n",
  ])
    assert.equal(colors(page(bad)).length, 1, bad)
  assert.match(colors(page("| Caption | `text-xs` `text-foreground` |\n"))[0], /Typography shows size and weight only\. Color belongs on the Color page\./)
  // Sizes, alignments and weights are not colors, and color in words or on another page is not this check's.
  for (const good of [
    "| Page title | `text-2xl` `font-semibold` |\n| Label | `text-sm` `font-medium` `tabular-nums` |\n| Small | `text-xs` `text-base` `text-lg` `text-9xl` |\n",
    "| Align | `text-left` `text-center` `text-balance` `text-ellipsis` `text-[13px]` |\n",
    "Set a label in `text-sm` and `leading-6`.\n",
    "A read-only value's label is smaller or muted.\n",
    "A muted-foreground word in prose, with text-muted-foreground not in a span.\n",
  ])
    assert.equal(colors(page(good)).length, 0, good)
  assert.equal(errors("typography-color", page("| Caption | `text-muted-foreground` |\n"), "foundations/color.md").length, 0)
})

test('"people" for the app\'s users is flagged, with "users" as the fix', () => {
  const people = (text) => found("people-user", text)
  for (const bad of [
    "Most text fits many rows, so people see more at once.\n",
    "| Body | Text people read |\n",
    "- **Do:** Keep the label people's eyes land on first.\n",
    "People find a row by scanning down its names.\n",
  ])
    assert.equal(people(page(bad)).length, 1, bad)
  assert.match(people(page("So people see more.\n"))[0], /^error:.*say "users"/)
  for (const good of [
    "Users find a row by scanning down its names.\n",
    "Set the label in `people-picker`.\n",
    'Head the menu "People and Teams".\n',
    "```tsx\nconst people = []\n```\n",
    "```tsx\nconst rows = [\n  { people: 3 },\n]\n```\n",
    "A peoples' word is not this check's.\n",
  ])
    assert.equal(people(page(good)).length, 0, good)
})

test("a page that credits another design system is flagged, with our own terms as the fix", () => {
  const credits = (text) => found("reference-credit", text)
  for (const bad of [
    "Buttons follow Material 3's emphasis order.\n",
    "| Toast | As Polaris does |\n",
    "- **Do:** Group actions like Carbon Design does.\n",
    "The tag reads Preview, after GOV.UK.\n",
  ])
    assert.equal(credits(page(bad)).length, 1, bad)
  assert.match(credits(page("Like Primer.\n"))[0], /^error:.*in our own terms/)
  for (const good of [
    "Copy follows Aperia's UI Style Guide V4.3.\n",
    "Set it in `material-symbols`.\n",
    "```tsx\nconst Material = 1\n```\n",
    "The raw materials of a page are its regions.\n",
  ])
    assert.equal(credits(page(good)).length, 0, good)
})

test("a size in pixels in prose is not a hard-coded value; a color, rem or ms still is", () => {
  const values = (text) => found("value", text).filter((m) => m.includes("hard-coded"))
  for (const good of [
    "A button is 36px tall and takes taps on 40px.\n",
    "| Row | 32px | A table row |\n",
    "Cells have 16px at each side.\n",
  ])
    assert.equal(values(page(good)).length, 0, good)
  for (const bad of [
    "The link color is #0058cc.\n",
    "A card has a 2rem margin.\n",
    "The panel opens in 250ms.\n",
    "| Fill | #fafafa | The page |\n",
  ])
    assert.equal(values(page(bad)).length, 1, bad)
  assert.match(values(page("The link color is #0058cc.\n"))[0], /^warning:hard-coded "#0058cc": name the token/)
})

test("a size with no unit is flagged, with a unit as the fix; counts and code are not", () => {
  const sizes = (text) => found("bare-size", text)
  for (const bad of [
    "On a touch screen, each item is at least 36 tall.\n",
    "A dialog is 384 wide on a tablet.\n",
    "Options sit 4 apart with a mouse.\n",
    "A card keeps 8 from its edges.\n",
    "The title sits 16 from the card's top.\n",
    "Controls look 36 on touch and take taps on a 40 area.\n",
    "The header holds 4 between the entries.\n",
    "| Rule | A button is 28 tall | x |\n",
  ])
    assert.equal(sizes(page(bad)).length >= 1, true, bad)
  assert.match(sizes(page("Each item is 36 tall.\n"))[0], /^error:"36 tall": give the size a unit, such as 36px/)
  for (const good of [
    "On a touch screen, each item is at least 36px tall.\n",
    "A dialog is 384px wide, and keeps 16px from the screen's edge.\n",
    "Options sit 4px apart with a mouse.\n",
    "A list shows 10 rows, then scrolls, and a page holds 25 records.\n",
    "Page 4 of 12 has 25 items on it.\n",
    "Set `h-9` for the 36px height.\n",
    'Reads "36 tall" in the quoted text.\n',
    "```tsx\n<Box className=\"w-96\" /> // 36 tall\n```\n",
    "The bar counts from 0 to 100 and takes 4 seconds.\n",
  ])
    assert.equal(sizes(page(good)).length, 0, good)
})

test("a size with no unit in a component file's generated part is flagged, where the page checks do not read", () => {
  const generated = (body) =>
    `# Fixture\n\nA fixture.\n\nAn 8 tall hand-written line is for the page checks.\n\n<!-- Generated by scripts/component-docs.mjs; do not edit. -->\n\n${body}`
  const raw = generated("## Props\n\n| Prop | Type | Default | Description |\n|---|---|---|---|\n| `gap` | `number` | | The row is 36 tall, with 4 between items. |\n\n```tsx\n<Box className=\"h-9\" /> // 36 tall\n```\n")
  const hits = checkBareSizeGenerated("components/fixture.md", raw)
  assert.equal(hits.length, 2)
  assert.equal(hits[0].n, 13)
  assert.equal(hits[0].check, "bare-size")
  assert.match(hits[0].message, /give the size a unit, such as 36px/)
  // The hand-written part is not this function's, a size with a unit passes, and a file with no generated part is skipped.
  assert.equal(checkBareSizeGenerated("components/fixture.md", generated("The row is 36px tall, with 4px between items.\n")).length, 0)
  assert.equal(checkBareSizeGenerated("components/fixture.md", "# Fixture\n\nThe row is 36 tall.\n").length, 0)
})

test('"edge" for a border is flagged, with "border" as the fix; "edge" for a position is not', () => {
  const edges = (text) => found("edge-border", text)
  for (const bad of [
    "| Invalid | A red edge, with the error under the input | Fix the value |\n",
    "Use an icon or a button inside its edge.\n",
    "- A button inside the edge never touches the text.\n",
    "Items with no edge or fill sit flush.\n",
    "| Variant | Edge and fill | For |\n",
    "| `outline` | Edge | A state with no color |\n",
    "An edge on every row turns a table into a grid of boxes.\n",
    "Its edge shows on every surface.\n",
    "A click lands on a switch from a little past its edge.\n",
    "Joined edges tell users the buttons belong together.\n",
  ])
    assert.equal(edges(page(bad)).length, 1, bad)
  assert.match(edges(page("A red edge.\n"))[0], /^error:"red edge": say "border" for the line around a box/)
  for (const good of [
    "A sheet slides in from its edge, over a dimmed window.\n",
    "A divider runs edge to edge in a padded box.\n",
    "The leading edge of the first column lines up with the title.\n",
    "An edge of the screen holds the sheet's trigger.\n",
    "A link at the right edge of the screen opens the card to the left.\n",
    "A popover keeps 8 from its edge and scrolls inside.\n",
    "Every value starts at one edge of the card.\n",
    "Set the border with `ring-[0.5px]`, never a \"hairline edge\".\n",
    "A card has a border and a fill.\n",
  ])
    assert.equal(edges(page(good)).length, 0, good)
})

test('"edge" for a border in an example\'s legend or note is flagged', () => {
  const hits = (text) => checkExampleText("site/src/examples/x.tsx", text)
  for (const bad of [
    '<AnatomyPart name="Box">The box with its edge inside it.</AnatomyPart>',
    '<AnatomyPart name="Box">A red edge around the box.</AnatomyPart>',
    '<DoDont goodNote="an edge on every row" />',
  ])
    assert.equal(hits(bad).length, 1, bad)
  assert.match(hits('<Captioned caption="A red edge.">')[0].message, /say "border"/)
  for (const good of [
    '<AnatomyPart name="Panel">The panel that slides in from an edge of the screen.</AnatomyPart>',
    '<Captioned caption="The × at the right edge.">',
    "const EDGE = \"ring-[0.5px] ring-border\"\n<Box className={EDGE} />",
  ])
    assert.equal(hits(good).length, 0, good)
})

test('"people" in an example\'s legend, caption or note is flagged; code and sample data are not', () => {
  const hits = (text) => checkExampleText("site/src/examples/x.tsx", text)
  for (const bad of [
    "<AnatomyPart name=\"Box\">The square that people check.</AnatomyPart>",
    "<AnatomyPart name=\"Box\" optional>\n  The square that\n  people check.\n</AnatomyPart>",
    '<Captioned caption="What people see first">',
    "<Captioned caption={\"What people see first\"}>",
    '<DoDont goodNote="page 2 is marked, so people see where they are" />',
    "<DoDont badNote={`Close is out of view until people scroll`} />",
  ])
    assert.equal(hits(bad).length, 1, bad)
  const [f] = hits("const a = 1\n<AnatomyPart name=\"Box\">\n  People check it.\n</AnatomyPart>")
  assert.equal(f.n, 3)
  assert.equal(f.level, "error")
  assert.match(f.message, /say "users"/)
  for (const good of [
    "const people = [{ name: \"Dana\" }]\n<PeopleStack people={people} />",
    "const PEOPLE = OWNERS.slice(1)\n<Combobox items={PEOPLE} />",
    '<AnatomyPart name="People" optional>A stack of pictures.</AnatomyPart>',
    "<AnatomyPart name=\"Box\">{people}</AnatomyPart>",
    '<AnatomyPart name="Menu">Headed "People and Teams".</AnatomyPart>',
    '<Captioned caption="Users see it first">',
    "const rows = [{ people: 3 }]\n// The people of a record.",
  ])
    assert.equal(hits(good).length, 0, good)
})

test("a lead may name a grid's base, and no other value", () => {
  const lead = (text) => found("lead", page("Body.\n", text)).filter((m) => m.includes("a value"))
  assert.equal(lead("Spacing and sizes follow a shared 4px grid, so gaps align.").length, 0)
  assert.equal(lead("A card is a 16px box.").length, 1)
  assert.equal(lead("A 4px grid sets a 32px row.").length, 1)
})

test("a name beside a token in a table's first column is flagged", () => {
  const labels = (text) => found("label-token", text)
  for (const bad of ["| **Step 4.** `gap-4` | 16px |\n", "| **Page column.** `p-5` |\n", "|**Small.** `rounded-sm` |\n"])
    assert.equal(labels(page(bad)).length, 1, bad)
  assert.match(labels(page("| **Step 4.** `gap-4` |\n"))[0], /^error:"Step 4\." beside a token: show the token alone/)
  for (const good of [
    "| `gap-4` |\n",
    "| **Page title.** The title in the page header | x |\n",
    "| Use `gap-4` between cards. | Why |\n",
    "- **Do:** Use `gap-4`.\n",
    "| **Phone.** `max-sm:` | The layout changes the most. |\n",
  ])
    assert.equal(labels(page(good)).length, 0, good)
})

// ── The base CSS template on Color's Code tab (site/src/base-css-template.ts)

test("the base CSS template holds every color token of base.css with its value, and nothing that is not a color", async () => {
  const { baseCssTemplate } = await import("../site/src/base-css-template.ts")
  const { readFileSync } = await import("node:fs")
  const css = readFileSync(new URL("../styles/base.css", import.meta.url), "utf8")
  const out = baseCssTemplate(css)
  for (const selector of [":root", ".dark"]) {
    const re = new RegExp(`^${selector.replace(".", "\\.")}\\s*\\{([\\s\\S]*?)^\\}`, "m")
    const source = css.match(re)[1]
    const mine = out.match(re)[1]
    // Every color declaration of base.css is there with the same value.
    for (const [, name, value] of source.matchAll(/--([\w-]+):\s*([^;]*);/g)) {
      if (/^(radius|font|shadow|panel|rail)(-|$)/.test(name)) {
        assert.ok(!mine.includes(`--${name}:`), `${selector} --${name} is not a color`)
      } else {
        assert.ok(
          mine.includes(`--${name}: ${value.replace(/\s+/g, " ").trim()};`),
          `${selector} --${name} is missing or has another value than base.css`
        )
      }
    }
  }
  assert.match(out, /Import this file after aperia-ds5\/base\.css/)
  assert.throws(() => baseCssTemplate("a { color: red }"), /no :root block/)
})

test("a ListPager in a code fence outside a CardFooter is an error; inside one, or in ListPager's own generated part, passes", () => {
  const fence = (code) => "Some text.\n\n```tsx\n" + code + "\n```\n"
  const bad = checkPagerFences("components/data-table.md", fence("<Card>\n  <Table />\n</Card>\n<ListPager page={1} total={57} />"))
  assert.equal(bad.length, 1)
  assert.equal(bad[0].check, "pager-footer")
  assert.match(bad[0].message, /CardFooter \(className="bg-card py-2"\)/)
  assert.equal(
    checkPagerFences(
      "components/data-table.md",
      fence('<Card className="gap-0 py-0">\n  <Table />\n  <CardFooter className="bg-card py-2">\n    <ListPager page={1} total={57} />\n  </CardFooter>\n</Card>')
    ).length,
    0
  )
  assert.equal(
    checkPagerFences("components/list-pager.md", "# List Pager\n\n<!-- Generated by scripts/component-docs.mjs x -->\n" + fence("<ListPager page={1} total={6} />")).length,
    0
  )
})

test("a Markdown table in an .mdx is an error; an HTML table, or a pipe table in a code fence, passes", () => {
  const bad = checkMdxTables("x.mdx", "## Parts\n\n| Part | What |\n|---|---|\n| `A` | One |\n")
  assert.equal(bad.length, 1)
  assert.equal(bad[0].check, "mdx-table")
  assert.match(bad[0].message, /HTML <table>/)
  assert.equal(checkMdxTables("x.mdx", "<table>\n  <tr><td>A</td></tr>\n</table>\n").length, 0)
  assert.equal(checkMdxTables("x.mdx", "```md\n| a | b |\n|---|---|\n```\n").length, 0)
})

test("a rule heading not opening with a verb is a warning; an imperative of any length passes", () => {
  const head = (h) => found("rule-heading", page(`## Rules\n\n### ${h}\n\nText.\n`))
  // Fails: a condition, a noun or a preposition first.
  assert.deepEqual(head("When a list is long, page it").map((m) => m.split(":")[0]), ["warning"])
  assert.equal(head("On a phone, stack the buttons").length, 1)
  assert.equal(head("The pager sits in the footer").length, 1)
  assert.match(head("When a list is long, page it")[0], /not a verb/)
  // Passes: a short imperative, with "Never" or "Do not" before the verb, a link or code counted as one word.
  assert.deepEqual(head("Keep one scroll"), [])
  assert.deepEqual(head("Never cut an error message"), [])
  assert.deepEqual(head("Do not dim the sidebar"), [])
  assert.deepEqual(head("Put the pager in the footer"), [])
  // No word limit: the writer judges a long heading.
  assert.deepEqual(head("Show the pager in the card's footer when the list runs past one page"), [])
  // Only headings under Rules: a Behavior or Options heading is not a rule.
  assert.deepEqual(found("rule-heading", page("## Options\n\n### Sizes of the buttons on every screen in the app\n\nText.\n")), [])
})

test("a control's name in a code sample is in Title Case", () => {
  const names = (text) => found("name-title-case", text)
  for (const bad of [
    '```tsx\n<Button aria-label="More actions" />\n```\n',
    '```tsx\n<SidebarMenuButton tooltip="Open settings" />\n```\n',
    '```tsx\nconst sort = [{ value: "", label: "Default order" }]\n```\n',
  ])
    assert.equal(names(page(bad)).length, 1, bad)
  assert.match(names(page('```tsx\n<Button aria-label="More actions" />\n```\n'))[0], /^error:.*Title Case, such as "More Actions"/)
  for (const good of [
    '```tsx\n<Button aria-label="More Actions" />\n```\n',
    '```tsx\n<Button aria-label="Go to Next Page" />\n```\n',
    '```tsx\n<ReasonTooltip tooltip="This item is in use and cannot be deleted." />\n```\n',
    'Prose that quotes aria-label="More actions" is not a code sample.\n',
  ])
    assert.equal(names(page(good)).length, 0, good)
})

test("README.md gets the house-style word checks, and no page structure", () => {
  const checks = (text) => checkHouseStyle("README.md", text).map((f) => `${f.level}:${f.check}:${f.n}`)
  // Fails: a contraction in prose and in a table cell, "people", an old part name, a credit, "edge" for a border.
  assert.deepEqual(checks("# aperia-ds5\n\nRead what's shared.\n"), ["error:contraction:3"])
  assert.deepEqual(checks("| a | b |\n|---|---|\n| It isn't here | x |\n"), ["error:contraction:3"])
  assert.deepEqual(checks("Built for people.\n"), ["error:people-user:1"])
  assert.deepEqual(checks("Open it in a modal.\n"), ["error:part:1"])
  assert.deepEqual(checks("Buttons follow Material 3.\n"), ["error:reference-credit:1"])
  assert.deepEqual(checks("A card has a red edge.\n"), ["error:edge-border:1"])
  assert.match(checkHouseStyle("README.md", "It isn't.\n")[0].message, /write it out/)
  // Passes: plain prose, code, and no lead, sections or Principles, which only a page needs.
  assert.deepEqual(checks("# aperia-ds5\n\nUsers read what is shared.\n\n```tsx\nconst people = useModal()\n```\n\n`Modal` is code.\n"), [])
})

test("SKILL.md gets the part names and table-cell contractions that a converted page gets", () => {
  const skill = (check, text) => found(check, text, "SKILL.md")
  assert.equal(skill("part", "# Skill\n\nOpen a modal.\n").length, 1)
  assert.equal(skill("contraction", "# Skill\n\n| a | b |\n|---|---|\n| What's shared | x |\n").length, 1)
  assert.equal(skill("part", "# Skill\n\nOpen a dialog.\n").length, 0)
})

test("a vague reference is an error that says what to name", () => {
  const bad = found("vague", page("A menu shows 10 items, and scrolls the rest.\n"))
  assert.equal(bad.length, 1)
  assert.match(bad[0], /^error:"the rest": say what it is/)
  assert.deepEqual(found("vague", page("A menu shows 10 items, and scrolls to the others.\n")), [])
})

test("an It or This after a sentence that names several things is an error", () => {
  const bad = found("referent", page("The button holds an avatar, a name, and an icon. It takes a tooltip for the rail.\n"))
  assert.equal(bad.length, 1)
  assert.match(bad[0], /^error:"It" after a sentence that names several things/)
  assert.deepEqual(found("referent", page("The button holds an avatar, a name, and an icon. The button takes a tooltip.\n")), [])
})
