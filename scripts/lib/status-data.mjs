// The live data of the Status page (Get Started/Status), read from the code on every build, never by hand: each
// component folder with its stories, its guidance file, its behavior tests and its Code Connect templates, and what
// 0.4.0 removed, from CHANGELOG.md. scripts/lib/docs-gate.mjs serves it to Storybook as `virtual:docs-status`, and
// scripts/llms-txt.mjs --check fails when it cannot read the removals.
import { spawnSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { coverage } from "../check-coverage.mjs"
import { ROOT } from "./review.mjs"

const UI = join(ROOT, "components/ui")
const BEHAVIOR = join(ROOT, "tests/behavior")
export const CHANGELOG = join(ROOT, "CHANGELOG.md")

/**
 * Each behavior spec's tests, as Playwright lists them (a test in a loop counts once per run), and how many of them are
 * known bugs (`test.fail`). Listing reads the specs only: it starts no Storybook and no browser.
 */
function behaviorTests() {
  const run = spawnSync(
    join(ROOT, "node_modules/.bin/playwright"),
    ["test", "--project=behavior", "--list", "--reporter=json"],
    { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
  )
  const counts = {}
  try {
    const walk = (suite) => {
      for (const spec of suite.specs ?? []) {
        const dir = spec.file.split("/").pop().replace(/\.spec\.ts$/, "")
        const own = (counts[dir] ??= { tests: 0, knownBugs: 0 })
        for (const test of spec.tests) {
          own.tests++
          if (test.expectedStatus === "failed") own.knownBugs++
        }
      }
      for (const child of suite.suites ?? []) walk(child)
    }
    for (const suite of JSON.parse(run.stdout).suites) walk(suite)
  } catch {
    return undefined
  }
  return counts
}

/** Whether a component folder is something apps import: the root barrel, or a subpath of its own (chart, data-table). */
function exported(dir, barrel, subpaths) {
  return (
    barrel.includes(`"./${dir}/`) ||
    barrel.includes(`"./${dir}"`) ||
    subpaths.has(dir)
  )
}

/** The 0.4.0 section of CHANGELOG.md: its removal table, and the line about the pattern pages it removed. */
export function removals(text = readFileSync(CHANGELOG, "utf8")) {
  const section = text.split(/^## /m).find((part) => part.startsWith("0.4.0")) ?? ""
  const lines = section.split("\n")
  const head = lines.findIndex((l) => /^\|\s*Removed\s*\|\s*Use instead\s*\|/.test(l))
  const rows = []
  for (let i = head + 2; head >= 0 && lines[i]?.startsWith("|"); i++)
    rows.push(
      lines[i]
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((cell) => cell.trim())
    )
  // The bullet that names the removed pattern pages, with its continuation lines.
  const start = lines.findIndex((l) => /^- \*\*[^*]*pattern pages? removed/i.test(l))
  let pages = ""
  if (start >= 0) {
    const bullet = [lines[start].replace(/^- /, "")]
    for (let i = start + 1; /^\s+\S/.test(lines[i] ?? ""); i++) bullet.push(lines[i].trim())
    pages = bullet.join(" ")
  }
  return { rows, pages }
}

export function statusData() {
  const barrel = readFileSync(join(UI, "index.ts"), "utf8")
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"))
  const subpaths = new Set(
    Object.keys(pkg.exports ?? {})
      .map((key) => key.replace(/^\.\//, ""))
      .filter((key) => existsSync(join(UI, key)))
  )
  const specs = existsSync(BEHAVIOR)
    ? readdirSync(BEHAVIOR).filter((f) => f.endsWith(".spec.ts"))
    : []
  const tests = behaviorTests() ?? {}
  const components = coverage().map((row) => ({
    ...row,
    exported: exported(row.dir, barrel, subpaths),
    file: existsSync(join(ROOT, "docs/design-language/pages/components", `${row.dir}.md`))
      ? `components/${row.dir}.md`
      : undefined,
    spec: specs.includes(`${row.dir}.spec.ts`),
    tests: tests[row.dir]?.tests ?? 0,
    knownBugs: tests[row.dir]?.knownBugs ?? 0,
  }))
  return {
    components,
    behavior: {
      specs: specs.length,
      tests: Object.values(tests).reduce((sum, own) => sum + own.tests, 0),
      knownBugs: Object.values(tests).reduce((sum, own) => sum + own.knownBugs, 0),
    },
    removed: removals(),
  }
}

/** The files the data is read from, so the dev server reloads the Status page when one changes. */
export const statusSources = () => [
  CHANGELOG,
  join(UI, "index.ts"),
  ...(existsSync(BEHAVIOR)
    ? readdirSync(BEHAVIOR)
        .filter((f) => f.endsWith(".spec.ts"))
        .map((f) => join(BEHAVIOR, f))
    : []),
]
