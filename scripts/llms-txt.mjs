// Publishes the design pages as raw Markdown beside the Storybook build. Coding agents read them live from the hosted
// site: SKILL.md, the design skill's one file, tells them to fetch llms.txt first and then only the pages a task needs.
// Writes into the output directory (default storybook-static):
//   llms.txt        the index (llmstxt.org): the aperia-ds5 version the pages describe, then every page of the site
//                   map, in site order, with its lead
//   llms-full.txt   the same header, then every page in one file, in site order, each preceded by its URL
//   llms/<path>.md  every page at the same relative path as in site/content, so the links between pages
//                   keep working
//   llms/<path>     every file under assets/ (when the folder exists), which SKILL.md may link, and any other
//                   non-page file a page links to
// The site map is site/src/site.ts, read by scripts/lib/site-map.mjs.
// Every page is served in full (decided 2026-11-30). A page the review list (docs/review.json) does not
// publish is marked Preview: its Markdown carries the Preview line under its lead (scripts/lib/review.mjs), and its entry
// in llms.txt ends with "Preview." ("Preview, usage only." for a component with no guidance). The dev-only pages (the
// Status page) are left out. The review states and the owner's notes are never served.
//   node scripts/llms-txt.mjs [--out <dir>]   write the files (npm run build:storybook runs it after storybook build)
//   node scripts/llms-txt.mjs --package       write the copy the npm package ships, into dist/docs (npm run build:lib
//                                             runs it, so `npm publish` packs it): llms.txt and llms/, with every link
//                                             relative to llms.txt, so an app's agent reads the pages of the version
//                                             it installed. llms-full.txt is left out, since it repeats every page.
//   node scripts/llms-txt.mjs --check         fail when a page is missing, unlisted, missing from the review list, or a
//                                             link resolves to nothing, or when the files would break the deployed
//                                             site's contract (buildProblems in scripts/lib/review.mjs); writes nothing
//   node scripts/llms-txt.mjs --check-build [<dir>]   fail when a built site (default storybook-static) breaks that
//                                             contract: a Preview page without its line, a review state name or note,
//                                             the owner's local notes, or the Status page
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
  leadOf,
  patternComponentPages,
  readPage,
  sections,
  titleOf,
} from "./lib/site-map.mjs"
import {
  DEV_ONLY_PAGES,
  PREVIEW_NOTE,
  USAGE_ONLY_NOTE,
  buildProblems,
  checkReviewList,
  isPublished,
  servedPage,
  storybookPages,
} from "./lib/review.mjs"
import { NOTES_FILE } from "./lib/docs-gate.mjs"
import { removals } from "./lib/status-data.mjs"

const args = process.argv.slice(2)
const CHECK = args.includes("--check")
const CHECK_BUILD = args.includes("--check-build")
const PACKAGE = args.includes("--package")
const outIndex = args.indexOf("--out")
const OUT = resolve(
  ROOT,
  outIndex >= 0 ? (args[outIndex + 1] ?? "") : PACKAGE ? "dist/docs" : "storybook-static"
)
const localNotes = () => (existsSync(NOTES_FILE) ? readFileSync(NOTES_FILE, "utf8") : "")

if (CHECK_BUILD) {
  const named = args[args.indexOf("--check-build") + 1]
  checkBuild(resolve(ROOT, named && !named.startsWith("--") ? named : "storybook-static"))
}

/** The proof that a built site keeps the deployed site's contract (buildProblems in scripts/lib/review.mjs). */
function checkBuild(dir) {
  if (!existsSync(dir)) {
    console.log(`llms.txt --check-build: ${dir} does not exist; build it with npm run build:storybook`)
    process.exit(1)
  }
  const files = (d) =>
    readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]
    )
  const TEXT = /\.(js|mjs|cjs|html|json|txt|md|css|map|svg)$/
  const outputs = new Map(
    files(dir)
      .filter((f) => TEXT.test(f))
      .map((f) => [relative(dir, f).split(sep).join("/"), readFileSync(f, "utf8")])
  )
  const all = [
    ...sections.flatMap((s) => [...s.pages, ...s.groups.flatMap((g) => g.pages)]),
    ...patternComponentPages,
  ].map(({ file }) => [file, readPage(file) ?? ""])
  const problems = buildProblems({ outputs, pages: new Map(all), notes: localNotes(), storybook: true })
  if (problems.length) {
    console.log(
      `llms.txt --check-build: ${problems.length} problem(s) in ${relative(ROOT, dir) || dir}\n${problems.map((p) => `  ${p}`).join("\n")}`
    )
    process.exit(1)
  }
  const preview = all.filter(([file]) => !isPublished(file) && !DEV_ONLY_PAGES.includes(file)).length
  console.log(
    `llms.txt --check-build: ${outputs.size} built file(s) keep the contract: ${preview} Preview page(s) carry their line, no review state or note, no Status page`
  )
  process.exit(0)
}

const VERSION = JSON.parse(
  readFileSync(join(ROOT, "package.json"), "utf8")
).version
// The package's copy links each page relative to llms.txt, so the links resolve inside node_modules/aperia-ds5/dist/docs.
const urlOf = (file) => (PACKAGE ? `./llms/${file}` : `${BASE}/llms/${file}`)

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
const listed = index.flatMap((s) => s.groups.flatMap((g) => g.pages))
// The dev-only pages (the Status page) are in the site map for the dev server, but never served.
const pages = listed.filter(({ file }) => !DEV_ONLY_PAGES.includes(file))
for (const s of index)
  for (const g of s.groups) g.pages = g.pages.filter(({ file }) => !DEV_ONLY_PAGES.includes(file))

