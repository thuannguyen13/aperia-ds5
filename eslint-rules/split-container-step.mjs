// A page's split, or a row of tiles, laid out at a window breakpoint instead of the page column's container step.
//
// Decided on Page Layout (Composition): a split puts its parts side by side from `@min-page-lg:`, and a row of tiles
// changes at `@min-page-md:`, both measured on the page column (`AppPaneContent`). The page column narrows when the sidebar
// is open or a pane sits beside it, so a split at the window's `lg:` stays side by side in a column too narrow for it.
//
// Catches a window-prefixed grid class (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`, `max-*:`, `min-[…]:`, with
// `grid-cols-*`, `col-span-*`, `col-start-*` or `col-end-*`) on:
// - a section of a page: an element placed straight in `AppPaneContent` or `FullWidth`, and a column of such a grid;
// - a split on the 12-column grid anywhere (`grid-cols-12`, which is how every split is built), and its columns.
//
// Not covered: a split written with arbitrary columns (`lg:grid-cols-[minmax(0,1fr)_320px]`) in a file that does not
// hold `AppPaneContent` (a Next.js page, whose `AppPaneContent` is in the layout). It cannot be told from a form's grid in a
// sheet or a dialog, which rightly follows the window, because those panels take the window's width.

// `AppContent` is the deprecated name of `AppPaneContent`.
const PAGE = new Set(["AppPaneContent", "AppContent", "FullWidth"])
const WINDOW = /^(?:sm|md|lg|xl|2xl|max-(?:sm|md|lg|xl|2xl)|min-\[[^\]]+\]|max-\[[^\]]+\])$/
const GRID = /^(?:grid-cols|col-span|col-start|col-end)-/

/** Every string a className attribute builds, through literals, templates and calls such as cn(). */
function classStrings(node, out = []) {
  if (!node || typeof node !== "object") return out
  if (node.type === "Literal" && typeof node.value === "string") out.push(node.value)
  else if (node.type === "TemplateElement") out.push(node.value.cooked ?? node.value.raw)
  for (const key of Object.keys(node)) {
    if (key === "parent" || key === "loc" || key === "range") continue
    const child = node[key]
    if (Array.isArray(child)) child.forEach((c) => classStrings(c, out))
    else if (child && typeof child.type === "string") classStrings(child, out)
  }
  return out
}

const tokensOf = (element) => {
  const attr = element.openingElement.attributes.find(
    (a) => a.type === "JSXAttribute" && (a.name.name === "className" || a.name.name === "class")
  )
  return attr?.value ? classStrings(attr.value).flatMap((s) => s.split(/\s+/).filter(Boolean)) : []
}

/** A class token's variants and its utility: `md:hover:col-span-2` → [["md", "hover"], "col-span-2"]. */
function partsOf(token) {
  const parts = token.split(/:(?![^[]*\])/)
  return [parts.slice(0, -1), parts.at(-1)]
}

const windowGrid = (tokens) =>
  tokens.find((t) => {
    const [variants, utility] = partsOf(t)
    return GRID.test(utility) && variants.some((v) => WINDOW.test(v))
  })
const twelve = (tokens) => tokens.some((t) => partsOf(t)[1] === "grid-cols-12")
const anyGrid = (tokens) => tokens.some((t) => /^grid-cols-/.test(partsOf(t)[1]))

/** The JSX element that holds this one, through fragments, `{…}`, `&&`, `? :` and a `.map()` callback. */
function holder(element) {
  let node = element.parent
  while (node) {
    if (node.type === "JSXElement") return node
    if (
      ![
        "JSXFragment",
        "JSXExpressionContainer",
        "LogicalExpression",
        "ConditionalExpression",
        "ArrowFunctionExpression",
        "CallExpression",
        "ReturnStatement",
        "BlockStatement",
        "ParenthesizedExpression",
      ].includes(node.type)
    )
      return undefined
    node = node.parent
  }
  return undefined
}

const nameOf = (element) => {
  const name = element?.openingElement.name
  return name?.type === "JSXIdentifier" ? name.name : name?.type === "JSXMemberExpression" ? name.property.name : undefined
}

export default {
  meta: {
    type: "problem",
    docs: { description: "A page's split and row of tiles switch at the page column's container step, not the window's." },
    schema: [],
    messages: {
      window:
        "`{{token}}` lays out {{what}} by the window's width. Use the page column's step instead: `@min-page-lg:` for a split, `@min-page-md:` for a row of tiles. The page column narrows when the sidebar is open or a pane sits beside it (Page Layout, Composition).",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        const tokens = tokensOf(node)
        const token = windowGrid(tokens)
        if (!token) return
        const parent = holder(node)
        const grand = parent && holder(parent)
        const parentTokens = parent ? tokensOf(parent) : []
        let what
        if (PAGE.has(nameOf(parent))) what = "a section of the page"
        else if (PAGE.has(nameOf(grand)) && anyGrid(parentTokens)) what = "a column of the page's split"
        else if (twelve(tokens)) what = "a split on the 12-column grid"
        else if (twelve(parentTokens)) what = "a column of a split on the 12-column grid"
        if (what) context.report({ node: node.openingElement, messageId: "window", data: { token, what } })
      },
    }
  },
}
