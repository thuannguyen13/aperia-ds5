// A list toolbar that holds only actions.
//
// Catches: a `ListToolbar` with `actions` and no search, filters, Sort or control of the app's own, written with its
// props or its parts. A toolbar of actions alone is a row for buttons: they go at the end of the nearest head above the
// list, such as the card's title row, as App Shell's rule "Give no action a row alone" says.
//
// Not covered: a toolbar whose props are spread (`{...props}`) or whose parts come from the app's own component; the
// rule cannot see what they hold. A warning, not an error: an app may have a reason, and the result still works.

const CONTROLS = ["search", "filters", "sort"]
const nameOf = (el) => (el.openingElement.name.type === "JSXIdentifier" ? el.openingElement.name.name : undefined)
const elements = (el) => el.children.filter((c) => c.type === "JSXElement" || c.type === "JSXExpressionContainer" && c.expression.type !== "JSXEmptyExpression" || c.type === "JSXText" && c.value.trim())

function lone(el) {
  const attrs = el.openingElement.attributes
  if (attrs.some((a) => a.type === "JSXSpreadAttribute")) return false
  const names = attrs.map((a) => a.name.name)
  const children = elements(el)
  if (names.includes("actions")) return !names.some((n) => CONTROLS.includes(n)) && children.length === 0
  if (children.length === 0 || children.some((c) => c.type !== "JSXElement" || nameOf(c) !== "ListToolbarEnd")) return false
  const inEnd = children.flatMap(elements)
  return inEnd.length > 0 && inEnd.every((c) => c.type === "JSXElement" && nameOf(c) === "ListToolbarActions")
}

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Give a list toolbar a search, filters, or Sort, not actions alone." },
    schema: [],
    messages: {
      lone: "This `ListToolbar` holds only actions, a row for buttons. Put them at the end of the nearest head above the list, such as the card's title row (`CardAction`) or the tabs row, and use a list toolbar once the list has a search, filters, or Sort.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        if (nameOf(node) === "ListToolbar" && lone(node)) context.report({ node: node.openingElement, messageId: "lone" })
      },
    }
  },
}
