// A pattern's parts written out of their order.
//
// Catches: a part written straight inside its root before a part that comes ahead of it, such as `PageHeaderActions`
// before `PageHeaderTitle`, or `ListToolbarActions` before `ListToolbarSort`. A root may lay each part out in its place
// on screen whatever the order, but screen readers and Tab follow the written order.
//
// Not covered: parts inside a component of the app's own, or in a fragment, a condition or a `.map()` that is not
// written straight inside the root; the parts there keep their own order.

/** Each root's parts, in the order the root shows them. */
export const ORDER = {
  PageHeader: [
    "PageHeaderMedia",
    "PageHeaderTitle",
    "PageHeaderSubtitle",
    "PageHeaderActions",
    "PageHeaderMenu",
    "PageHeaderProperties",
  ],
  ListToolbar: ["ListToolbarSearch", "ListToolbarFilters", "ListToolbarEnd"],
  ListToolbarEnd: ["ListToolbarSort", "ListToolbarActions"],
}

const nameOf = (element) => (element.openingElement.name.type === "JSXIdentifier" ? element.openingElement.name.name : undefined)

/** The part a child is, looking through `cond && <Part />` and `cond ? <Part /> : null`. */
function partOf(child, parts) {
  let node = child.type === "JSXExpressionContainer" ? child.expression : child
  if (node.type === "LogicalExpression" && node.operator === "&&") node = node.right
  if (node.type === "ConditionalExpression") node = [node.consequent, node.alternate].find((n) => n.type === "JSXElement") ?? node
  if (node.type !== "JSXElement") return undefined
  const name = nameOf(node)
  return parts.includes(name) ? name : undefined
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Write a pattern's parts in the order it shows them." },
    schema: [],
    messages: {
      order:
        "`{{part}}` comes before `{{previous}}` here, but `{{root}}` shows it after. Write the parts in the order `{{root}}` shows them ({{order}}): screen readers and Tab follow the written order, not the layout.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        const root = nameOf(node)
        const parts = ORDER[root]
        if (!parts) return
        let previous
        for (const child of node.children) {
          const part = partOf(child, parts)
          if (!part) continue
          if (previous && parts.indexOf(part) < parts.indexOf(previous))
            context.report({
              node: child,
              messageId: "order",
              data: { part, previous, root, order: parts.join(", ") },
            })
          else previous = part
        }
      },
    }
  },
}
