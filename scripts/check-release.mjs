// Run by `npm publish` (prepublishOnly) and `npm run release`, before anything else: fails when the version doesn't fit
// the changelog and the last release (scripts/release-rules.mjs), or when the release would go out from the wrong
// branch, a dirty tree or under the wrong npm tag, or when the package would miss a file an app's agent reads, such as the
// design pages in dist/docs. `--rules-only` skips the branch, tree and tag checks.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"

import { DOCS_INDEX, buildScriptProblems, importProblems, latestRelease, packProblems, publishProblems, releaseProblems } from "./release-rules.mjs"

const git = (...args) => execFileSync("git", args).toString().trim()
const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const version = pkg.version
const changelog = readFileSync("CHANGELOG.md", "utf8")

// A tag for this version that marks this very commit means it is being re-run after tagging; on another commit, the
// version is already out.
const tags = git("tag", "--list", "v*").split("\n").filter(Boolean)
const problems = []
if (tags.includes(`v${version}`) && git("rev-list", "-n", "1", `v${version}`) !== git("rev-parse", "HEAD")) {
  problems.push(`v${version} is already released (tag v${version}). Bump package.json's version.`)
}
problems.push(...releaseProblems({ version, previous: latestRelease(tags, version), changelog }))
// What npm would pack, read without running any script (prepublishOnly runs this file).
const packed = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"]).toString())[0].files.map((f) => f.path)
problems.push(...buildScriptProblems(pkg.scripts))
problems.push(...importProblems(packed, (file) => readFileSync(file, "utf8")))
problems.push(...packProblems(packed, existsSync(DOCS_INDEX) ? readFileSync(DOCS_INDEX, "utf8") : null))

if (!process.argv.includes("--rules-only")) {
  problems.push(
    ...publishProblems({
      version,
      branch: git("rev-parse", "--abbrev-ref", "HEAD"),
      clean: git("status", "--porcelain") === "",
      npmTag: process.env.npm_config_tag,
    })
  )
}

if (problems.length) {
  console.error(`Release ${version}: not ready.`)
  for (const problem of problems) console.error(`- ${problem}`)
  process.exit(1)
}
console.log(`Release ${version}: the version, changelog and branch fit.`)
