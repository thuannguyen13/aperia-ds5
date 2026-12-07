// Every file in .claude/rules/ starts with a `paths:` list, so Claude Code loads it only when a matching file is opened.
// A rule with no frontmatter, or with YAML Claude Code cannot read, loads in every session instead, silently, so a
// rule meant for one kind of file would crowd the start of every session.
// A rule is a short pointer: what to read, by path#heading, and the few lines an agent needs before it opens that file.
// Past RULE_WORDS words it has started to restate a guideline, and the copy goes stale when the guideline changes.
import { readdirSync, readFileSync, existsSync } from "node:fs"

export const RULE_WORDS = 120

/** What is wrong with one rule file's text, as a message that says what to do, or null. */
export function ruleProblem(file, text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!match) return `${file}: no frontmatter. Start it with ---, a paths: list of globs, and ---, so it loads only for those files.`
  const lines = match[1].split("\n")
  if (lines[0] !== "paths:") return `${file}: the frontmatter must hold only "paths:" and its list; Claude Code reads no other field.`
  const globs = lines.slice(1)
  if (!globs.length) return `${file}: paths: lists no glob. Add at least one, such as   - "components/**/*.tsx".`
  const bad = globs.find((line) => !/^  - "[^"]+"$/.test(line))
  if (bad !== undefined) return `${file}: "${bad}" is not a quoted glob in the list. Write each as   - "glob/**".`
  const words = text.slice(match[0].length).split(/\s+/).filter(Boolean).length
  if (words > RULE_WORDS)
    return `${file}: ${words} words, over ${RULE_WORDS}. A rule points to its guideline by path#heading; move the rest into that guideline.`
  return null
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const dir = ".claude/rules"
  const files = existsSync(dir) ? readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith(".md")) : []
  const found = files.map((f) => ruleProblem(`${dir}/${f}`, readFileSync(`${dir}/${f}`, "utf8"))).filter(Boolean)
  if (found.length) {
    console.error(found.join("\n"))
    process.exit(1)
  }
  console.log(`check-rules: ${files.length} rules, each scoped by paths.`)
}
