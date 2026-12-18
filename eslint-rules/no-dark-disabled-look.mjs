// A disabled look that only dark mode gets.
//
// Catches: Input, Textarea, Select, Date Picker, Combobox and Input Group, which drew a disabled field in dark mode as
// the enabled fill at 50% opacity (`dark:disabled:bg-control dark:disabled:opacity-50`). The fill is darker than a
// popover, so a disabled field in the Filters popover read as a hole. The disabled classes without `dark:` use tokens
// that hold in both themes, such as `--control-disabled`, so a theme's look is set in one place.
//
// A token is reported when its variants hold `dark:` and a disabled state (`disabled:`, `data-disabled:`,
// `aria-disabled:`, or a `has-[...]`/`group-has-[...]` test for `:disabled` or `aria-disabled`) and it sets a fill, a
// text color or opacity. Not covered: a hover, focus or active variant on top of the disabled one, which cancels a dark
// hover fill rather than drawing the disabled look (Icon Button's `dark:aria-disabled:hover:bg-transparent`), and an
// enabled state such as `not-disabled:`.

import { variantsOf } from "./no-hand-built-control.mjs"

const PROPERTY = /^(bg|text|opacity)-/
const DISABLED = /^(?!not-).*disabled/
const INTERACTION = /^(?:group-|peer-)?(hover|focus|focus-visible|focus-within|active)(?:\/|$)/

function check(context, node, text) {
  for (const token of text.split(/\s+/).filter(Boolean)) {
    const { variants, utility } = variantsOf(token)
    if (!variants.includes("dark")) continue
    if (!PROPERTY.test(utility.replace(/^!/, ""))) continue
    if (!variants.some((v) => v !== "dark" && DISABLED.test(v))) continue
    if (variants.some((v) => INTERACTION.test(v))) continue
    context.report({ node, messageId: "darkOnly", data: { cls: token } })
  }
}

export default {
  meta: {
    type: "problem",
    docs: { description: "A disabled control looks the same in both themes: no dark-only fill, text color or opacity." },
    schema: [],
    messages: {
      darkOnly:
        "`{{cls}}` gives the disabled state a look only dark mode gets. Drop it and keep the disabled classes without `dark:` (`disabled:bg-control-disabled disabled:text-muted-foreground/70`), whose tokens hold in both themes; if the look is wrong in one theme, change the token.",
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
