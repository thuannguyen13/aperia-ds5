// A looping animation without a reduced-motion companion.
//
// Catches: Skeleton `animate-pulse` and Spinner `animate-spin`, which kept moving for people who ask their system for
// less motion. A string that names a looping animation (`animate-spin`, `animate-pulse`, `animate-ping`,
// `animate-bounce`, `animate-caret-blink`, with any variant prefix) must also carry a `motion-reduce:` class, such as
// `motion-reduce:animate-none` (a skeleton) or `motion-reduce:animate-[spin_3s_linear_infinite]` (a spinner, which
// still has to show that work is going on).
//
// Not covered: the enter and exit animations (`animate-in`, `animate-out`) of panels. `styles/base.css` already
// zeroes their travel and scale under `prefers-reduced-motion`.

const LOOPING = /(^|:)animate-(spin|pulse|ping|bounce|caret-blink)$/

function check(context, node, text) {
  const tokens = text.split(/\s+/).filter(Boolean)
  const looping = tokens.find((t) => LOOPING.test(t))
  if (!looping) return
  if (tokens.some((t) => /(^|:)motion-reduce:/.test(t))) return
  context.report({ node, messageId: "missing", data: { cls: looping } })
}

export default {
  meta: {
    type: "problem",
    docs: { description: "A looping animation class needs a motion-reduce: class beside it." },
    schema: [],
    messages: {
      missing:
        "`{{cls}}` loops and ignores `prefers-reduced-motion`. Add a `motion-reduce:` class beside it (`motion-reduce:animate-none`, or a slower animation if it shows progress).",
    },
  },
  create(context) {
    return {
      Literal(node) {
        if (typeof node.value === "string") check(context, node, node.value)
      },
      TemplateElement(node) {
        check(context, node, node.value.cooked ?? node.value.raw)
      },
    }
  },
}
