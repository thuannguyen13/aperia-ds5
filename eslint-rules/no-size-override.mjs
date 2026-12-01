// A library control resized or retyped through `className` (owner, 2026-11-30). Apps use components as shipped and
// adjust them with `className` only for layout; a control's height, padding and type size come from its `size` prop.
//
// Catches, on `Button`, `Toggle`, `ToggleGroupItem`, `Badge`, `Input`, `SelectTrigger` and `TabsTrigger`: a type size
// (`text-xs`, `text-sm`, `text-base`, `text-lg` and up, `text-[13px]`) and a height, padding or box size (`h-*`,
// `min-h-*`, `px-*`, `py-*`, `p-*`, `size-*`), with any variant prefix (`sm:h-9`, `pointer-coarse:px-4`).
//
// Allowed: layout (margin, width, flex, grid, position, `self-*`), color and the `size-full`/`h-full`/`h-auto` that
// stretch a control to its box, which are layout, not a size. A class the component reaches only by a descendant
// selector (`[&_svg]:size-3`) is the icon's, not the control's, and is allowed too.
//
// Not covered: classes computed at run time (only the string literals in `className` are read), a size set through
// `style`, and the menus' items (`DropdownMenuItem`, `SelectItem`, `CommandItem`), whose rows the library is still
// settling. A real need for a size the component lacks is a change to the component, not an override.

import { classTokens, utility } from "./no-hand-built-control.mjs"

export const OWN_SIZE = new Set([
  "Button",
  "Toggle",
  "ToggleGroupItem",
  "Badge",
  "Input",
  "SelectTrigger",
  "TabsTrigger",
])

const TYPE = /^text-(xs|sm|base|lg|[2-9]?xl|\[\d[^\]]*\])$/
const BOX = /^(h|min-h|max-h|px|py|p|size)-(?!full$|auto$|fit$)/

/** The variant prefix aims at a descendant (`[&_svg]:`, `*:`), not the control itself. */
const atDescendant = (token) => /(^|:)(\[&[^\]]*\]|\*|has-[^:]*):/.test(token) || token.startsWith("*:")

export default {
  meta: {
    type: "problem",
    docs: { description: "Size a library control with its `size` prop, not with className." },
    schema: [],
    messages: {
      type: "`{{cls}}` changes {{name}}'s type size. Leave it as shipped, or pick its `size` prop: the library sets each size's type with its height.",
      box: "`{{cls}}` changes {{name}}'s size. Use its `size` prop (or leave it as shipped); className on a control is for layout only (margin, width, flex, position).",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const name = node.name.type === "JSXIdentifier" ? node.name.name : undefined
        if (!OWN_SIZE.has(name)) return
        const attr = node.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === "className")
        if (!attr) return
        for (const cls of classTokens(attr)) {
          if (atDescendant(cls)) continue
          const u = utility(cls)
          if (TYPE.test(u)) context.report({ node: attr, messageId: "type", data: { cls, name } })
          else if (BOX.test(u)) context.report({ node: attr, messageId: "box", data: { cls, name } })
        }
      },
    }
  },
}
