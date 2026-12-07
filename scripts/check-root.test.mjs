import { test } from "node:test"
import assert from "node:assert/strict"
import { strayRootFiles } from "./check-root.mjs"

test("a scratch script at the root is stray", () => assert.deepEqual(strayRootFiles(["m.mjs", "package.json"]), ["m.mjs"]))
test("the repo's own root files and anything in a folder pass", () =>
  assert.deepEqual(strayRootFiles(["README.md", "CONTRIBUTING.md", "scripts/m.mjs", "lib/format.ts"]), []))
