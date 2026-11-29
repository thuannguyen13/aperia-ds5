// A hand-written guard against a Toggle Group's empty value, where `required` keeps one option on.
//
// Catches: a `<ToggleGroup type="single">` with no `required` whose `onValueChange` drops the empty value itself, such
// as `(v) => v && setMode(v)`, `(next) => { if (!next) return; … }` or `(v) => v ? set(v) : null`. Radix sends an empty
// value when people press the option that is on; `required` (components/ui/toggle-group/toggle-group.tsx) keeps that
// option on and never sends it, and the guard only hides the empty value from the app's state.
//
// Not covered: a guard in a named handler (`onValueChange={pick}`), and a group of several choices
// (`type="multiple"`), whose value is a list that `required` does not apply to.

/** The `if` that opens a block and leaves on an empty value: `if (!v) return`, `if (v === "") return`. */
function leavesOnEmpty(statement, name) {
  if (statement?.type !== "IfStatement") return false
  const exit = statement.consequent.type === "BlockStatement" ? statement.consequent.body[0] : statement.consequent
  if (exit?.type !== "ReturnStatement") return false
  const test = statement.test
  if (test.type === "UnaryExpression" && test.operator === "!") return test.argument.type === "Identifier" && test.argument.name === name
  if (test.type === "BinaryExpression" && ["===", "=="].includes(test.operator))
    return [test.left, test.right].some((s) => s.type === "Identifier" && s.name === name) &&
      [test.left, test.right].some((s) => s.type === "Literal" && s.value === "")
  return false
}

/** The callback's body tests its own value first: `v && …`, `v ? … : …`, or a block that opens with `if (v) {…}`. */
function guards(fn) {
  const param = fn.params[0]
  if (param?.type !== "Identifier") return false
  const name = param.name
  const is = (node) => node?.type === "Identifier" && node.name === name
  const body = fn.body
  if (body.type === "LogicalExpression" && body.operator === "&&") return is(body.left)
  if (body.type === "ConditionalExpression") return is(body.test)
  if (body.type !== "BlockStatement") return false
  const [first] = body.body
  if (leavesOnEmpty(first, name)) return true
  return body.body.length === 1 && first?.type === "IfStatement" && is(first.test) && !first.alternate
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Keep a single Toggle Group's option on with `required`, not with a guard in onValueChange." },
    schema: [],
    messages: {
      guard:
        "This `onValueChange` drops the empty value by hand. Set `required` on the `ToggleGroup` instead and pass the value straight on: `required` keeps the option that is on when people press it, so the empty value never comes.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const name = node.name.type === "JSXIdentifier" ? node.name.name : undefined
        if (name !== "ToggleGroup") return
        const attr = (n) => node.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === n)
        if (attr("type")?.value?.value !== "single") return
        const required = attr("required")
        // `required={false}` is the same as leaving it out.
        if (required && !(required.value?.expression?.type === "Literal" && required.value.expression.value === false)) return
        const handler = attr("onValueChange")?.value?.expression
        if (!handler || !["ArrowFunctionExpression", "FunctionExpression"].includes(handler.type)) return
        if (guards(handler)) context.report({ node: handler, messageId: "guard" })
      },
    }
  },
}