const seen = new Set()
for (const { file } of listed) {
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
      if (DEV_ONLY_PAGES.includes(resolved))
        errors.push(`${file} links to ${target}, a page only the dev server shows: drop the link`)
      else if (!seen.has(resolved))
        errors.push(
          `${file} links to ${target}, a page that is not in the site map`
        )
    } else assets.add(resolved)
  }
}

// The review list: an entry for every page, and no entry for a page that does not exist.
errors.push(
  ...checkReviewList({ files: listed.map((p) => p.file), storybook: storybookPages() })
)
// The Status page reads what 0.4.0 removed from CHANGELOG.md.
const removed = removals()
if (!removed.rows.length || !removed.pages)
  errors.push(
    'CHANGELOG.md has lost the 0.4.0 removal table ("| Removed | Use instead |") or the bullet that names the removed pattern pages, which the Status page reads'
  )

// What the site serves for each page: the page as it is when the review list publishes it, else marked Preview.
const served = new Map(
  [...text].map(([file, body]) => [file, servedPage(file, body)])
)

if (errors.length) {
  console.log(
    `llms.txt: ${errors.length} problem(s)\n${errors.map((e) => `  ${e}`).join("\n")}`
  )
  process.exit(1)
}
// llms.txt
const entry = ({ file, name, note }) => {
  const body = text.get(file)
  const lead = leadOf(body)
  return `- [${name ?? titleOf(body) ?? file}](${urlOf(file)})${lead ? `: ${lead}` : ""}${note ? ` ${note}` : ""}`
}
// The header, which llms-full.txt shares. SKILL.md tells agents to read the version from its `aperia-ds5 version:` line.
const header = [
  "# Aperia Design Language",
  "",
  "> The design language of Aperia's apps: the foundations, components, patterns and examples that every Aperia app is built from with the aperia-ds5 React library.",
  "",
  `aperia-ds5 version: ${VERSION}`,
  "",
  "Coding agents: follow the aperia-ds5 design skill (SKILL.md in the aperia-ds5 package, or the aperia-ds5:design skill in Claude Code) for the order of work and the review, and read from this index only the pages a task needs.",
  "",
  PACKAGE
    ? "Every link below is a Markdown page, at a path relative to this file, and the pages link to each other by relative path."
    : `Every link below is a Markdown page, and the pages link to each other by relative path. ${BASE}/llms-full.txt holds every page in one file.`,
  "",
  `A page marked "${PREVIEW_NOTE}" has guidance that may still change. Follow it, and where two pages disagree, prefer the one that is not marked Preview. On a page marked "${USAGE_ONLY_NOTE}", use the component as its usage and props show, and invent no rules.`,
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

const full = [
  `${header.join("\n")}\n`,
  ...pages.map(
    ({ file }) => `Source: ${urlOf(file)}\n\n${served.get(file).trim()}\n`
  ),
]
// Every file the site would serve, so the check below reads exactly what is written.
const outputs = new Map([
  ["llms.txt", `${lines.join("\n")}\n`],
  ...(PACKAGE ? [] : [["llms-full.txt", `${full.join("\n---\n\n")}`]]),
  ...pages.map(({ file }) => [`llms/${file}`, served.get(file)]),
])
const problems = buildProblems({ outputs, pages: text, notes: localNotes() })
if (problems.length) {
  console.log(
    `llms.txt: the hosted files would break the deployed site's contract\n${problems.map((p) => `  ${p}`).join("\n")}`
  )
  process.exit(1)
}
const preview = pages.filter(({ published }) => !published).length
if (CHECK) {
  console.log(
    `llms.txt: ${pages.length} pages and ${assets.size} linked file(s) match the site map and the review list; every link resolves; ${preview} page(s) are marked Preview, and the hosted files hold no review state, note or dev-only page`
  )
  process.exit(0)
}

// Write. Only <out>/llms and the .txt files are touched; the Storybook build beside them is left alone.
rmSync(join(OUT, "llms"), { recursive: true, force: true })
mkdirSync(join(OUT, "llms"), { recursive: true })
const put = (file, body) => {
  const to = join(OUT, "llms", file)
  mkdirSync(dirname(to), { recursive: true })
  if (body === undefined) copyFileSync(join(PAGES, file), to)
  else writeFileSync(to, body)
}
for (const { file } of pages) put(file, served.get(file))
for (const file of assets) put(file)

writeFileSync(join(OUT, "llms.txt"), outputs.get("llms.txt"))
if (!PACKAGE) writeFileSync(join(OUT, "llms-full.txt"), outputs.get("llms-full.txt"))
console.log(
  `llms.txt: ${pages.length} pages (${preview} marked Preview) and ${assets.size} linked file(s) written to ${OUT.startsWith(ROOT + sep) ? relative(ROOT, OUT) : OUT} (${PACKAGE ? "llms.txt, llms/" : "llms.txt, llms-full.txt, llms/"})`
)
