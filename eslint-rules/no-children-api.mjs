// A component that reads or rewrites the app's children.
//
// Catches: `SheetContent` found a form only as a direct `<form>` holding a `SheetFooter`, so a SheetForm one component
// deeper (Sales Portal's own form components) was padded twice and its footer scrolled away. `Children.*`,
// `cloneElement`, and `child.type === SomeComponent` all see only the elements written directly inside, never what a
// component renders, so they break as soon as an app moves a part into its own component. React calls them fragile
// (react.dev/reference/react/Children). docs/guidelines/components.md#principles, principle 2.
//
// Instead: share behavior from the root through context, and find a part for layout with CSS (`has-[[data-slot=…]]`).
// The library's own element swap (`asChild`, a `render` prop) clones on purpose; it disables this rule on that line and
// says why.

const CHILDREN = new Set(["toArray", "map", "forEach", "count", "only"])

export default {
  meta: {
    type: "problem",
    docs: { description: "Library components never read or rewrite the app's children." },
    schema: [],
    messages: {
      children:
        "`Children.{{name}}` reads the app's children, which breaks when a part sits inside the app's own component. Share behavior through context from the root, and find a part for layout with CSS (`has-[[data-slot=…]]`). See docs/guidelines/components.md#principles, principle 2.",
      clone:
        "`cloneElement` rewrites an element the app wrote. Pass what the part needs through context, or swap the element with `asChild`. See docs/guidelines/components.md#principles, principle 2.",
      type:
        "Comparing an element's `type` finds a part only when it is written directly inside, never inside the app's own component. Use context or a `data-slot` with CSS. See docs/guidelines/components.md#principles, principle 2.",
    },
  },
  create(context) {
    const isChildren = (node) =>
      (node.type === "Identifier" && node.name === "Children") ||
      (node.type === "MemberExpression" && !node.computed && node.property.name === "Children")
    return {
      MemberExpression(node) {
        if (!node.computed && isChildren(node.object) && CHILDREN.has(node.property.name))
          context.report({ node, messageId: "children", data: { name: node.property.name } })
      },
      CallExpression(node) {
        const callee = node.callee
        const name =
          callee.type === "Identifier" ? callee.name : callee.type === "MemberExpression" && !callee.computed ? callee.property.name : null
        if (name === "cloneElement") context.report({ node, messageId: "clone" })
      },
      BinaryExpression(node) {
        if (node.operator !== "===" && node.operator !== "!==") return
        for (const [side, other] of [[node.left, node.right], [node.right, node.left]]) {
          if (side.type !== "MemberExpression" || side.computed || side.property.name !== "type") continue
          // A component (Capitalized), React.Fragment, or SomePart compared with an element's type.
          const component =
            (other.type === "Identifier" && /^[A-Z]/.test(other.name)) ||
            (other.type === "MemberExpression" && !other.computed && /^[A-Z]/.test(other.property.name))
          if (component) context.report({ node, messageId: "type" })
        }
      },
    }
  },
}
