import { test } from "node:test"
import assert from "node:assert/strict"
import { historyInGuide, pointersInIntro, repeatedSentences } from "./check-guidelines.mjs"

test("a date in a guide fails and says to record it in decisions.md", () => {
  const [found] = historyInGuide("docs/guidelines/figma.md", "Code Connect points at Enhanced (repointed 2026-11-19).\n")
  assert.match(found, /^docs\/guidelines\/figma\.md:1: a date or an owner note is history\..*docs\/decisions\.md/)
})

test("an owner note in CLAUDE.md or a Claude rule fails", () => {
  assert.equal(historyInGuide("CLAUDE.md", "Keys live in figma.md (owner, Dec 6).\n").length, 1)
  assert.equal(historyInGuide(".claude/rules/figma.md", "Read it first (the owner, last week).\n").length, 1)
})

test("a date in inline code, a code block, decisions.md or a page passes", () => {
  assert.deepEqual(historyInGuide("docs/guidelines/pages.md", 'Set `"date": "2026-11-30"` in the entry.\n'), [])
  assert.deepEqual(historyInGuide("docs/guidelines/pages.md", "```\n2026-11-30\n```\n"), [])
  assert.deepEqual(historyInGuide("docs/decisions.md", "- **2026-11-19** Figma has no props the code lacks.\n"), [])
  assert.deepEqual(historyInGuide("site/content/foundations/copy.md", "Dates read 2026-11-30.\n"), [])
})

test("a long sentence in two guides warns and names both files", () => {
  const sentence = "A whole page, such as a list page, is an example and never a pattern of its own."
  const [found] = repeatedSentences({ "docs/guidelines/pages.md": sentence, "CLAUDE.md": `Intro. ${sentence}` })
  assert.match(found, /is in docs\/guidelines\/pages\.md and CLAUDE\.md\. Keep it in the file that owns the rule/)
})

test("a short sentence, one file, or a file that is not a guide does not warn", () => {
  assert.deepEqual(repeatedSentences({ "docs/guidelines/a.md": "Read it first.", "CLAUDE.md": "Read it first." }), [])
  const sentence = "A whole page, such as a list page, is an example and never a pattern of its own."
  assert.deepEqual(repeatedSentences({ "docs/guidelines/pages.md": sentence, "docs/decisions.md": sentence }), [])
})

test("a link to another guide in a guide's intro fails and says CLAUDE.md is the index", () => {
  const intro = (text) => pointersInIntro("docs/guidelines/writing.md", `# Writing\n\n${text}\n\n## General writing standards\n\nSee [pages.md](pages.md).\n`)
  assert.equal(intro("The other guidelines beside this file are [`principles.md`](principles.md).").length, 1)
  assert.equal(intro("Dated decisions are in [`../decisions.md`](../decisions.md).").length, 1)
  assert.match(intro("Read [the index](../../CLAUDE.md).")[0], /CLAUDE\.md is the index of the guides/)
})

test("an intro that only says what its guide covers passes, and so does a link under a section or to a page", () => {
  const intro = (text, file = "docs/guidelines/writing.md") => pointersInIntro(file, `# Writing\n\n${text}\n\n## General writing standards\n\nSee [pages.md](pages.md).\n`)
  assert.deepEqual(intro("How the docs are written. UI text follows the [Copy](../../site/content/foundations/copy.md) page."), [])
  assert.deepEqual(intro("Using it in an app is in [`README.md`](../../README.md)."), [])
  assert.deepEqual(intro("See [principles.md](principles.md).", "CLAUDE.md"), [])
})
