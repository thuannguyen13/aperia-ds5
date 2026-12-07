import { test } from "node:test"
import assert from "node:assert/strict"
import { appNamesIn } from "./check-decisions.mjs"

test("an app's name in a decision fails and says what to write instead", () => {
  const [found] = appNamesIn("docs/decisions.md", "- **2026-12-07** Split view is experimental (Risk's pilot).\n")
  assert.match(found, /^docs\/decisions\.md:1: names Risk\. Write "an app" or "another product"/)
  assert.equal(appNamesIn("docs/decisions.md", "Sales Portal and Titan; Linear; Ask Nanci.\n").length, 1)
})

test("a decision that speaks of an app in general passes", () => {
  assert.deepEqual(appNamesIn("docs/decisions.md", "- **2026-12-07** An app's record sheet needed it; the rework risk is low.\n"), [])
})
