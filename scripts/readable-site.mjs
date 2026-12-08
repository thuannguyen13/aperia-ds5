// Makes the built docs site readable without JavaScript. Storybook draws every page with JavaScript, so a reader that
// does not run it (an agent's page reader, curl) gets an empty <div id="root"> and the title "storybook - Storybook".
// The pages already exist as text beside the build (scripts/llms-txt.mjs writes llms.txt, llms-full.txt and
// llms/<path>.md); this script points the HTML at them, so the text has one source, site/content.
//   node scripts/readable-site.mjs [<dir>]           rewrite <dir>/index.html and <dir>/iframe.html (default
//                                                     storybook-static), after llms-txt.mjs has written llms.txt: the
//                                                     title and description from llms.txt's header, a
//                                                     <link rel="alternate"> to llms.txt, and a note with links to the
//                                                     text that an inline script removes as soon as JavaScript runs
//   node scripts/readable-site.mjs --check [<dir>]   read the build as a reader without JavaScript does: from
//                                                     index.html's raw HTML to llms.txt, then to Button's page, which
//                                                     must hold the lead of site/content/components/button.md
// npm run build:storybook runs both, so the deploy (Vercel) and GitHub's checks (.github/workflows/checks.yml) fail
// when the way in is lost. Its tests are in scripts/readable-site.test.mjs.
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join, posix, relative, resolve } from "node:path"
import { BASE_URL, ROOT, SITE_URL, leadOf, readPage } from "./lib/site-map.mjs"

const START = "<!-- readable-site -->"
const END = "<!-- /readable-site -->"
const NOTE_ID = "readable-site-note"
const marked = (html) => `${START}${html}${END}`
const unmark = (html) => html.replace(new RegExp(`${START}[\\s\\S]*?${END}\\s*`, "g"), "")
const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** The site's name and description, from llms.txt's header: its "# " line and its "> " line. */
export function headerOf(llmsTxt) {
  const title = llmsTxt.match(/^# (.+)$/m)?.[1]?.trim()
  const description = llmsTxt.match(/^> (.+)$/m)?.[1]?.trim()
  if (!title || !description) throw new Error("llms.txt has no '# ' title or '> ' description line to name the site with")
  return { title, description }
}

/** The note a reader without JavaScript gets, in the body; people never see it, since its script removes it at once. */
export function noteOf({ title, description }) {
  return [
    `<div id="${NOTE_ID}">`,
    `<h1>${escape(title)}</h1>`,
    `<p>${escape(description)}</p>`,
    "<p>This site draws its pages with JavaScript. Every page also reads as text:</p>",
    "<ul>",
    '<li><a href="llms.txt">llms.txt</a>, the index, which links every page</li>',
    '<li><a href="llms-full.txt">llms-full.txt</a>, every page in one file</li>',
    '<li><a href="llms/components/button.md">llms/&lt;path&gt;.md</a>, each page on its own, such as llms/components/button.md</li>',
    "</ul>",
    "</div>",
    `<script>document.getElementById("${NOTE_ID}").remove()</script>`,
  ].join("\n")
}

/**
 * The page with its title and description set, a <link rel="alternate"> to llms.txt, and the note before #root (or at
 * the top of the body). Running it again replaces what it added, so it never adds the note twice.
 */
export function addReadableNote(html, header) {
  let out = unmark(html)
  const head = [
    `<meta name="description" content="${escape(header.description)}" />`,
    '<link rel="alternate" type="text/plain" href="llms.txt" title="Every page as text" />',
  ].join("\n")
  if (!/<title>[\s\S]*?<\/title>/.test(out) || !/<\/head>/.test(out) || !/<body[^>]*>/.test(out))
    throw new Error("the page has no <title>, </head> or <body> to add the note to")
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(header.title)}</title>`)
  out = out.replace(/<\/head>/, `${marked(head)}\n</head>`)
  const note = `${marked(noteOf(header))}\n`
  return /<div id="root">/.test(out)
    ? out.replace(/<div id="root">/, `${note}<div id="root">`)
    : out.replace(/<body[^>]*>/, (body) => `${body}\n${note}`)
}

/** The hrefs of the <a> links in a page's body, in order. */
const bodyLinks = (html) =>
  [...(html.split(/<body[^>]*>/)[1] ?? "").matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1])

/** A link in llms.txt as a path in the build: the site's address (or DOCS_BASE_URL) stripped, or a relative path. */
const pathOf = (href, from = "") => {
  for (const base of [BASE_URL, SITE_URL])
    if (href.startsWith(`${base}/`)) return decodeURI(href.slice(base.length + 1))
  if (/^[a-z]+:/i.test(href)) return undefined
  return posix.normalize(posix.join(posix.dirname(from), decodeURI(href.split(/[#?]/)[0])))
}

/**
 * Walks the built site as a reader without JavaScript: index.html's raw HTML, its link to llms.txt, the index's link to
 * Button's page, then that page, which must hold Button's lead. `read(path)` gives a built file's text, or undefined.
 * Returns the problems, each saying what to restore; none when a reader gets through.
 */
export function walkWithoutJs(read, { title, lead }) {
  const index = read("index.html")
  if (index === undefined) return ["index.html is missing from the build: run npm run build:storybook"]
  const problems = []
  if (!index.includes(`<title>${escape(title)}</title>`))
    problems.push(
      `index.html's <title> is not "${title}" (llms.txt's title): restore node scripts/readable-site.mjs in build:storybook`
    )
  if (!bodyLinks(index).includes("llms.txt"))
    return [
      ...problems,
      'index.html\'s raw HTML has no <a href="llms.txt"> in its body, so a reader without JavaScript finds no text: restore the note node scripts/readable-site.mjs adds after storybook build',
    ]
  const llms = read("llms.txt")
  if (llms === undefined)
    return [...problems, "index.html links llms.txt, which the build does not hold: restore node scripts/llms-txt.mjs in build:storybook"]
  const href = llms.match(/^- \[Button\]\(([^)\s]+)\)/m)?.[1]
  if (!href) return [...problems, "llms.txt lists no [Button] page: restore Button in site/src/site.ts"]
  const path = pathOf(href, "llms.txt")
  const page = path === undefined ? undefined : read(path)
  if (page === undefined)
    return [...problems, `llms.txt links Button at ${href}, which the build does not hold: llms/components/button.md must be written beside it`]
  if (!page.includes(lead))
    problems.push(`${path} does not hold Button's lead ("${lead}"): it must be site/content/components/button.md as served`)
  return problems
}

