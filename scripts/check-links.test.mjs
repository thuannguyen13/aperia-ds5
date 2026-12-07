import { test } from "node:test"
import assert from "node:assert/strict"
import { brokenLinks } from "./check-links.mjs"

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
