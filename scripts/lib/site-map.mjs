// Reads the docs' site map (docs/design-language/site.ts), the pattern components' list and each page's title and lead,
// for the scripts that publish and check the design pages: scripts/llms-txt.mjs (the hosted Markdown pages and
// llms.txt) and scripts/check-docs.mjs (the links of SKILL.md, which point at the hosted pages).
import { existsSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { NO_GUIDANCE, NO_GUIDANCE_LINE, isPublished, previewNote, reviewOf } from "./review.mjs"

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..")
/** The design pages: every page of the site map, at the same path as on the docs site under /llms/. */
export const PAGES = join(ROOT, "docs/design-language/pages")
/** The design skill's one file, which agents read from the plugin or the npm package. It links the hosted pages. */
export const SKILL_MD = join(ROOT, "plugins/aperia-ds5/skills/design/SKILL.md")

/**
 * The docs site, which Vercel deploys from `main`. SKILL.md links every page as `${SITE_URL}/llms/<path>`, and
 * check-docs holds its links to this address, so moving the site means changing this line and SKILL.md's links.
 */
export const SITE_URL = "https://aperia-ds5.vercel.app"
/** The address the hosted files are written for: SITE_URL, or DOCS_BASE_URL for a build served somewhere else. */
export const BASE_URL = (process.env.DOCS_BASE_URL || SITE_URL).replace(
  /\/+$/,
  ""
)

const site = readFileSync(join(ROOT, "docs/design-language/site.ts"), "utf8")
export const patternComponents = JSON.parse(
  readFileSync(
    join(ROOT, "docs/design-language/pattern-components.json"),
    "utf8"
  )
)

/** The page's file under PAGES, or undefined when it does not exist. */
export const readPage = (file) => {
  const path = join(PAGES, file)
  return existsSync(path) ? readFileSync(path, "utf8") : undefined
}

export const titleOf = (text) => text.match(/^# (.+)$/m)?.[1]?.trim()

/** A page's lead, its first paragraph under the title, cut to its first sentence, with links reduced to their text. */
export function leadOf(text) {
  const paragraph = text
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .split(/\n\s*\n/)
    .find((block) => block.trim() && !block.trim().startsWith("#"))
  const plain = (paragraph ?? "")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .trim()
  return plain.split(/(?<=[.?!])\s+(?=[A-Z"“`])/)[0] ?? ""
}

// Walk the site map's literal, as scripts/sidebar-order.mjs does: section title, group title, then its pages.
export const sections = []
let section, group
for (const line of site.split("\n")) {
  let m
  if ((m = line.match(/^export const (\w+): Section</))) {
    section = { title: "", pages: [], groups: [] }
    sections.push(section)
    group = null
    continue
  }
  if (!section) continue
  if ((m = line.match(/^ {2}title: "([^"]+)"/))) {
    section.title = m[1]
    continue
  }
  if ((m = line.match(/^ {6}title: "([^"]+)"/))) {
    group = { title: m[1], pages: [] }
    section.groups.push(group)
    continue
  }
  for (const f of line.matchAll(/file: "([^"]+)"/g))
    (group ?? section).pages.push({ file: f[1] })
  // A component's folder and name, whether Prettier keeps its entry on one line or splits it.
  for (const d of line.matchAll(/\bdir: "([^"]+)"/g))
    (group ?? section).pages.push({ file: `components/${d[1]}.md` })
  for (const n of line.matchAll(/\bname: "([^"]+)"/g)) {
    const pages = (group ?? section).pages
    pages[pages.length - 1].name = n[1]
  }
}

/** The pattern components (the ones whose home is a pattern page), as pages like the site map's. */
export const patternComponentPages = Object.entries(patternComponents).map(
  ([dir, { name }]) => ({ file: `components/${dir}.md`, name })
)

// Each page's review state, from the review list (docs/design-language/review.json): `published` when the deployed
// site shows it with no Preview label, `soon` when it is a component file with no guidance yet, `note` what its entry
// in llms.txt ends with.
for (const page of [
  ...sections.flatMap((s) => [...s.pages, ...s.groups.flatMap((g) => g.pages)]),
  ...patternComponentPages,
]) {
  page.published = isPublished(page.file)
  page.soon = reviewOf(page.file).state === NO_GUIDANCE
  page.note = previewNote(page.file)
}

export { NO_GUIDANCE_LINE }
