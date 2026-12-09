// The repo's own lint never reads scratch or build output (CLAUDE.md lists it), such as a teammate's copy of the repo
// in .claude/worktrees, whose stories once failed lint here.
import { test } from "node:test"
import assert from "node:assert/strict"
import { ESLint } from "eslint"

const SCRATCH = [
  ".claude/worktrees/agent-x/components/ui/button/button.stories.tsx",
  ".team/notes.tsx",
  "test-results/run/page.tsx",
  "storybook-static/index.tsx",
  "dist/index.d.ts",
]

test("The repo's lint skips scratch and build output", async () => {
  const eslint = new ESLint()
  for (const path of SCRATCH)
    assert.equal(await eslint.isPathIgnored(path), true, `${path}: add its folder to the first ignores in eslint.config.mjs`)
})
