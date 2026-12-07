// A raw color in a Tailwind class in the library's own code (2026-12-06): a hex, `rgb(`, `rgba(`, `hsl(`, `hsla(`,
// `oklch(`, `oklab(`, `lab(`, `lch(` or `hwb(` inside an arbitrary value, such as `bg-[#002f67]` or
// `text-[rgb(0,0,0)]`. A raw color skips the tokens in `styles/base.css`, so it does not follow the theme or dark mode,
// and an app sees a color no token names.
//
// Reads the string literals of `className` (the class reader of no-hand-built-control.mjs) and of a `cva(...)`,
// `cn(...)`, `clsx(...)` or `twMerge(...)` call, its variants included.
//
// Allowed: a color derived from a token with the relative color syntax, such as
// `bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)]`: it follows the token, and so the theme.
//
// Not covered: a color in `style={{ ... }}`, in an SVG attribute such as `fill="#fff"`, or in a class computed at run
// time.

import { classTokens, utility } from "./no-hand-built-control.mjs"

/** An arbitrary value (`[...]`) that holds a hex color or a color function. */
const RAW_COLOR = /\[[^\]]*?(?:#[0-9a-f]{3,8}(?![0-9a-z])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\((?!from_var\())/i
const CLASS_CALLS = new Set(["cva", "cn", "clsx", "twMerge"])
const isClassCall = (node) =>
  node?.type === "CallExpression" && node.callee.type === "Identifier" && CLASS_CALLS.has(node.callee.name)

/** Every string literal inside a node, read as classes: the arguments of a call, its objects' values included. */
function literalTokens(node) {
  const out = []
  const visit = (n) => {
    if (!n || typeof n !== "object") return
    if (n.type === "Literal" || n.type === "TemplateLiteral") {
      out.push(...classTokens({ value: n }))
      return
    }
    for (const [key, value] of Object.entries(n)) {
      if (key === "parent" || key === "loc" || key === "range") continue
      if (Array.isArray(value)) value.forEach(visit)
      else if (value && typeof value.type === "string") visit(value)
    }
  }
  node.arguments.forEach(visit)
  return out
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Use a color token from styles/base.css, not a raw color in a Tailwind class." },
    schema: [],
    messages: {
      raw: '"{{cls}}" sets a raw color. Use a token from styles/base.css, such as `bg-primary` or `bg-[var(--token)]`, or add a token there.',
    },
  },
  create(context) {
    const check = (node, tokens) => {
      for (const cls of tokens) if (RAW_COLOR.test(utility(cls))) context.report({ node, messageId: "raw", data: { cls } })
    }
    return {
      JSXAttribute(node) {
        if (node.name.name !== "className") return
        // A class call as the whole className is read by CallExpression below.
        if (node.value?.type === "JSXExpressionContainer" && isClassCall(node.value.expression)) return
        check(node, classTokens(node))
      },
      CallExpression(node) {
        if (isClassCall(node)) check(node, literalTokens(node))
      },
    }
  },
}
