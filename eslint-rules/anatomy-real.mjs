// A docs picture draws the real component, except on a page that has no component at all.
//
// The owner's rule (2026-11-29): "Components display as actual component except for places like foundation or
// principle docs where there is no component at all; there we can use a wireframe as a way to visualize what we mean."
// Catches both directions, in `docs/design-language/examples/`:
// - A wireframe file (the `wireframes` option: a layout page's drawing, such as App Shell's zones) that imports a real
//   component, from `aperia-ds5`, `components/ui` or the recipes. The layout is the subject, so a real part in it reads
//   as content the page decides. An entry of the option may `allow` names that are not part of the picture, each with
//   its reason beside it.
// - Any other file that draws an anatomy (it renders `<Anatomy>`, or its name ends in `-anatomy.tsx` or
//   `-anatomy.stories.tsx`) with no real component: it imports none and gives `<Anatomy>` no `story` to frame. Teammates
//   redrew component anatomies as wireframes on 2026-11-29; each was restored.
// - The wireframe's placeholder text, "Label", anywhere outside a wireframe file.
//
// Not covered: a real component reached through a local helper (`./shared`, `./before-after`), and whether a framed
// `story` renders the component (its own file, `*-anatomy.stories.tsx`, is checked by the second case).

const REAL = /^(?:aperia-ds5(?:\/.*)?|@\/components\/ui(?:\/.*)?|(?:\.\.?\/)+(?:.*\/)?components\/ui(?:\/.*)?|(?:\.\.?\/)+(?:.*\/)?recipes(?:\/.*)?)$/
const ANATOMY_FILE = /-anatomy(?:\.stories)?\.tsx$/

const base = (filename) => filename.split(/[\\/]/).pop()

export default {
  meta: {
    type: "problem",
    docs: { description: "A docs picture draws the real component; a wireframe only for a page with no component." },
    schema: [
      {
        type: "object",
        properties: {
          wireframes: {
            type: "object",
            additionalProperties: {
              type: "object",
              properties: {
                reason: { type: "string" },
                allow: { type: "array", items: { type: "string" } },
              },
              required: ["reason"],
              additionalProperties: false,
            },
          },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      realInWireframe:
        "`{{name}}` is a real component, and {{file}} draws a page with no component ({{reason}}). Draw the part as a wireframe instead: an outlined box where content goes, a small icon with \"Label\" where an entry or a button goes.",
      noReal:
        "This anatomy draws no real component: it imports none and frames no `story`. Draw the component it documents, imported from \"aperia-ds5\" or a recipe, or set `story` on `<Anatomy>` to a story that renders it. A wireframe is only for a page with no component (the `wireframes` list in eslint.config.mjs).",
      placeholder:
        "\"Label\" is a wireframe's placeholder, and this file draws a component. Write the words the real component holds, such as a button's own label.",
    },
  },
  create(context) {
    const { wireframes = {} } = context.options[0] ?? {}
    const file = base(context.filename)
    const wireframe = wireframes[file]
    let real = false
    let framed = false
    let drawsAnatomy = ANATOMY_FILE.test(file)
    return {
      ImportDeclaration(node) {
        if (!REAL.test(node.source.value) || node.importKind === "type") return
        const names = node.specifiers
          .filter((s) => s.importKind !== "type")
          .map((s) => s.local.name)
        if (!names.length) return
        if (!wireframe) {
          real = true
          return
        }
        for (const s of node.specifiers) {
          if (s.importKind === "type") continue
          const name = s.type === "ImportSpecifier" ? s.imported.name ?? s.imported.value : s.local.name
          if (wireframe.allow?.includes(name)) continue
          context.report({ node: s, messageId: "realInWireframe", data: { name, file, reason: wireframe.reason } })
        }
      },
      JSXOpeningElement(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "Anatomy") return
        drawsAnatomy = true
        if (node.attributes.some((a) => a.type === "JSXAttribute" && a.name.name === "story")) framed = true
      },
      JSXText(node) {
        if (!wireframe && node.value.trim() === "Label") context.report({ node, messageId: "placeholder" })
      },
      "JSXExpressionContainer > Literal"(node) {
        if (!wireframe && node.parent.parent.type === "JSXElement" && node.value === "Label")
          context.report({ node, messageId: "placeholder" })
      },
      "Program:exit"(node) {
        if (!wireframe && drawsAnatomy && !real && !framed)
          context.report({ node, loc: { line: 1, column: 0 }, messageId: "noReal" })
      },
    }
  },
}
