// The maintainer guides hold only the rules as they stand today, each in one place:
// - no date and no "(owner, …)" note in CLAUDE.md, docs/guidelines/ or .claude/rules/: when and why a rule changed is
//   history, and history lives only in docs/decisions.md, so an old wording never sits next to the new one (an error);
// - no sentence of 12 words or more written in two of those files: one file holds the rule, the other points to it by
//   path#heading, so a change to the rule cannot miss a copy (a warning, since a shared sentence is sometimes a pointer).
// - no link to another guide in a guide's intro, the text between its title and its first section: CLAUDE.md is the
//   index of the guides, so an intro says only what its own guide covers (an error).
// Inline code and code blocks are samples, such as a review.json entry with its date, so they are not read.
import { readdirSync, readFileSync } from "node:fs"

export const GUIDES = /^CLAUDE\.md$|^docs\/guidelines\/.*\.md$|^\.claude\/rules\/.*\.md$/
const MIN_WORDS = 12

/** A Markdown text without its code blocks and inline code, line for line. */
const prose = (text) => {
  let fenced = false
  return text.split("\n").map((line) => {
    if (/^\s*```/.test(line)) {
      fenced = !fenced
      return ""
    }
    return fenced ? "" : line.replace(/`[^`]*`/g, "``")
  })
}

/** Each date or owner note in a guide, as "file:line: what to do". */
export function historyInGuide(file, text) {
  if (!GUIDES.test(file)) return []
  return prose(text).flatMap((line, at) =>
    /\b20\d\d-\d\d-\d\d\b|\((the )?owner,/i.test(line)
      ? [`${file}:${at + 1}: a date or an owner note is history. Write the rule as it stands, and record when and why in docs/decisions.md.`]
      : []
  )
}

/** Each link from a guide's intro to another guide, decisions.md or CLAUDE.md, as "file:line: what to do". */
export function pointersInIntro(file, text) {
  if (!/^docs\/guidelines\/.*\.md$/.test(file)) return []
  const lines = text.split("\n")
  const end = lines.findIndex((line, at) => at > 0 && /^## /.test(line))
  return lines.slice(0, end < 0 ? lines.length : end).flatMap((line, at) =>
    /\]\((?:[\w-]+\.md|\.\.\/decisions\.md|(?:\.\.\/)+CLAUDE\.md)(?:#[^)]*)?\)/.test(line)
      ? [`${file}:${at + 1}: an intro links another guide. CLAUDE.md is the index of the guides; say only what this guide covers, and leave the map to CLAUDE.md.`]
      : []
  )
}

/** The sentences of 12 words or more that two guides both hold, as "sentence: file, file" warnings. */
export function repeatedSentences(texts) {
  const homes = new Map()
  for (const [file, text] of Object.entries(texts)) {
    if (!GUIDES.test(file)) continue
    for (const sentence of prose(text).join("\n").split(/(?<=[.!?])\s+|\n/)) {
      const key = sentence.trim().toLowerCase().replace(/\s+/g, " ")
      if (key.split(" ").length < MIN_WORDS) continue
      if (!homes.has(key)) homes.set(key, new Set())
      homes.get(key).add(file)
    }
  }
  return [...homes]
    .filter(([, files]) => files.size > 1)
    .map(([sentence, files]) => `"${sentence.slice(0, 80)}…" is in ${[...files].join(" and ")}. Keep it in the file that owns the rule, and point to it from the others by path#heading.`)
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const files = [
    "CLAUDE.md",
    ...readdirSync("docs/guidelines").filter((f) => f.endsWith(".md")).map((f) => `docs/guidelines/${f}`),
    ...readdirSync(".claude/rules").filter((f) => f.endsWith(".md")).map((f) => `.claude/rules/${f}`),
  ]
  const texts = Object.fromEntries(files.map((file) => [file, readFileSync(file, "utf8")]))
  const errors = files.flatMap((file) => [...historyInGuide(file, texts[file]), ...pointersInIntro(file, texts[file])])
  const warnings = repeatedSentences(texts)
  for (const warning of warnings) console.warn(`warning  ${warning}`)
  if (errors.length) {
    console.error(errors.join("\n"))
    process.exit(1)
  }
  console.log(`check-guidelines: ${files.length} guides, no history, ${warnings.length} repeated sentence(s).`)
}
