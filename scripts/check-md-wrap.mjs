#!/usr/bin/env node
// One line per paragraph, list item and table row in every Markdown file of the repo (owner, 2026-12-02): a sentence
// is never broken at a column. The editor wraps long lines on screen (VS Code: View > Word Wrap; on in this repo's
// .vscode/settings.json), so a change to one word stays a change to one line and no paragraph has to be re-flowed.
//
//   node scripts/check-md-wrap.mjs          fails on a line that breaks inside a paragraph or a list item
//   node scripts/check-md-wrap.mjs --fix    joins each such line with the lines that continue it
//
// A blockquote is prose too: a quoted paragraph broken across several `>` lines is joined into one `>` line. A quoted
// list item, heading, table row or fence, an empty `>` line, and a callout label such as `> [!NOTE]` each stay a line.
//
// Not covered: code fences, front matter, tables, headings, HTML lines, and a line that ends in a deliberate break (two
// spaces or <br>). `.mdx` files are JSX, not prose, so they are left alone.

import { execSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

export const SAY =
  "join it with the next line: write one line per paragraph, list item and table row, and let the editor wrap it (View > Word Wrap)"

/** A line that opens a block of its own, so it never continues the line above it. */
const OPENS_BLOCK = /^\s*([-*+]\s|\d+[.)]\s|#{1,6}\s|\||>|<|```|~~~|(-{3,}|\*{3,}|_{3,}|={3,})\s*$)/
/** A line that is not prose: a heading, a table row, a quote, or HTML. */
const NOT_PROSE = /^\s*(#{1,6}\s|\||>|<)/
const HARD_BREAK = /( {2}|<br\s*\/?>)$/
/** A blockquote line: its markers (`> `, `> > `) and its text. */
const QUOTE = /^(\s*(?:>\s?)+)(.*)$/
/** A callout's label line, such as `[!NOTE]`, which stays on a line of its own. */
const CALLOUT = /^\[![A-Za-z]+\]\s*$/
/** The quoted text of a line, when it sits in a blockquote with exactly these markers. */
const quoted = (line, markers) => {
  const m = line?.match(QUOTE)
  return m && m[1].replace(/\s/g, "") === markers ? m[2] : undefined
}

/**
 * The lines of `text` with each broken paragraph or list item joined, and the 1-based numbers of the lines that broke.
 * A continuation keeps no indent of its own: it joins the line above with one space.
 */
export function unwrap(text) {
  const lines = text.split("\n")
  const out = []
  const broken = []
  let fence = false
  let front = lines[0] === "---"
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (front) {
      out.push(line)
      if (i > 0 && line === "---") front = false
      continue
    }
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence
      out.push(line)
      continue
    }
    const quote = line.match(QUOTE)
    if (quote) {
      // A quoted paragraph: its text is prose, joined with the next lines of the same quote.
      const markers = quote[1].replace(/\s/g, "")
      const prose = (text) => text?.trim() && !OPENS_BLOCK.test(text) && !CALLOUT.test(text)
      let joined = line
      let at = i
      if (!fence && prose(quote[2]))
        while (!HARD_BREAK.test(joined)) {
          const next = quoted(lines[at + 1], markers)
          if (!prose(next)) break
          if (at === i) broken.push(i + 1)
          joined = `${joined.trimEnd()} ${next.trim()}`
          at++
        }
      out.push(joined)
      i = at
      continue
    }
    if (fence || !line.trim() || NOT_PROSE.test(line)) {
      out.push(line)
      continue
    }
    let joined = line
    let at = i
    while (!HARD_BREAK.test(joined)) {
      const next = lines[at + 1]
      if (next === undefined || !next.trim() || OPENS_BLOCK.test(next)) break
      if (at === i) broken.push(i + 1)
      joined = `${joined.trimEnd()} ${next.trim()}`
      at++
    }
    out.push(joined)
    i = at
  }
  return { text: out.join("\n"), broken }
}

function main() {
  const fix = process.argv.includes("--fix")
  const files = execSync("git ls-files --cached --others --exclude-standard '*.md'", { encoding: "utf8" })
    .trim()
    .split("\n")
    .filter(Boolean)
  let count = 0
  for (const file of files) {
    const text = readFileSync(file, "utf8")
    const { text: fixed, broken } = unwrap(text)
    if (!broken.length) continue
    count += broken.length
    if (fix) writeFileSync(file, fixed)
    else for (const n of broken) console.error(`${file}:${n}  a line breaks inside a paragraph: ${SAY}`)
  }
  if (fix) console.log(`md-wrap: joined ${count} broken line(s)`)
  else if (count) {
    console.error(`\nmd-wrap: ${count} broken line(s). Run node scripts/check-md-wrap.mjs --fix to join them.`)
    process.exit(1)
  } else console.log(`md-wrap: ${files.length} Markdown files, one line per paragraph`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
