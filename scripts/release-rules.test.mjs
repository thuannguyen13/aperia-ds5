// Run with `npm run test:release`. The cases of scripts/release-rules.mjs: branch names, version steps against the
// changelog, and where a release is published from.
import assert from "node:assert/strict"
import { test } from "node:test"

import { readFileSync } from "node:fs"

import {
  buildScriptProblems,
  importProblems,
  packProblems,
  branchProblems,
  changelogSection,
  latestRelease,
  publishProblems,
  releaseProblems,
} from "./release-rules.mjs"

const log = (sections) => `# Changelog\n\n${sections}`
const FIX = "### Fixed\n\n- **Select:** opens at its width.\n"
const BREAKING = "### Changed\n\n- **Breaking: `noun` removed** from `ListPager`.\n"

test("main, dev and prefixed short branches pass", () => {
  for (const good of ["main", "dev", "feat/split-view", "fix/select-width", "docs/copy-page", "chore/deps", "exp/split-view", "fix/v0.4.3-field"]) {
    assert.deepEqual(branchProblems(good), [], good)
  }
})

test("other branch names fail and say which names to use", () => {
  for (const bad of ["feat/v0.5.0/x", "feature/split-view", "lists", "feat/Split-View", "feat/", "develop", "exp/split view"]) {
    const problems = branchProblems(bad)
    assert.equal(problems.length, 1, bad)
    assert.match(problems[0], /feat\/<name>, fix\/<name>/)
  }
})

test("the newest release leaves out prereleases and the version being released", () => {
  assert.equal(latestRelease(["v0.3.0", "v0.4.2", "v0.4.10", "v0.5.0-exp.1", "v0.1.9"]), "0.4.10")
  assert.equal(latestRelease(["v0.4.2", "v0.5.0"], "0.5.0"), "0.4.2")
  assert.equal(latestRelease([]), null)
})

test("a changelog section runs to the next ## heading", () => {
  const text = log(`## [Unreleased]\n\n## 0.5.0\n\n${FIX}\n## 0.4.2\n\n${BREAKING}`)
  assert.match(changelogSection(text, "0.5.0"), /Select/)
  assert.doesNotMatch(changelogSection(text, "0.5.0"), /noun/)
  assert.equal(changelogSection(text, "0.9.0"), null)
})

test("a patch with fixes only passes", () => {
  assert.deepEqual(releaseProblems({ version: "0.4.3", previous: "0.4.2", changelog: log(`## [Unreleased]\n\n## 0.4.3\n\n${FIX}`) }), [])
})

test("a breaking change in a 0.x patch fails and names the minor release (0.4.2's mistake)", () => {
  const problems = releaseProblems({ version: "0.4.2", previous: "0.4.1", changelog: log(`## [Unreleased]\n\n## 0.4.2\n\n${BREAKING}`) })
  assert.equal(problems.length, 1)
  assert.match(problems[0], /Breaking/)
  assert.match(problems[0], /Release it as 0\.5\.0/)
})

test("a breaking change in a 0.x minor release passes", () => {
  assert.deepEqual(releaseProblems({ version: "0.5.0", previous: "0.4.2", changelog: log(`## [Unreleased]\n\n## 0.5.0\n\n${BREAKING}`) }), [])
})

test("from 1.0, a breaking change needs the first number", () => {
  const changelog = (v) => log(`## [Unreleased]\n\n## ${v}\n\n${BREAKING}`)
  assert.match(releaseProblems({ version: "1.3.0", previous: "1.2.4", changelog: changelog("1.3.0") })[0], /Release it as 2\.0\.0/)
  assert.deepEqual(releaseProblems({ version: "2.0.0", previous: "1.2.4", changelog: changelog("2.0.0") }), [])
})

