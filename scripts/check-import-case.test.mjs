import { test } from "node:test"
import assert from "node:assert/strict"
import { caseMismatches, presentFiles } from "./check-import-case.mjs"

test("an import whose case differs from the tracked file is flagged", () => {
  const tracked = ["components/ui/tooltip/Tooltip.stories.tsx", "docs/tooltip.mdx"]
  const found = caseMismatches({ "docs/tooltip.mdx": 'import * as S from "../components/ui/tooltip/tooltip.stories"' }, tracked)
  assert.equal(found.length, 1)
  assert.equal(found[0].actual, "components/ui/tooltip/Tooltip.stories.tsx")
})

test("exact case, extensions, index files, query suffixes and packages pass", () => {
  const tracked = ["a/b.tsx", "a/c/index.ts", "a/page.md", "a/x.tsx"]
  const files = {
    "a/x.tsx": [
      'import { B } from "./b"',
      'import C from "./c"',
      'import page from "./page.md?raw"',
      'import { useState } from "react"',
      'import gone from "./missing"',
    ].join("\n"),
  }
  assert.deepEqual(caseMismatches(files, tracked), [])
})

test("a tracked file deleted before its commit is skipped, not read", () => {
  assert.deepEqual(presentFiles(["kept.tsx", "deleted.tsx"], (file) => file !== "deleted.tsx"), ["kept.tsx"])
})
