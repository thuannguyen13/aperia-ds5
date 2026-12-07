// Run with `npm run test:docs`. The cases of scripts/check-md-wrap.mjs: a sentence broken at a column is found and
// joined; every block that is not prose is left as it is.
import assert from "node:assert/strict"
import { test } from "node:test"

import { unwrap } from "./check-md-wrap.mjs"

test("a paragraph broken at a column is found and joined into one line", () => {
  const { text, broken } = unwrap("A dialog opens in the middle of the window,\nover every pane.\n")
  assert.deepEqual(broken, [1])
  assert.equal(text, "A dialog opens in the middle of the window, over every pane.\n")
})

test("a list item's indented continuation joins the item", () => {
  const { text, broken } = unwrap("- For a consequence users must confirm, use an\n  [Alert Dialog](alert-dialog.md).\n- Next item.\n")
  assert.deepEqual(broken, [1])
  assert.equal(text, "- For a consequence users must confirm, use an [Alert Dialog](alert-dialog.md).\n- Next item.\n")
})

test("three lines of one paragraph become one", () => {
  assert.equal(unwrap("One\ntwo\nthree\n").text, "One two three\n")
})

test("blocks that are not prose are left alone", () => {
  for (const good of [
    "One paragraph.\n\nAnother paragraph.\n",
    "- One item.\n- Two item.\n  - Nested item.\n1. Numbered.\n",
    "| A | B |\n|---|---|\n| 1 | 2 |\n",
    "# Heading\nText under it.\n",
    "```tsx\nconst a = 1\nconst b = 2\n```\n",
    "---\nname: x\ndescription: y\n---\n\nBody.\n",
    "A deliberate break  \nstays.\n",
    "A break<br>\nstays.\n",
    "<details>\n<summary>More</summary>\n</details>\n",
    "> A quote.\n>\n> Another quoted paragraph.\n",
    "> - A quoted item.\n> - Another.\n",
    "> [!NOTE]\n> A callout.\n",
    "> A quote.\n>> A nested one.\n",
    "Text\n---\n",
  ])
    assert.deepEqual(unwrap(good).broken, [], good)
})

test("a quoted paragraph broken across several > lines is found and joined into one > line", () => {
  const { text, broken } = unwrap("> **Coding agents:** in an app,\n> run `init` once,\n> then read SKILL.md.\n\nNext.\n")
  assert.deepEqual(broken, [1])
  assert.equal(text, "> **Coding agents:** in an app, run `init` once, then read SKILL.md.\n\nNext.\n")
})