test("a version that isn't one step up fails", () => {
  const changelog = (v) => log(`## [Unreleased]\n\n## ${v}\n\n${FIX}`)
  assert.match(releaseProblems({ version: "0.4.2", previous: "0.4.2", changelog: changelog("0.4.2") })[0], /isn't newer/)
  assert.match(releaseProblems({ version: "0.4.1", previous: "0.4.2", changelog: changelog("0.4.1") })[0], /isn't newer/)
  assert.match(releaseProblems({ version: "0.4.4", previous: "0.4.2", changelog: changelog("0.4.4") })[0], /skips a version/)
  assert.match(releaseProblems({ version: "0.6.0", previous: "0.4.2", changelog: changelog("0.6.0") })[0], /skips a version/)
  assert.match(releaseProblems({ version: "0.5.1", previous: "0.4.2", changelog: changelog("0.5.1") })[0], /skips a version/)
})

test("a release needs its own changelog section and an empty Unreleased", () => {
  const missing = releaseProblems({ version: "0.5.0", previous: "0.4.2", changelog: log(`## [Unreleased]\n\n${FIX}`) })
  assert.ok(missing.some((p) => /no "## 0\.5\.0" section/.test(p)))
  assert.ok(missing.some((p) => /\[Unreleased\]" still lists entries/.test(p)))
  const empty = releaseProblems({ version: "0.5.0", previous: "0.4.2", changelog: log("## [Unreleased]\n\n## 0.5.0\n\n### Fixed\n") })
  assert.match(empty[0], /lists nothing/)
})

test("a prerelease is checked against Unreleased and numbered for the next release", () => {
  const unreleased = (entries) => log(`## [Unreleased]\n\n${entries}\n## 0.4.2\n\n${FIX}`)
  assert.deepEqual(releaseProblems({ version: "0.5.0-exp.1", previous: "0.4.2", changelog: unreleased(BREAKING) }), [])
  assert.match(releaseProblems({ version: "0.4.3-exp.1", previous: "0.4.2", changelog: unreleased(BREAKING) })[0], /0\.5\.0-exp\.1/)
  assert.match(releaseProblems({ version: "0.4.2-exp.1", previous: "0.4.2", changelog: unreleased(FIX) })[0], /already released/)
})

test("the first release has nothing to compare with", () => {
  assert.deepEqual(releaseProblems({ version: "0.1.0", previous: null, changelog: log(`## [Unreleased]\n\n## 0.1.0\n\n${FIX}`) }), [])
})

test("a release goes out from main with a clean tree", () => {
  assert.deepEqual(publishProblems({ version: "0.5.0", branch: "main", clean: true, npmTag: "latest" }), [])
  assert.match(publishProblems({ version: "0.5.0", branch: "dev", clean: true, npmTag: "latest" })[0], /from main/)
  assert.match(publishProblems({ version: "0.5.0", branch: "main", clean: false, npmTag: "latest" })[0], /working tree/)
})

test("a beta goes under the beta tag, an experiment under experimental", () => {
  assert.deepEqual(publishProblems({ version: "0.5.0-beta.1", branch: "dev", clean: true, npmTag: "beta" }), [])
  assert.match(publishProblems({ version: "0.5.0-beta.1", branch: "dev", clean: true, npmTag: undefined })[0], /--tag beta\./)
  assert.match(publishProblems({ version: "0.5.0-exp.1", branch: "exp/split-view", clean: true, npmTag: "latest" })[0], /--tag experimental\./)
})

test("a prerelease goes out from any branch, never under latest", () => {
  assert.deepEqual(publishProblems({ version: "0.5.0-exp.1", branch: "exp/split-view", clean: true, npmTag: "experimental" }), [])
  assert.match(publishProblems({ version: "0.5.0-exp.1", branch: "exp/split-view", clean: true, npmTag: "latest" })[0], /--tag experimental/)
  assert.match(publishProblems({ version: "0.5.0-exp.1", branch: "exp/split-view", clean: true, npmTag: undefined })[0], /--tag experimental/)
})

// A packed docs index with two pages, and the files it needs beside the skill and the changelog.
const INDEX = "# Aperia Design Language\n\n- [Overview](./llms/overview.md): lead.\n- [Button](./llms/components/button.md): lead.\n"
const DOCS = ["dist/docs/llms.txt", "dist/docs/llms/overview.md", "dist/docs/llms/components/button.md"]
const SHIPPED = ["CHANGELOG.md", "plugins/aperia-ds5/skills/design/SKILL.md", ...DOCS]

test("a test file in the package is a problem; the package's own files are not", () => {
  assert.equal(packProblems([...SHIPPED, "eslint-app/config.test.mjs", "dist/index.js"], INDEX).length, 1)
  assert.deepEqual(packProblems([...SHIPPED, "eslint-app/index.mjs", "eslint-rules/part-order.mjs", "dist/format.js"], INDEX), [])
})

test("a package without the changelog or the skill fails and names the missing file", () => {
  const problems = packProblems(SHIPPED.filter((f) => f !== "CHANGELOG.md"), INDEX)
  assert.equal(problems.length, 1)
  assert.match(problems[0], /^CHANGELOG\.md is missing/)
})

test("a package without the docs index fails and says to run build:lib", () => {
  for (const [files, index] of [
    [SHIPPED.filter((f) => f !== "dist/docs/llms.txt"), INDEX],
    [SHIPPED, null],
  ]) {
    const problems = packProblems(files, index)
    assert.equal(problems.length, 1)
    assert.match(problems[0], /^dist\/docs\/llms\.txt is missing from the package.*npm run build:lib/)
  }
})

test("a package without a page the docs index lists fails and names the page", () => {
  const problems = packProblems(SHIPPED.filter((f) => f !== "dist/docs/llms/components/button.md"), INDEX)
  assert.equal(problems.length, 1)
  assert.match(problems[0], /^1 page\(s\) .* such as dist\/docs\/llms\/components\/button\.md\. Run npm run build:lib/)
})

test("a docs index that links the hosted site instead of the packed pages fails", () => {
  const hosted = INDEX.replaceAll("./llms/", "https://aperia-ds5.vercel.app/llms/")
  const problems = packProblems(SHIPPED, hosted)
  assert.equal(problems.length, 1)
  assert.match(problems[0], /links no page by \.\/llms\/<path>\.md/)
})

test("the build writes the packed docs, and npm publish runs the build", () => {
  const scripts = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).scripts
  assert.deepEqual(buildScriptProblems(scripts), [])
  const problems = buildScriptProblems({ ...scripts, "build:lib": "rm -rf dist && tsup && node scripts/agent-hint.mjs" })
  assert.equal(problems.length, 1)
  assert.match(problems[0], /build:lib does not run node scripts\/llms-txt\.mjs --package/)
  assert.match(buildScriptProblems({ ...scripts, prepare: "node scripts/install-hooks.mjs" })[0], /prepare does not run npm run build:lib/)
})

test("a lint file that imports a rule left out of the package fails and names the rule", () => {
  const code = {
    "eslint-app/index.mjs": `import partOrder from "../eslint-rules/part-order.mjs"\nimport typeScale from "../eslint-rules/type-scale.mjs"\n`,
    "eslint-rules/part-order.mjs": `import { classTokens } from "./no-hand-built-control.mjs"\n`,
    "eslint-rules/no-hand-built-control.mjs": "export const classTokens = () => []\n",
  }
  const read = (file) => code[file]
  const all = Object.keys(code)
  assert.deepEqual(importProblems(all, read).length, 1)
  assert.match(importProblems(all, read)[0], /^eslint-app\/index\.mjs imports eslint-rules\/type-scale\.mjs, which is missing/)
  code["eslint-rules/type-scale.mjs"] = ""
  assert.deepEqual(importProblems([...all, "eslint-rules/type-scale.mjs"], read), [])
  assert.match(importProblems(all.filter((f) => f !== "eslint-rules/no-hand-built-control.mjs"), read).join(), /part-order\.mjs imports eslint-rules\/no-hand-built-control\.mjs/)
})
