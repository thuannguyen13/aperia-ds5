// A prop taken out of `props` and never passed on.
//
// Catches: Progress destructured `value`, used it only in a style, and never gave it to the Radix root, so no amount
// was announced; Tabs destructured `orientation`, wrote it to `data-orientation` only, and never passed it to
// `TabsPrimitive.Root`, so a vertical list moved with the wrong arrow keys.
//
// What it checks: a function whose first parameter destructures named props and a rest (`{ a, ...props }`), where the
// rest is spread onto a JSX element (`{...props}`). Each destructured prop must be used somewhere other than
// "appearance only". Appearance only means every reference sits in a `className`, `class`, `style` or `data-*`
// attribute, also through `cn()` / `clsx()` / `twMerge()`. Any other use counts as passed on: a JSX attribute
// (`orientation={orientation}`, `aria-*`), a call to a `cva` result (`buttonVariants({ variant })`, an own variant
// prop), a hook argument, a variable it feeds, a JSX child.
//
// With type information (`parserOptions.projectService`), a candidate is reported only when the element that gets
// `{...props}` takes a prop of that name: `size` on a `div` is the component's own variant prop and is styled through
// a data attribute on purpose, `orientation` on a Radix root is a prop the root needs. Without type information, as in
// the rule's own tests, every candidate is reported.
//
// Not checked (kept simple on purpose): a prop that feeds a variable which is then only used for appearance; a prop
// with no reference at all (`@typescript-eslint/no-unused-vars` reports it).

// `style` and `*ClassName` props are merged into the element's own style and classes by design.
const DEFAULT_ALLOW = ["className", "style", "children", "asChild", "ref"]
const CLASS_FNS = new Set(["cn", "clsx", "cx", "twMerge"])
const isClassAttribute = (name) =>
  name === "class" || name === "style" || name.startsWith("data-") || /className$/i.test(name)
// Expression nodes a value passes through on its way to an attribute or a call.
const PASS_THROUGH = new Set([
  "TemplateLiteral",
  "ConditionalExpression",
  "LogicalExpression",
  "BinaryExpression",
  "UnaryExpression",
  "ObjectExpression",
  "Property",
  "ArrayExpression",
  "MemberExpression",
  "TSAsExpression",
  "TSNonNullExpression",
  "SpreadElement",
  "ChainExpression",
])

function attributeName(attr) {
  const n = attr.name
  return n.type === "JSXNamespacedName" ? `${n.namespace.name}:${n.name.name}` : n.name
}

function calleeName(call) {
  const c = call.callee
  if (c.type === "Identifier") return c.name
  if (c.type === "MemberExpression" && c.property.type === "Identifier") return c.property.name
  return null
}

/** true when this reference is only read for appearance */
function isAppearanceOnly(ref) {
  let node = ref.identifier
  let parent = node.parent
  while (parent) {
    if (parent.type === "JSXExpressionContainer") {
      const attr = parent.parent
      if (attr?.type !== "JSXAttribute") return false // a JSX child
      return isClassAttribute(attributeName(attr))
    }
    if (parent.type === "CallExpression") {
      // `cn(...)` only joins class names: the attribute it ends up in decides. Any other call (a variants function,
      // a hook, a helper) uses the prop for something else.
      const name = parent.callee === node ? null : calleeName(parent)
      if (!name || !CLASS_FNS.has(name)) return false
    } else if (!PASS_THROUGH.has(parent.type)) {
      return false
    }
    node = parent
    parent = node.parent
  }
  return false
}

/** the JSX opening element that gets `{...rest}`, or null */
function restSpreadTarget(fn, restName, sourceCode) {
  let found = null
  const visit = (n) => {
    if (found || !n || typeof n.type !== "string") return
    if (n.type === "JSXSpreadAttribute" && n.argument.type === "Identifier" && n.argument.name === restName) {
      found = n.parent
      return
    }
    for (const key of sourceCode.visitorKeys[n.type] ?? []) {
      const child = n[key]
      if (Array.isArray(child)) child.forEach(visit)
      else visit(child)
    }
  }
  visit(fn.body)
  return found
}

export default {
  meta: {
    type: "problem",
    docs: { description: "A destructured prop must reach an element, not only a class, a style or a data attribute." },
    schema: [
      {
        type: "object",
        properties: { allow: { type: "array", items: { type: "string" } } },
        additionalProperties: false,
      },
    ],
    messages: {
      notForwarded:
        "`{{name}}` is taken out of props but only read for appearance (class, style or data-*). Pass it on (`{{name}}={{{name}}}`) or stop destructuring it, so the element behind `{...{{rest}}}` receives it.",
    },
  },
  create(context) {
    const allow = new Set([...DEFAULT_ALLOW, ...(context.options[0]?.allow ?? [])])
    const sourceCode = context.sourceCode

    const services = sourceCode.parserServices
    const checker = services?.program?.getTypeChecker()

    // With type information: does the element behind the spread take a prop of this name? A prop it does not take is
    // the component's own (`size`, `variant`, `inset`...), styled through a class or a data attribute on purpose. Without
    // type information every candidate is reported.
    function targetAccepts(target, name) {
      if (!checker || !services.esTreeNodeToTSNodeMap) return true
      const tsNode = services.esTreeNodeToTSNodeMap.get(target)
      const signature = checker.getResolvedSignature(tsNode)
      const param = signature?.parameters[0]
      if (!param) return true
      const propsType = checker.getTypeOfSymbolAtLocation(param, tsNode)
      if (propsType.flags & 1 /* any */) return true
      return !!propsType.getProperty(name)
    }

    function check(fn) {
      const param = fn.params[0]
      if (param?.type !== "ObjectPattern") return
      const rest = param.properties.find((p) => p.type === "RestElement")
      if (!rest || rest.argument.type !== "Identifier") return
      const restName = rest.argument.name
      const target = restSpreadTarget(fn, restName, sourceCode)
      if (!target) return

      const variables = sourceCode.getDeclaredVariables(fn)
      for (const prop of param.properties) {
        if (prop.type !== "Property" || prop.key.type !== "Identifier") continue
        const keyName = prop.key.name
        if (allow.has(keyName) || /ClassName$/.test(keyName)) continue
        let valueNode = prop.value
        if (valueNode.type === "AssignmentPattern") valueNode = valueNode.left
        if (valueNode.type !== "Identifier") continue
        const variable = variables.find((v) => v.name === valueNode.name)
        if (!variable) continue
        const reads = variable.references.filter((r) => r.isRead())
        if (reads.length === 0) continue // unused: no-unused-vars reports it
        if (reads.every(isAppearanceOnly) && targetAccepts(target, keyName)) {
          context.report({ node: prop, messageId: "notForwarded", data: { name: keyName, rest: restName } })
        }
      }
    }

    return {
      FunctionDeclaration: check,
      FunctionExpression: check,
      ArrowFunctionExpression: check,
    }
  },
}
