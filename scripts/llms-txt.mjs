// Publishes the design pages as raw Markdown beside the Storybook build. Coding agents read them live from the hosted
// site: SKILL.md, the design skill's one file, tells them to fetch llms.txt first and then only the pages a task needs.
// Writes into the output directory (default storybook-static):
//   llms.txt        the index (llmstxt.org): the aperia-ds5 version the pages describe, then every page of the site
//                   map, in site order, with its lead
//   llms-full.txt   the same header, then every page in one file, in site order, each preceded by its URL
//   llms/<path>.md  every page at the same relative path as in docs/design-language/pages, so the links between pages
//                   keep working
//   llms/<path>     every file under assets/, such as assets/brand.example.css, which SKILL.md links, and any other
//                   non-page file a page links to
// The site map is docs/design-language/site.ts, read by scripts/lib/site-map.mjs.
//   node scripts/llms-txt.mjs [--out <dir>]   write the files (npm run build:storybook runs it after storybook build)
//   node scripts/llms-txt.mjs --check         fail when a page is missing, unlisted or a link resolves to nothing; writes nothing
// DOCS_BASE_URL sets the site's address in the links (default SITE_URL in scripts/lib/site-map.mjs), to serve a build
// from somewhere else, such as a local server.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, posix, relative, resolve, sep } from "node:path"
import {
  BASE_URL as BASE,
  PAGES,
  ROOT,
  SOON_NOTE,
  leadOf,
  patternComponentPages,
  readPage,
  sections,
  titleOf,
} from "./lib/site-map.mjs"

const args = process.argv.slice(2)
const CHECK = args.includes("--check")
const outIndex = args.indexOf("--out")
const OUT = resolve(
  ROOT,
  outIndex >= 0 ? (args[outIndex + 1] ?? "") : "storybook-static"
)
const VERSION = JSON.parse(
  readFileSync(join(ROOT, "package.json"), "utf8")
).version
const urlOf = (file) => `${BASE}/llms/${file}`

const errors = []

// The index's structure: each section in site order, its pages outside any group first, then its groups. The
// Components section also lists the pattern components, whose guidance sits on a pattern page, as a last group.
const index = sections.map((s) => {
  const groups = [
    ...(s.pages.length ? [{ title: "", pages: s.pages }] : []),
    ...s.groups,
  ]
  if (s.title === "Components")
    groups.push({ title: "Pattern components", pages: patternComponentPages })
  return { title: s.title, groups }
})
const pages = index.flatMap((s) => s.groups.flatMap((g) => g.pages))

const seen = new Set()
for (const { file } of pages) {
  if (seen.has(file)) errors.push(`${file} is listed twice in the site map`)
  seen.add(file)
}

const text = new Map()
for (const { file } of pages) {
  const body = readPage(file)
  if (body === undefined)
    errors.push(`site.ts names ${file}, which is not on disk`)
  else text.set(file, body)
}

/** Every Markdown file under the pages' folder, as a path relative to it with forward slashes. */
function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return markdownFiles(path)
    return entry.name.endsWith(".md")
      ? [relative(PAGES, path).split(sep).join("/")]
      : []
  })
}
for (const file of markdownFiles(PAGES))
  if (!seen.has(file))
    errors.push(
      `${file} is on disk but not in the site map, so not in llms.txt`
    )

// Links: every relative link of a page must resolve to a file in the pages' folder. A Markdown file must be a listed page; any
// other file is copied beside the pages. Every file under assets/ is copied too, since SKILL.md links them by URL.
const assets = new Set(
  existsSync(join(PAGES, "assets"))
    ? readdirSync(join(PAGES, "assets"), { withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => `assets/${entry.name}`)
    : []
)
const stripCode = (body) =>
  body.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").replace(/`[^`\n]*`/g, "")
for (const [file, body] of text) {
  const targets = [
    ...stripCode(body).matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g),
    ...stripCode(body).matchAll(/^\s{0,3}\[[^\]]+\]:\s*(\S+)/gm),
  ].map((m) => m[1])
  for (const target of targets) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue
    const path = decodeURI(target.split(/[#?]/)[0])
    const resolved = posix.normalize(posix.join(posix.dirname(file), path))
    if (resolved.startsWith("../") || !existsSync(join(PAGES, resolved))) {
      errors.push(`${file} links to ${target}, which resolves to nothing`)
    } else if (resolved.endsWith(".md")) {
      if (!seen.has(resolved))
        errors.push(
          `${file} links to ${target}, a page that is not in the site map`
        )
    } else assets.add(resolved)
  }
}

if (errors.length) {
  console.log(
    `llms.txt: ${errors.length} problem(s)\n${errors.map((e) => `  ${e}`).join("\n")}`
  )
  process.exit(1)
}
if (CHECK) {
  console.log(
    `llms.txt: ${pages.length} pages and ${assets.size} linked file(s) match the site map; every link resolves`
  )
  process.exit(0)
}

// llms.txt
const entry = ({ file, name, soon }) => {
  const body = text.get(file)
  const lead = leadOf(body)
  return `- [${name ?? titleOf(body) ?? file}](${urlOf(file)})${lead ? `: ${lead}` : ""}${soon ? ` ${SOON_NOTE}` : ""}`
}
// The header, which llms-full.txt shares. SKILL.md tells agents to read the version from its `aperia-ds5 version:` line.
const header = [
  "# Aperia Design Language",
  "",
  "> The design language of Aperia's apps: the foundations, components, patterns and examples that every Aperia app is built from with the aperia-ds5 React library.",
  "",
  `aperia-ds5 version: ${VERSION}`,
  "",
  "Coding agents: follow the aperia-ds5 design skill (SKILL.md in the aperia-ds5 package, or the aperia-ds5:design skill in Claude Code) for the order of work and the review, and fetch from this index only the pages a task needs.",
  "",
  `Every link below is a Markdown page, and the pages link to each other by relative path. ${BASE}/llms-full.txt holds every page in one file.`,
]
const lines = [...header]
for (const s of index) {
  lines.push("", `## ${s.title}`)
  for (const g of s.groups) {
    lines.push("")
    if (g.title) lines.push(`### ${g.title}`, "")
    lines.push(...g.pages.map(entry))
  }
}

// Write. Only <out>/llms and the two .txt files are touched; the Storybook build beside them is left alone.
rmSync(join(OUT, "llms"), { recursive: true, force: true })
mkdirSync(join(OUT, "llms"), { recursive: true })
const copy = (file) => {
  const to = join(OUT, "llms", file)
  mkdirSync(dirname(to), { recursive: true })
  copyFileSync(join(PAGES, file), to)
}
for (const { file } of pages) copy(file)
for (const file of assets) copy(file)

writeFileSync(join(OUT, "llms.txt"), `${lines.join("\n")}\n`)
const full = [
  `${header.join("\n")}\n`,
  ...pages.map(
    ({ file }) => `Source: ${urlOf(file)}\n\n${text.get(file).trim()}\n`
  ),
]
writeFileSync(join(OUT, "llms-full.txt"), `${full.join("\n---\n\n")}`)
console.log(
  `llms.txt: ${pages.length} pages and ${assets.size} linked file(s) written to ${OUT.startsWith(ROOT + sep) ? relative(ROOT, OUT) : OUT} (llms.txt, llms-full.txt, llms/)`
)
