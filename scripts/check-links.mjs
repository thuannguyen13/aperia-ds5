// Every link to a repo file, in the repo's own guides, reaches a file that exists. Two kinds are checked:
// - a relative Markdown link, [text](path), in a guide (the CLAUDE.md files, README.md, and docs/ outside the pages,
//   which check-docs reads);
// - a mention of a docs file, such as `docs/guidelines/components.md`, anywhere in a tracked text file, which is how code
//   comments and lint messages point at a rule.
// docs/plans/ is never committed, so a mention of it is not checked: CI would never find the file. Not read: test files,
// whose cases name missing files on purpose, and page-template.md, whose sample links are written from a page's folder.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const GUIDE = /(^|\/)CLAUDE\.md$|^README\.md$|^docs\/(?!design-language\/pages\/|plans\/).*\.md$/
const TEXT = /\.(md|mdx|mjs|js|ts|tsx|json|css|sh|yml)$|(^|\/)pre-push$/
const SKIP = /^(CHANGELOG\.md|docs\/plans\/|dist\/|storybook-static\/|\.team\/|test-results\/)|\.test\.mjs$|^docs\/design-language\/page-template\.md$/

/** The broken links in one file's text, as "file:line: what to do". */
export function brokenLinks(file, text, exists) {
  const found = []
  const lines = text.split("\n")
  lines.forEach((line, at) => {
    const where = `${file}:${at + 1}`
    if (GUIDE.test(file)) {
      for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^(https?:|mailto:|#)/.test(target)) continue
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

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
    .split("\n")
    .filter((file) => file && TEXT.test(file) && !SKIP.test(file) && existsSync(file))
  const found = files.flatMap((file) => brokenLinks(file, readFileSync(file, "utf8"), existsSync))
  if (found.length) {
    console.error(found.join("\n"))
    console.error(`\ncheck-links: ${found.length} broken link${found.length === 1 ? "" : "s"}.`)
    process.exit(1)
  }
  console.log(`check-links: ${files.length} files, every link reaches a file.`)
}
