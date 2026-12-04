// A small button where the controls around it are 32 (owner, 2026-11-30: the Filter popover's `size="sm"` buttons had
// 12px labels beside 14px fields). Buttons use the default size; `sm`, `xs`, `icon-sm` and `icon-xs` are for a dense
// row only (Choosing a size, on Button).
//
// Catches: a `Button` with `size` `sm`, `xs`, `icon-sm` or `icon-xs`, or a `Toggle`, `ToggleGroup` or
// `ToggleGroupItem` with `size="sm"` (the same rule on Toggle and Toggle Group), that has, among its JSX ancestors in the same file,
// a part whose controls are 32: a popover, dialog, alert dialog, sheet or hover card's content, their footers and
// headers, a card's header, action or footer, a form's `Field` or `FieldGroup`, `ListToolbar`, an alert's action or an
// empty state's content.
//
// Allowed: the same button when a dense row sits between it and that part: `TableCell`, `TableHead`, `ItemActions`, `SheetAction`,
// `Item`, an input group's addon (`InputGroupAddon`), or a chip (`ComboboxChip`, `Badge`).
//
// Not covered: a component boundary hides the ancestor. A button in a component of its own, rendered inside a
// popover from another component or file, is not seen; and a `size` computed at run time (`size={compact ? "sm" :
// "default"}`) is not read.

const BUTTON_SMALL = new Set(["sm", "xs", "icon-sm", "icon-xs"])
const TOGGLE_SMALL = new Set(["sm"])
const SMALL = { Button: BUTTON_SMALL, Toggle: TOGGLE_SMALL, ToggleGroup: TOGGLE_SMALL, ToggleGroupItem: TOGGLE_SMALL }

export const ROOMY = new Set([
  "PopoverContent",
  "PopoverHeader",
  "DialogContent",
  "DialogHeader",
  "DialogFooter",
  "AlertDialogContent",
  "AlertDialogFooter",
  "SheetContent",
  "SheetHeader",
  "SheetFooter",
  "HoverCardContent",
  "CardHeader",
  "CardAction",
  "CardFooter",
  "Field",
  "FieldGroup",
  "ListToolbar",
  "AlertAction",
  "EmptyContent",
])

export const DENSE = new Set([
  "TableCell",
  "TableHead",
  "ItemActions",
  "Item",
  "InputGroupAddon",
  "ComboboxChip",
  "Badge",
  // A sheet header's action is as tall as the × beside it (Sheet, 2026-12-04).
  "SheetAction",
])

const nameOf = (opening) => {
  const n = opening.name
  if (n.type === "JSXIdentifier") return n.name
  if (n.type === "JSXMemberExpression") return n.property.name
  return undefined
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Use the default Button and Toggle size outside a dense row." },
    schema: [],
    messages: {
      small:
        "A `{{name}}` at `size=\"{{size}}\"` inside `{{holder}}` sits beside 32 controls, and its smaller label looks like a mistake. Use the default size (`icon` for an icon button). The small sizes are only for a dense row, such as a table row, an item's actions or a chip.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const name = nameOf(node)
        const small = SMALL[name]
        if (!small) return
        const attr = node.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === "size")
        const value = attr?.value?.type === "Literal" ? attr.value.value : attr?.value?.expression?.value
        if (!small.has(value)) return
        for (let p = node.parent.parent; p; p = p.parent) {
          if (p.type !== "JSXElement") continue
          const holder = nameOf(p.openingElement)
          if (DENSE.has(holder)) return
          if (ROOMY.has(holder)) {
            context.report({ node: attr, messageId: "small", data: { name, size: value, holder } })
            return
          }
        }
      },
    }
  },
}
