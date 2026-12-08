// The color tokens of styles/base.css as a CSS override file an app copies. Built from base.css itself, so it never drifts.
// Plain TypeScript with no imports, so scripts/check-docs.test.mjs can run it.

/** Custom properties of :root and .dark that are not colors. Every other one is a color token. */
const NOT_COLOR = /^(radius|font|shadow|panel|rail)(-|$)/

const HEADER = `/*
  Color overrides for an Aperia app. Import this file after aperia-ds5/base.css.
  Keep the names and change only the values you need, then delete every line you do not change.
  These are the library's own values today.
*/`

/** The color declarations of a rule block (":root" or ".dark") in base.css, one per line, in base.css's order. */
function colorLines(css: string, selector: string): string[] {
  const block = css.match(
    new RegExp(`^${selector.replace(".", "\\.")}\\s*\\{([\\s\\S]*?)^\\}`, "m")
  )?.[1]
  if (block === undefined) throw new Error(`base.css has no ${selector} block`)
  const lines: string[] = []
  // A comment on its own is skipped; a comment right after a declaration stays (it names the hex of an oklch value).
  for (const m of block.matchAll(
    /\/\*[\s\S]*?\*\/|--([\w-]+):\s*([^;]*);([ \t]*\/\*[^\n]*?\*\/)?/g
  )) {
    const [, name, value, trailing] = m
    if (!name || NOT_COLOR.test(name)) continue
    lines.push(
      `  --${name}: ${value.replace(/\s+/g, " ").trim()};${trailing ? ` ${trailing.trim()}` : ""}`
    )
  }
  return lines
}

/** The override template: a header comment, then `:root` and `.dark` with every color token of `baseCss`. */
export function baseCssTemplate(baseCss: string): string {
  return [
    HEADER,
    "",
    `:root {\n${colorLines(baseCss, ":root").join("\n")}\n}`,
    "",
    `.dark {\n${colorLines(baseCss, ".dark").join("\n")}\n}`,
    "",
  ].join("\n")
}
