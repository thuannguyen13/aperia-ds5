import { test } from "node:test"
import assert from "node:assert/strict"
import { addReadableNote, headerOf, walkWithoutJs } from "./readable-site.mjs"

const LLMS = [
  "# Aperia Design Language",
  "",
  "> The design language of Aperia's apps.",
  "",
  "## Components",
  "",
  "- [Button](https://aperia-ds5.vercel.app/llms/components/button.md): A button gives users a way to act.",
].join("\n")
const LEAD = "A button gives users a way to act."
const STORYBOOK = `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>storybook - Storybook</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`
const header = headerOf(LLMS)
const site = (index) => {
  const files = { "index.html": index, "llms.txt": LLMS, "llms/components/button.md": `# Button\n\n${LEAD}\n` }
  return (file) => files[file]
}

test("the header comes from llms.txt's title and description lines", () =>
  assert.deepEqual(header, { title: "Aperia Design Language", description: "The design language of Aperia's apps." }))

test("index.html with the note lets a reader without JavaScript reach Button's lead", () =>
  assert.deepEqual(walkWithoutJs(site(addReadableNote(STORYBOOK, header)), { title: header.title, lead: LEAD }), []))

test("Storybook's own index.html, with no note or link, fails and says what to restore", () => {
  const problems = walkWithoutJs(site(STORYBOOK), { title: header.title, lead: LEAD })
  assert.equal(problems.length, 2)
  assert.match(problems[0], /<title> is not "Aperia Design Language".*restore node scripts\/readable-site\.mjs/)
  assert.match(problems[1], /no <a href="llms\.txt"> in its body.*restore the note/)
})

test("a link to llms.txt only in the head is not enough: a reader that drops the head finds no text", () => {
  const headOnly = STORYBOOK.replace("</head>", '<link rel="alternate" href="llms.txt" /></head>').replace(
    "storybook - Storybook",
    "Aperia Design Language"
  )
  assert.match(walkWithoutJs(site(headOnly), { title: header.title, lead: LEAD })[0], /no <a href="llms\.txt">/)
})

test("a Button page without its lead fails", () => {
  const read = (file) => (file === "llms/components/button.md" ? "# Button\n" : site(addReadableNote(STORYBOOK, header))(file))
  assert.match(walkWithoutJs(read, { title: header.title, lead: LEAD })[0], /does not hold Button's lead/)
})

test("the note sits before #root, and its script removes it when JavaScript runs", () => {
  const html = addReadableNote(STORYBOOK, header)
  assert.ok(html.indexOf('id="readable-site-note"') < html.indexOf('<div id="root">'))
  assert.match(html, /<script>document\.getElementById\("readable-site-note"\)\.remove\(\)<\/script>\s*<!-- \/readable-site -->\s*<div id="root">/)
  assert.match(html, /<meta name="description" content="The design language of Aperia's apps\." \/>/)
  assert.match(html, /<link rel="alternate" type="text\/plain" href="llms\.txt"/)
})

test("running it twice adds the note once", () => {
  const twice = addReadableNote(addReadableNote(STORYBOOK, header), header)
  assert.equal(twice.split('id="readable-site-note"').length, 2)
  assert.equal(twice, addReadableNote(STORYBOOK, header))
})

test("a page with no #root, such as iframe.html, takes the note at the top of its body", () => {
  const iframe = STORYBOOK.replace('<div id="root"></div>', '<div id="storybook-root"></div>')
  const html = addReadableNote(iframe, header)
  assert.ok(html.indexOf("<body>") < html.indexOf('id="readable-site-note"'))
  assert.ok(html.indexOf('id="readable-site-note"') < html.indexOf('id="storybook-root"'))
})
