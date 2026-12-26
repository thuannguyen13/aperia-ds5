// What eslint.config.mjs sets for this repo alone: the folders lint skips, and the names of exported helpers.
import { test } from "node:test"
import assert from "node:assert/strict"
import { ESLint } from "eslint"

// The repo's own lint never reads scratch or build output (CLAUDE.md lists it), such as a teammate's copy of the repo
// in .claude/worktrees, whose stories once failed lint here.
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

const helperNameErrors = async (code, filePath = "lib/format.ts") =>
  (await new ESLint().lintText(code, { filePath }))[0].messages.filter((m) => m.ruleId === "no-restricted-syntax")

for (const [what, code] of [
  ["function", "export function since(value: string) { return value }"],
  ["arrow function", "export const since = (value: string) => value"],
  ["name in an export list", "const since = (value: string) => value\nexport { since }"],
  ["name given by an export list", "const formatSince = (value: string) => value\nexport { formatSince as since }"],
])
  test(`A one-word name on an exported ${what} fails, and the message shows a full name`, async () => {
    const found = await helperNameErrors(code)
    assert.equal(found.length, 1)
    assert.ok(found[0].message.includes("`formatRelativeTime`"), found[0].message)
  })

for (const path of [
  "components/ui/index.ts",
  "components/ui/sort-control/sort.ts",
  "components/ui/file-picker/file-picker.tsx",
  "hooks/use-mobile.ts",
])
  test(`The one-word rule reaches ${path}`, async () =>
    assert.equal((await helperNameErrors("export const since = () => 1", path)).length, 1))

for (const [what, code] of [
  ["a verb and its object", "export function formatRelativeTime(value: string) { return value }"],
  ["a constant in capitals", 'export const ZONE = "America/Chicago"'],
  ["a one-word helper that is not exported", "const pad = (n: number) => String(n)\nexport const formatCount = pad"],
  ["a kept name", "export const money = (value: number) => String(value)"],
])
  test(`The one-word rule allows ${what}`, async () => assert.deepEqual(await helperNameErrors(code), []))
