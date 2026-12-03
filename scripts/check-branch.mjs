// Run by .githooks/pre-push, which git hands one line per ref being pushed on standard input:
//   <local ref> <local sha> <remote ref> <remote sha>
// Fails when a branch being pushed doesn't follow the branch names (scripts/release-rules.mjs). Tags and deletions
// pass. With no input (run by hand), it checks the current branch.
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"

import { branchProblems } from "./release-rules.mjs"

const ZERO = /^0+$/
let input = ""
try {
  if (!process.stdin.isTTY) input = readFileSync(0, "utf8")
} catch {
  input = ""
}

const names = []
for (const line of input.split("\n")) {
  const [, localSha, remoteRef] = line.trim().split(/\s+/)
  if (!remoteRef || ZERO.test(localSha)) continue
  if (remoteRef.startsWith("refs/heads/")) names.push(remoteRef.slice("refs/heads/".length))
}
if (input.trim() === "") {
  names.push(execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"]).toString().trim())
}

const problems = names.flatMap(branchProblems)
for (const problem of problems) console.error(problem)
process.exit(problems.length ? 1 : 0)
