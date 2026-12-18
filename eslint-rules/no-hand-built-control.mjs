// A control drawn by hand where the library ships one (owner, 2026-11-30): the ListToolbar filter editor drew its
// "is / is not" buttons as raw `<button>`s, so their label size was wrong.
//
// Catches:
// - a raw `<button>`: use `Button` with its `variant` and `size` (or `Toggle`, `ToggleGroupItem`, `RecordLink`, `Item`
//   with `asChild` for a whole row);
// - a raw `<input>` (other than `type="hidden"`), `<textarea>` or `<select>`: use `Input`, `Textarea` or `Select`;
// - an `<a>` whose classes draw a button (a fill, corners, a ring or border, padding or a fixed height): use
//   `<Button asChild>` around it;
// - a `<span>` or `<div>` drawn as a badge (a pill: full corners, a fill, and small type or side padding): use `Badge`;
// - an element with a control's `role` (`button`, `checkbox`, `radio`, `switch`, `tab`, `option`, `menuitem`).
//
// Allowed: a raw `<button>` with no `className` that is the direct child of an element with `asChild`, since the
// parent gives it its look (`<BubbleContent asChild><button>`), and a raw `<button>` in `CardTitle`: the title that
// opens and closes its card keeps the title's type, as Card's Composition says. A component's own source that renders the element
// itself (`Input`, `SelectTrigger`) is allowed by path in eslint.config.mjs, each with its reason.
//
// Not covered: a control built from a plain `div` with only `onClick` and no `role` (jsx-a11y flags that already), and
// classes computed at run time (only the string literals in `className` are read). A raw element with a real reason
// (a heading that opens and closes its card, keeping the heading's type) disables the rule on its line and says why.

const BUTTONISH = /^(bg-|rounded|ring-|border|px-|py-|p-|h-\d|h-\[|size-\d|inline-flex$|shadow)/
const CONTROL_ROLES = new Set(["button", "checkbox", "radio", "switch", "tab", "option", "menuitem"])

/** Every string literal inside `className`: a plain string, a template's fixed parts, `cn(...)`'s strings, both
 * branches of a conditional. */
export function classTokens(attr) {
  const out = []
  const visit = (node) => {
    if (!node) return
    switch (node.type) {
      case "Literal":
        if (typeof node.value === "string") out.push(...node.value.split(/\s+/))
        break
      case "TemplateLiteral":
        for (const q of node.quasis) out.push(...q.value.cooked.split(/\s+/))
        node.expressions.forEach(visit)
        break
      case "JSXExpressionContainer":
        visit(node.expression)
        break
      case "CallExpression":
        node.arguments.forEach(visit)
        break
      case "ConditionalExpression":
        visit(node.consequent)
        visit(node.alternate)
        break
      case "LogicalExpression":
        visit(node.right)
        break
      case "ArrayExpression":
        node.elements.forEach(visit)
        break
    }
  }
  visit(attr?.value)
  return out.filter(Boolean)
}

/** A class split into its variant prefixes (`hover`, `sm`, `[&_svg]`) and the utility after them. */
export function variantsOf(token) {
  const variants = []
  let depth = 0
  let start = 0
  for (let i = 0; i < token.length; i++) {
    if (token[i] === "[" || token[i] === "(") depth++
    else if (token[i] === "]" || token[i] === ")") depth--
    else if (token[i] === ":" && depth === 0) {
      variants.push(token.slice(start, i))
      start = i + 1
    }
  }
  return { variants, utility: token.slice(start) }
}

/** A class without its variant prefixes (`hover:`, `sm:`, `[&_svg]:`) or `!`. */
export function utility(token) {
  return variantsOf(token).utility.replace(/^!|!$/g, "")
}

const attrOf = (opening, name) =>
  opening.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === name)

export default {
  meta: {
    type: "problem",
    docs: { description: "Use the library's control, not a raw element drawn as one." },
    schema: [],
    messages: {
      button:
        "Use `Button` (pick its `variant` and `size`), not a raw `<button>`: a hand-built one misses the library's type size, focus ring and touch area. For a pressed state use `Toggle` or `ToggleGroupItem`, for a record's name `RecordLink`, for a whole row `Item` with `asChild`. If nothing fits, disable this rule on the line and say why.",
      field:
        "Use the library's `{{instead}}`, not a raw `<{{tag}}>`: a hand-built field misses the control fill, edge, focus ring and touch height.",
      anchor:
        "This `<a>` is drawn as a button by hand. Wrap it in `<Button asChild>` with the right `variant` and `size`, so it gets the library's look.",
      badge:
        "This `<{{tag}}>` is drawn as a badge by hand. Use `Badge` with its `variant` (color it with className if the app needs its own color): a hand-drawn pill misses the badge's height, type and \"…\".",
      role:
        "This element plays a `{{role}}` by hand. Use the library's control (`Button`, `Checkbox`, `RadioGroupItem`, `Switch`, `Tabs`, `Select`, `DropdownMenuItem`).",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        const opening = node.openingElement
        if (opening.name.type !== "JSXIdentifier") return
        const tag = opening.name.name
        const className = attrOf(opening, "className")

        const role = attrOf(opening, "role")?.value?.value
        if (/^[a-z]/.test(tag) && CONTROL_ROLES.has(role) && tag !== "button") {
          context.report({ node: opening, messageId: "role", data: { role } })
          return
        }

        if (tag === "button") {
          let parent = node.parent
          while (parent && parent.type !== "JSXElement") parent = parent.parent
          const asChildParent = parent && attrOf(parent.openingElement, "asChild")
          if (asChildParent && !className) return
          if (parent?.openingElement.name.name === "CardTitle") return
          context.report({ node: opening, messageId: "button" })
          return
        }

        if (tag === "input") {
          const type = attrOf(opening, "type")?.value?.value
          if (type === "hidden") return
          context.report({ node: opening, messageId: "field", data: { tag, instead: "Input" } })
          return
        }
        if (tag === "textarea" || tag === "select") {
          context.report({
            node: opening,
            messageId: "field",
            data: { tag, instead: tag === "textarea" ? "Textarea" : "Select" },
          })
          return
        }

        if ((tag === "span" || tag === "div") && className) {
          // The pill's own classes, not ones it takes at a size or state (`group-has-…:text-[8px]`).
          const u = classTokens(className).filter((t) => utility(t) === t.replace(/^!|!$/g, ""))
          const pill = u.some((c) => /^rounded-(full|4xl)$/.test(c))
          const fill = u.some((c) => /^bg-(?!transparent$|clip|cover|center|no-repeat)/.test(c))
          const small = u.some((c) => /^(text-(xs|\[\d[^\]]*\])|px-)/.test(c))
          if (pill && fill && small) context.report({ node: opening, messageId: "badge", data: { tag } })
          return
        }

        if (tag === "a" && className) {
          // A focus ring, and the small corners it draws on, are a link's own focus, not a button's look.
          const look = classTokens(className)
            .filter((t) => !t.includes("focus"))
            .map(utility)
            .filter((u) => BUTTONISH.test(u) && !/^rounded-(xs|sm)$/.test(u))
          if (look.length >= 2) context.report({ node: opening, messageId: "anchor" })
        }
      },
    }
  },
}
