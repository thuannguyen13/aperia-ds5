// A control's name in Title Case, as the Copy page sets it (docs/design-language/pages/foundations/copy.md: "Use Title
// Case for … labels, buttons, and a tooltip that names an action, such as 'More Actions'").
//
// Catches: a written-out name in sentence case, such as `aria-label="More actions"`, `tooltip="Open sidebar"`,
// `<TooltipContent>More actions</TooltipContent>`, or a menu choice `{ label: "Default order" }`. Each word is
// capitalized except articles, conjunctions and prepositions after the first word.
//
// Not covered: a sentence, which ends in ".", "?" or "!" or holds one (a reason in a tooltip is a sentence, as Copy
// says); a phrase that opens in lower case on purpose, such as a filter's "is not", read inside "Status is not Open"; a
// description with a comma, such as "Checked, disabled"; a name built at run time (a template literal or a variable);
// and a word Copy cannot decide, such as one with a digit or a capital inside it ("iPad", "3x").

const MINOR = new Set(
  `a an the and but or nor for so yet as at by from in into of off on onto out over per to up via with vs`.split(" ")
)

/** The first word of `text` that breaks Title Case, or undefined when it is Title Case or a sentence. */
export function sentenceCaseWord(text) {
  const trimmed = text.trim()
  if (!trimmed || /[.?!]$|[.?!]\s|,/.test(trimmed) || !/^[A-Z]/.test(trimmed)) return undefined
  const words = trimmed.split(/\s+/)
  if (words.length < 2) return undefined
  return words.find((word, index) => {
    const letters = word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "")
    if (!letters || /\d/.test(letters) || /^[a-z]+[A-Z]/.test(letters)) return false
    if (!/^[a-z]/.test(letters)) return false
    return index === 0 || !MINOR.has(letters)
  })
}

const NAMED_BY = new Set(["aria-label", "tooltip"])
const NAME_HOLDERS = new Set(["TooltipContent"])

/** Every string literal an expression can give: a literal, either side of `a ? b : c`, or `a || b` and `a ?? b`. */
function literals(node) {
  if (!node) return []
  if (node.type === "Literal" && typeof node.value === "string") return [node]
  if (node.type === "ConditionalExpression") return [...literals(node.consequent), ...literals(node.alternate)]
  if (node.type === "LogicalExpression") return [...literals(node.left), ...literals(node.right)]
  return []
}

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Write a control's name (aria-label, tooltip, a menu choice's label) in Title Case." },
    schema: [],
    messages: {
      sentenceCase:
        '"{{text}}" is a name in sentence case ("{{word}}"). Write it in Title Case, such as "More Actions", as the Copy page sets for labels, buttons and a tooltip that names an action. A reason is a sentence: end it with a period.',
    },
  },
  create(context) {
    const check = (node, text) => {
      const word = sentenceCaseWord(text)
      if (word) context.report({ node, messageId: "sentenceCase", data: { text: text.trim(), word } })
    }
    return {
      JSXAttribute(node) {
        if (!NAMED_BY.has(node.name.name)) return
        const value = node.value?.type === "JSXExpressionContainer" ? node.value.expression : node.value
        for (const literal of literals(value)) check(literal, literal.value)
      },
      JSXElement(node) {
        const name = node.openingElement.name
        if (name.type !== "JSXIdentifier" || !NAME_HOLDERS.has(name.name)) return
        for (const child of node.children) if (child.type === "JSXText") check(child, child.value)
      },
      // A variable that holds a name, such as `const label = open ? "Close Sidebar" : "Open Sidebar"`, and a menu
      // choice written as `{ value, label: "Default Order" }`.
      VariableDeclarator(node) {
        if (node.id.type !== "Identifier" || !/^(label|name|tooltip)$/i.test(node.id.name)) return
        for (const literal of literals(node.init)) check(literal, literal.value)
      },
      Property(node) {
        const key = node.key.type === "Identifier" ? node.key.name : node.key.value
        if (key !== "label" || node.parent.type !== "ObjectExpression") return
        if (!node.parent.properties.some((p) => p.type === "Property" && (p.key.name ?? p.key.value) === "value")) return
        for (const literal of literals(node.value)) check(literal, literal.value)
      },
    }
  },
}
