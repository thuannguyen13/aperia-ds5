// Run with `npm run test:docs`. The cases of scripts/check-readme-samples.mjs: a sample the app config rejects fails
// with its file and line, a clean sample passes, and only TypeScript and JSX fences are read.
import assert from "node:assert/strict"
import { test } from "node:test"

import { checkFile, samplesOf } from "./check-readme-samples.mjs"

const md = (code, lang = "tsx") => `# App\n\nText.\n\n\`\`\`${lang}\n${code}\n\`\`\`\n`
const TABLE = `import { DataTable, type ColumnDef } from "aperia-ds5/data-table"

const columns: ColumnDef<Merchant>[] = [
  { accessorKey: "merchant", header: "Merchant" },
]

<DataTable
  columns={columns}
  data={merchants}
  search={{ placeholder: "Search merchants" }}
/>`

test("a sample that passes noun to DataTable fails at its line, as the app config does", async () => {
  const code = TABLE.replace("  data={merchants}", '  data={merchants}\n  noun={["merchant", "merchants"]}')
  const found = await checkFile("README.md", md(code))
  assert.equal(found.length, 1)
  assert.equal(found[0].severity, "error")
  // The fence opens on line 5, so the sample's line 10 (the noun line) is line 15 of the file.
  assert.equal(found[0].where, "README.md:15")
  assert.match(found[0].message, /noun/)
})

test("the same sample without noun passes, a bare JSX element after a statement included", async () => {
  assert.deepEqual(await checkFile("README.md", md(TABLE)), [])
})

test("a fragment of several elements passes, and one that cannot parse fails and says so", async () => {
  assert.deepEqual(await checkFile("README.md", md("<Toaster />\n<TooltipProvider>{children}</TooltipProvider>")), [])
  const [broken] = await checkFile("README.md", md("const a = {"))
  assert.equal(broken.severity, "error")
  assert.match(broken.message, /does not parse/)
})

test("only tsx, ts and jsx fences are read; a bash fence with a lookalike is skipped", () => {
  const text = `${md("npx aperia-ds5 init", "bash")}${md("const a = 1", "ts")}${md("<A />", "jsx")}`
  assert.deepEqual(
    samplesOf(text).map((s) => s.code),
    ["const a = 1", "<A />"]
  )
})
