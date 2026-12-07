import { test } from "node:test"
import assert from "node:assert/strict"
import { anchorsOf, brokenLinks, figmaKeysOutsideHome, slug, unlistedGuidelines } from "./check-links.mjs"

const files = new Set(["docs/guidelines/components.md", "docs/decisions.md", "CLAUDE.md"])
const exists = (file) => files.has(file)

test("a guide's relative link that reaches a file passes", () =>
  assert.deepEqual(brokenLinks("docs/guidelines/public-api.md", "See [Components](components.md#principles).", exists), []))

test("a guide's relative link that reaches no file fails and says what to do", () => {
  const [found] = brokenLinks("CLAUDE.md", "Read [the model](docs/component-model.md).", exists)
  assert.match(found, /^CLAUDE\.md:1: the link to docs\/component-model\.md reaches no file\. Point it at/)
})

test("a docs mention in a code comment that reaches no file fails", () => {
  const found = brokenLinks("components/ui/sheet/sheet.tsx", "// see docs/component-model.md, principle 2", exists)
  assert.equal(found.length, 1)
  assert.match(found[0], /docs\/component-model\.md does not exist\. Name the file where the rule lives now\./)
})

test("a docs mention that exists passes", () =>
  assert.deepEqual(brokenLinks("eslint-rules/x.mjs", "// docs/guidelines/components.md, principle 2", exists), []))

test("web links, anchors and docs/plans are not checked", () =>
  assert.deepEqual(
    brokenLinks("docs/decisions.md", "[a](https://x.dev) [b](#top) [c](plans/v0.5.0.md) docs/plans/status-notes.md", exists),
    []
  ))

test("a relative link in a file that is not a guide is left to its own checker", () =>
  assert.deepEqual(brokenLinks("docs/design-language/pages/components/button.md", "[x](missing.md)", exists), []))

test("a mention of a Claude rule that reaches no file fails", () =>
  assert.equal(brokenLinks("docs/design-language/review.ts", "// .claude/rules/old-pages.md says how", exists).length, 1))

test("a guideline named in CLAUDE.md's Read before table or workflow.md's folder map passes", () => {
  const claude = "# CLAUDE.md\n\n## Read before\n\n| Before | Read |\n|---|---|\n| Changing a component | `docs/guidelines/components.md` |\n\n## Other\n"
  const contributing =
    "# Contributing\n\n## Where things live\n\n| Path | What it is |\n|---|---|\n| [`docs/guidelines/`](docs/guidelines/principles.md) | [`writing.md`](docs/guidelines/writing.md) (how docs are written) |\n\n## Scripts\n"
  assert.deepEqual(unlistedGuidelines(["components.md", "writing.md", "principles.md"], claude, contributing), [])
})

test("a guideline that no index names fails and says where to add it", () => {
  const claude = "## Read before\n\n| Before | Read |\n|---|---|\n| x | `docs/guidelines/components.md` |\n\n## Writing\n\nSee docs/guidelines/writing.md.\n"
  const contributing = "## Where things live\n\n| Path | What it is |\n|---|---|\n| `scripts/` | writing.md is not this row |\n"
  const found = unlistedGuidelines(["components.md", "writing.md"], claude, contributing)
  assert.equal(found.length, 1)
  assert.match(found[0], /^docs\/guidelines\/writing\.md: no index names it\. Add it to CLAUDE\.md's "Read before" table/)
})

test("a Figma file key in an instruction file other than figma.md fails and says where it lives", () => {
  const line = "Enhanced, key `uXivJU4N3R0LWu0mbimHWt`; the original, key `XERddNbyfcDl7jAmRDbgqt`.\n"
  for (const file of ["CLAUDE.md", "CONTRIBUTING.md", ".claude/rules/figma.md", "docs/guidelines/components.md"]) {
    const found = figmaKeysOutsideHome(file, line)
    assert.equal(found.length, 1, file)
    assert.match(found[0], /lives only in docs\/guidelines\/figma\.md/)
  }
})

test("a Figma file key in figma.md, a page, the changelog or code passes", () => {
  const line = "key `uXivJU4N3R0LWu0mbimHWt`\n"
  for (const file of ["docs/guidelines/figma.md", "docs/design-language/pages/get-started/for-designers.md", "CHANGELOG.md", "scripts/check-coverage.mjs"])
    assert.equal(figmaKeysOutsideHome(file, line).length, 0, file)
  assert.equal(figmaKeysOutsideHome("CLAUDE.md", "Enhanced is live; the keys are in figma.md.\n").length, 0)
})

test("a link inside a fenced code block is a sample and is not checked", () => {
  const text = "```\n- see [Combobox](combobox.md)\n```\n"
  assert.deepEqual(brokenLinks("docs/guidelines/pages.md", text, () => false), [])
  assert.equal(brokenLinks("docs/guidelines/pages.md", "See [Combobox](combobox.md).\n", () => false).length, 1)
  assert.deepEqual(brokenLinks("docs/guidelines/pages.md", "the long-text rule on [Screen Sizes](…)\n", () => false), [])
})

test("a heading's anchor is written as GitHub writes it", () => {
  assert.equal(slug("5. The Storybook side"), "5-the-storybook-side")
  assert.equal(slug("Choosing a …"), "choosing-a-")
  assert.equal(slug("`SKILL.md` and the pages"), "skillmd-and-the-pages")
  assert.deepEqual([...anchorsOf("# A\n## Rules\n```\n## Not a heading\n```\n## Rules\n")], ["a", "rules", "rules-1"])
})

test("a link or a mention to a heading that exists passes, and to one that is gone fails with what to do", () => {
  const anchors = (file) => (file === "docs/guidelines/components.md" ? new Set(["principles", "rules-hold"]) : null)
  assert.deepEqual(brokenLinks("docs/guidelines/public-api.md", "See [it](components.md#principles).", exists, anchors), [])
  assert.deepEqual(brokenLinks("scripts/x.mjs", "// docs/guidelines/components.md#rules-hold", exists, anchors), [])
  const [link] = brokenLinks("docs/guidelines/public-api.md", "See [it](components.md#old-name).", exists, anchors)
  assert.match(link, /has no heading for #old-name\. Link the heading as it is now/)
  const [mention] = brokenLinks("scripts/x.mjs", "// docs/guidelines/components.md#gone", exists, anchors)
  assert.match(mention, /has no heading for #gone/)
})

test("a link to a heading in the same file is checked against that file", () => {
  const anchors = (file) => (file === "docs/guidelines/public-api.md" ? new Set(["names"]) : null)
  const both = new Set([...files, "docs/guidelines/public-api.md"])
  assert.deepEqual(brokenLinks("docs/guidelines/public-api.md", "See [Names](#names).", (f) => both.has(f), anchors), [])
  assert.equal(brokenLinks("docs/guidelines/public-api.md", "See [Peers](#peers).", (f) => both.has(f), anchors).length, 1)
})

test("a mention of CLAUDE.md#heading is checked like a docs file", () => {
  const anchors = (file) => (file === "CLAUDE.md" ? new Set(["safety-rules"]) : null)
  assert.deepEqual(brokenLinks("docs/guidelines/figma.md", "See `CLAUDE.md#safety-rules`.", exists, anchors), [])
  assert.match(brokenLinks("docs/guidelines/figma.md", "See `CLAUDE.md#old`.", exists, anchors)[0], /has no heading for #old/)
})
