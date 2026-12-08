#!/usr/bin/env node
/**
 * check-coverage.mjs
 *
 * Scans components/ui/ and prints a Markdown table showing which components
 * have Storybook stories (.stories.tsx) and Figma Code Connect (.figma.ts).
 *
 * Usage (from aperia-ds5/):
 *   node scripts/check-coverage.mjs
 *
 * Pipe into a file to capture the output:
 *   node scripts/check-coverage.mjs > /tmp/coverage.md
 *
 * The Status page (Get Started/Status) shows the same rows live, through coverage().
 */

import { readdirSync } from "fs"
import { join, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const UI_DIR = join(__dirname, "..", "components", "ui")
const FILE_URL = "https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id="

// Figma page per component folder. docs/guidelines/figma.md points here for these page IDs.
// Checked against the Figma API: every template node sits on its folder's page.
// Folders with no Figma page (attachment, bubble, marker, message)
// are left out and render "—".
const PAGES = {
  accordion: "1:434", alert: "21:322", "alert-dialog": "22:307",
  avatar: "23:988", badge: "23:995", breadcrumb: "23:1004", button: "34:6",
  "button-group": "18672:217548", calendar: "37:1900", card: "46:65",
  chart: "449:6176", checkbox: "46:67", collapsible: "60:434", combobox: "60:435",
  command: "60:436", "data-table": "244:2897", dialog: "112:477",
  "dropdown-menu": "89:189", empty: "18672:1039", field: "18684:15122",
  "hover-card": "216:2886", icon: "21003:22055", input: "65:520", "input-group": "18677:11182",
  "input-otp": "76:89", item: "18672:6033", kbd: "18665:239", label: "65:517",
  pagination: "65:516", popover: "193:1388",
  progress: "65:441", "radio-group": "64:316", "scroll-area": "296:207",
  select: "118:1264", separator: "118:2682", sheet: "216:3314", sidebar: "5143:200",
  skeleton: "64:243", slider: "61:169", sonner: "118:2756", spinner: "18665:1996",
  switch: "60:438", table: "184:890", tabs: "183:417", textarea: "177:367",
  toggle: "132:1671", "toggle-group": "123:75", tooltip: "122:10",
}

/** One row per folder of components/ui: its stories, its Code Connect templates and its Figma page. */
export function coverage() {
  return readdirSync(UI_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .map((name) => {
      const files = readdirSync(join(UI_DIR, name), { recursive: true })
      const page = PAGES[name]
      return {
        dir: name,
        label: name
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(""),
        stories: files.some((f) => f.endsWith(".stories.tsx")),
        figma: files.some((f) => f.endsWith(".figma.ts") || f.endsWith(".figma.batch.json")),
        templates: files.filter((f) => f.endsWith(".figma.ts")).length,
        link: page ? `${FILE_URL}${page.replace(":", "-")}` : undefined,
      }
    })
}

// Run only as a script: the Status page (scripts/lib/status-data.mjs) imports coverage().
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
const rows = coverage().map((row) => ({
  label: row.label,
  storiesCell: row.stories ? "✅" : "❌",
  figmaCell: row.figma ? "✅" : "❌",
  linkCell: row.link ? `[View Figma](${row.link})` : "—",
}))

// Print Markdown table
const header = `| Component | Stories | Code Connect | View Figma |`
const divider = `|-----------|:-------:|:------------:|------------|`
const tableRows = rows
  .map(
    ({ label, storiesCell, figmaCell, linkCell }) =>
      `| ${label} | ${storiesCell} | ${figmaCell} | ${linkCell} |`
  )
  .join("\n")

console.log([header, divider, tableRows].join("\n"))

// Summary
const withStories = rows.filter((r) => r.storiesCell === "✅").length
const withFigma = rows.filter((r) => r.figmaCell === "✅").length
const total = rows.length

console.log(`\n**Summary:** ${total} components total`)
console.log(`- Storybook: ${withStories}/${total} covered`)
console.log(`- Code Connect: ${withFigma}/${total} covered`)
}