const isMain = import.meta.url === `file://${process.argv[1]}`
if (isMain) {
  const args = process.argv.slice(2)
  const CHECK = args.includes("--check")
  const named = args.find((a) => !a.startsWith("--"))
  const dir = resolve(ROOT, named ?? "storybook-static")
  const shown = relative(ROOT, dir) || dir
  const read = (file) => {
    const path = join(dir, file)
    return path.startsWith(dir) && existsSync(path) ? readFileSync(path, "utf8") : undefined
  }
  const llms = read("llms.txt")
  if (llms === undefined) {
    console.log(`readable-site: ${shown}/llms.txt does not exist; run node scripts/llms-txt.mjs first (npm run build:storybook does)`)
    process.exit(1)
  }
  const header = headerOf(llms)
  if (CHECK) {
    const lead = leadOf(readPage("components/button.md") ?? "")
    const problems = walkWithoutJs(read, { title: header.title, lead })
    if (problems.length) {
      console.log(`readable-site --check: a reader without JavaScript cannot get through ${shown}\n${problems.map((p) => `  ${p}`).join("\n")}`)
      process.exit(1)
    }
    console.log(`readable-site --check: a reader without JavaScript gets from ${shown}/index.html to llms.txt to Button's page and its lead`)
  } else {
    const changed = ["index.html", "iframe.html"].filter((file) => {
      const html = read(file)
      if (html === undefined) return false
      writeFileSync(join(dir, file), addReadableNote(html, header))
      return true
    })
    if (!changed.includes("index.html")) {
      console.log(`readable-site: ${shown}/index.html does not exist; run storybook build first`)
      process.exit(1)
    }
    console.log(`readable-site: ${changed.join(" and ")} in ${shown} now point a reader without JavaScript at llms.txt`)
  }
}
