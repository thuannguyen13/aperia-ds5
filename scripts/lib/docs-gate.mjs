// The review gate in Storybook (the list: docs/design-language/review.json, read through scripts/lib/review.mjs).
//
// A production build (`storybook build`, which Vercel deploys) holds no guidance of a page that is not published:
// - every `?raw` import of a page under docs/design-language/pages serves the trimmed page (its title, its lead, the
//   coming-soon line, and a component file's generated part), so the bundles never hold the rest of the text;
// - the .mdx of such a page is replaced by one that renders only that: the same Meta, and SkillDoc or ComponentHome
//   with no live examples. A pattern page keeps its components' code (PatternCode), which comes from tested code.
// The dev server (`storybook dev`) serves every page in full, so the owner reviews the real text locally; SkillDoc
// shows a banner on each page that is not published yet.
//
// It also serves two virtual modules to the Status page (docs/design-language/status.tsx):
// - `virtual:docs-status`: the data read from the code (scripts/lib/status-data.mjs);
// - `virtual:status-notes`: the lead's notes for the owner (docs/plans/status-notes.md), on the dev server only. A
//   production build gets null, so the notes never reach the deployed site, and a missing file is not an error.
import { existsSync, readFileSync } from "node:fs"
import { dirname, join, relative, sep } from "node:path"
import { DOCS, PAGE_SOON_LINE, PAGES, REVIEW, ROOT, isPublished, mdxPage, trimmedPage } from "./review.mjs"

export const NOTES_FILE = join(ROOT, "docs/plans/status-notes.md")
const STATUS_ID = "virtual:docs-status"
const NOTES_ID = "virtual:status-notes"
const RAW = /[?&]raw(?:&|$)/

const toPosix = (p) => p.split(sep).join("/")

/**
 * The .mdx a production build serves for a page that is not published, or undefined when the page is published (or
 * the file renders no page of the list).
 */
export function gatedMdx(file, source, review = REVIEW) {
  const page = mdxPage(file, source)
  if (!page || isPublished(page.key, review)) return undefined
  const meta = source.match(/^\s*<Meta\b[^>]*\/>\s*$/m)?.[0].trim()
  if (!meta) return undefined
  const importOf = (name) =>
    source.match(new RegExp(`^import \\* as ${name} from ["'][^"']+["'];?\\s*$`, "m"))?.[0].trim()
  const docs = toPosix(relative(dirname(file), DOCS)) || "."
  const lines = [`import { Meta } from "@storybook/addon-docs/blocks"`]
  const of = meta.match(/\bof=\{(\w+)\}/)?.[1]
  if (of) lines.push(importOf(of))
  let body
  if (page.kind === "component") {
    lines.push(`import { ComponentHome } from "${docs}/component-page"`)
    body = `<ComponentHome guide="${page.key}" />`
  } else if (page.kind === "page") {
    const name = source.match(/<SkillDoc\b[\s\S]*?\bsource=\{(\w+)/)[1]
    lines.push(
      source.match(new RegExp(`^import ${name} from ["'][^"']+\\?raw["'];?\\s*$`, "m"))[0].trim(),
      `import { SkillDoc } from "${docs}/skill-doc"`
    )
    // A pattern page's components keep their code, which comes from their stories and prop types.
    const code = source
      .match(/\bcode=\{\s*(<PatternCode\b[\s\S]*?\/>)\s*\}/)?.[1]
      ?.replace(/\s+/g, " ")
    if (code) {
      lines.push(`import { PatternCode } from "${docs}/component-page"`)
      for (const [, stories] of code.matchAll(/\bstories:\s*(\w+)/g)) lines.push(importOf(stories))
    }
    body = `<SkillDoc source={${name}}${code ? ` code={${code}}` : ""} />`
  } else {
    const title = source.match(/^# (.+)$/m)?.[1]?.trim() ?? page.key.split("/").pop()
    lines.push(`import { ComingSoonPage } from "${docs}/skill-doc"`)
    body = `<ComingSoonPage page={${JSON.stringify(page.key)}} title={${JSON.stringify(title)}} line={${JSON.stringify(PAGE_SOON_LINE)}} />`
  }
  return `${[...new Set(lines.filter(Boolean))].join("\n")}\n\n${meta}\n\n${body}\n`
}

/** The text a `?raw` import of a page serves, or undefined when the page is served as it is. */
export function gatedRaw(path, review = REVIEW) {
  const file = toPosix(relative(PAGES, path))
  if (file.startsWith("../") || !file.endsWith(".md") || isPublished(file, review)) return undefined
  return trimmedPage(readFileSync(path, "utf8"))
}

/** The Vite plugin. `gate` is true for a production build and false for the dev server. */
export function docsGatePlugin({ gate }) {
  return {
    name: "aperia:docs-gate",
    enforce: "pre",
    resolveId(id) {
      if (id === STATUS_ID || id === NOTES_ID) return `\0${id}`
      return undefined
    },
    async load(id) {
      if (id === `\0${NOTES_ID}`) {
        if (gate || !existsSync(NOTES_FILE)) return "export default null"
        this.addWatchFile(NOTES_FILE)
        return `export default ${JSON.stringify(readFileSync(NOTES_FILE, "utf8"))}`
      }
      if (id === `\0${STATUS_ID}`) {
        const { statusData, statusSources } = await import("./status-data.mjs")
        for (const source of statusSources()) this.addWatchFile(source)
        return `export default ${JSON.stringify(statusData())}`
      }
      if (!gate) return undefined
      const [path, query = ""] = id.split("?")
      if (RAW.test(`?${query}`) && path.endsWith(".md")) {
        const text = gatedRaw(path)
        return text === undefined ? undefined : `export default ${JSON.stringify(text)}`
      }
      if (!query && path.endsWith(".mdx"))
        return gatedMdx(path, readFileSync(path, "utf8")) ?? undefined
      return undefined
    },
  }
}

