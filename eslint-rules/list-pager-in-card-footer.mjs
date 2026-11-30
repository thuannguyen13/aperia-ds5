// A list's pager is the footer of the card that holds the list (owner, 2026-11-30): count left, pages centered, Rows per
// Page right, under the card's divider. Examples and stories kept putting `<ListPager>` after `</Card>`, on the gray
// page, which the owner caught on the Data Table selection example.
//
// Catches: a `<ListPager>` with no `<CardFooter>` around it in the same JSX. Pass the footer whole, such as
// `footer={<CardFooter className="bg-card py-2"><ListPager … /></CardFooter>}`, rather than the bare pager.
//
// Not covered: a `<ListPager>` passed bare to a component that wraps it in a CardFooter itself; write the CardFooter
// where the pager is written. ListPager's own stories and test stories show it alone and are left out in
// eslint.config.mjs.

const nameOf = (node) =>
  node.name.type === "JSXIdentifier"
    ? node.name.name
    : node.name.type === "JSXMemberExpression"
      ? node.name.property.name
      : undefined

export default {
  meta: {
    type: "problem",
    docs: { description: "Put a list's ListPager in the list card's CardFooter." },
    schema: [],
    messages: {
      outside:
        'Put ListPager in the list card\'s CardFooter (className="bg-card py-2"), under the rows, with the card set to `gap-0 py-0`. A pager after the card sits on the page, away from its list.',
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        if (nameOf(node.openingElement) !== "ListPager") return
        for (let parent = node.parent; parent; parent = parent.parent) {
          if (parent.type === "JSXElement" && nameOf(parent.openingElement) === "CardFooter") return
        }
        context.report({ node: node.openingElement, messageId: "outside" })
      },
    }
  },
}
