// Every link to a repo file, in the repo's own guides, reaches a file that exists. Two kinds are checked:
// - a relative Markdown link, [text](path), in a guide (the CLAUDE.md files, README.md, and docs/ outside the pages,
//   which check-docs reads);
// - a mention of a docs file, such as `docs/guidelines/components.md`, anywhere in a tracked text file, which is how code
//   comments and lint messages point at a rule.
// It also fails when a guideline, a file in docs/guidelines/, is named neither in CLAUDE.md's "Read before" table nor
// in docs/guidelines/workflow.md's folder map ("Where things live"): a guideline nobody is pointed at is never read.
// It also fails when a Figma file key is written in an instruction file other than docs/guidelines/figma.md (owner,
// 2026-12-06): the keys have one home, and every other guide names the file and points there.
// docs/plans/ is never committed, so a mention of it is not checked: CI would never find the file. Not read: test files,
// whose cases name missing files on purpose. A link inside a fenced code block is a sample, such as the page format in
// docs/guidelines/pages.md written from a page's folder, so it is not checked.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"

const GUIDE = /(^|\/)CLAUDE\.md$|^README\.md$|^docs\/(?!design-language\/pages\/|plans\/).*\.md$/
const TEXT = /\.(md|mdx|mjs|js|ts|tsx|json|css|sh|yml)$|(^|\/)pre-push$/
const SKIP = /^(CHANGELOG\.md|docs\/plans\/|dist\/|storybook-static\/|\.team\/|test-results\/)|\.test\.mjs$/

/** The broken links in one file's text, as "file:line: what to do". */
export function brokenLinks(file, text, exists) {
  const found = []
  const lines = text.split("\n")
  let fenced = false
  lines.forEach((line, at) => {
    const where = `${file}:${at + 1}`
    if (/^\s*```/.test(line)) fenced = !fenced
    if (GUIDE.test(file) && !fenced) {
      for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
        // "…" stands for any page in a sample sentence, such as "[Screen Sizes](…)".
        if (/^(https?:|mailto:|#|…$)/.test(target)) continue
        const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target.split("#")[0]))
        if (resolved.startsWith("docs/plans/")) continue
        if (!exists(resolved)) found.push(`${where}: the link to ${target} reaches no file. Point it at the file's new place, or drop it.`)
      }
    }
    for (const [mention] of line.matchAll(/(?<![\w/.])(?:docs|\.claude\/rules)\/[\w./-]+\.md\b/g)) {
      if (mention.startsWith("docs/plans/")) continue
      if (!exists(mention)) found.push(`${where}: ${mention} does not exist. Name the file where the rule lives now.`)
    }
  })
  return found
}

/** The text of a Markdown section, from its "## " heading to the next one; empty when the heading is missing. */
const sectionOf = (markdown, heading) => {
  const text = `\n${markdown}`
  const at = text.indexOf(`\n## ${heading}\n`)
  if (at < 0) return ""
  const end = text.indexOf("\n## ", at + 1)
  return text.slice(at, end < 0 ? undefined : end)
}

/** The guidelines (file names in docs/guidelines/) that neither index names, as "file: what to do". */
export function unlistedGuidelines(guidelines, claudeMd, workflowMd) {
  const readBefore = sectionOf(claudeMd, "Read before")
  // The folder map's row for docs/guidelines/ may name a guideline by its file name alone.
  const row = sectionOf(workflowMd, "Where things live")
    .split("\n")
    .filter((line) => /^\|\s*\[?`docs\/guidelines\//.test(line))
    .join("\n")
  return guidelines
    .filter((name) => {
      const full = `docs/guidelines/${name}`
      return !readBefore.includes(full) && !row.includes(full) && !row.includes(`\`${name}\``)
    })
    .map(
      (name) =>
        `docs/guidelines/${name}: no index names it. Add it to CLAUDE.md's "Read before" table (before which work to read it) or to the docs/guidelines/ row of docs/guidelines/workflow.md's "Where things live".`
    )
}

/** The Figma file keys: Enhanced and the frozen original. Their one home among the instruction files is figma.md. */
const FIGMA_KEYS = /uXivJU4N3R0LWu0mbimHWt|XERddNbyfcDl7jAmRDbgqt/
const INSTRUCTIONS = /(^|\/)CLAUDE\.md$|^CONTRIBUTING\.md$|^README\.md$|^\.claude\/rules\/.*\.md$|^docs\/(?!design-language\/pages\/|plans\/).*\.md$/

/** A Figma file key written outside figma.md in an instruction file, as "file:line: what to do". */
export function figmaKeysOutsideHome(file, text) {
  if (!INSTRUCTIONS.test(file) || file === "docs/guidelines/figma.md") return []
  return text
    .split("\n")
    .flatMap((line, at) =>
      FIGMA_KEYS.test(line)
        ? [`${file}:${at + 1}: a Figma file key lives only in docs/guidelines/figma.md. Name the file (Enhanced, or the frozen original) and point to figma.md.`]
        : []
    )
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
    .split("\n")
    .filter((file) => file && TEXT.test(file) && !SKIP.test(file) && existsSync(file))
  const found = files.flatMap((file) => {
    const text = readFileSync(file, "utf8")
    return [...brokenLinks(file, text, existsSync), ...figmaKeysOutsideHome(file, text)]
  })
  found.push(
    ...unlistedGuidelines(
      readdirSync("docs/guidelines").filter((f) => f.endsWith(".md")),
      readFileSync("CLAUDE.md", "utf8"),
      readFileSync("docs/guidelines/workflow.md", "utf8")
    )
  )
  if (found.length) {
    console.error(found.join("\n"))
    console.error(`\ncheck-links: ${found.length} broken link${found.length === 1 ? "" : "s"}.`)
    process.exit(1)
  }
  console.log(`check-links: ${files.length} files, every link reaches a file.`)
}
