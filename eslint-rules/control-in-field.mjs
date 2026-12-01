// A radio or a checkbox in a row of its own: a `RadioGroupItem` or `Checkbox` whose nearest enclosing JSX element is a
// `Field` (the row, with its `FieldLabel`) or a `Label` or `FieldLabel` that wraps it. Field and Label are what make the row 36 tall on
// a touch screen and let a tap on the words work the control (the Field, Label, Checkbox and Radio Group pages). A
// control beside a `<Label htmlFor>` in a plain `div` gets neither: a 16 box is the only target on a phone.
//
// Allowed: a control whose parent is `TableCell` or `TableHead`, or that a column's `header` or `cell` returns (a
// TanStack column, which `DataTable` renders in its cell): the box that selects a table row, or the radio button of a
// pick made on a row (such as Primary), which sits alone in its cell and is named by its row (Radio Group's and
// Checkbox's layout choices). `{list.map(...)}` and other expressions between the control and its holder are skipped, and
// so are the wrappers that pass a control through to its row: `ReasonTooltip`, `Tooltip`, `TooltipTrigger`, `HoverCard`
// and `HoverCardTrigger`.
//
// Not covered: an app's own wrapper that renders the Field (`<OptionRow><Checkbox /></OptionRow>`) is flagged, since the
// rule sees only this file. Disable the rule on that line and give the reason.

const CONTROLS = new Set(["RadioGroupItem", "Checkbox"])
const HOLDERS = new Set(["Field", "Label", "FieldLabel"])
// Wrappers that pass the control through to its row unchanged, such as the reason a box is dimmed: a `ReasonTooltip` or
// a tooltip's trigger around the box. The holder is the element around them.
const WRAPPERS = new Set(["ReasonTooltip", "Tooltip", "TooltipTrigger", "HoverCard", "HoverCardTrigger"])
const TABLE_CELLS = new Set(["TableCell", "TableHead"])

const nameOf = (element) => element?.openingElement?.name?.name
const COLUMN_PARTS = new Set(["header", "cell"])

/** The control is what a column definition's `header` or `cell` returns, with no JSX element around it. */
function inColumnPart(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === "JSXElement") return false
    if (parent.type === "Property" && COLUMN_PARTS.has(parent.key?.name ?? parent.key?.value)) return true
  }
  return false
}

export default {
  meta: {
    type: "problem",
    docs: { description: "Put every radio and checkbox in a Field row." },
    messages: {
      inField:
        'Put this {{control}} in a `<Field orientation="horizontal">` with its `FieldLabel` (or inside one `Label` with its words): a bare one is not 36 tall on a touch screen and its words are not a target. A control alone in a TableCell, such as the box that selects the row, is fine. If an app component renders the Field around it, disable this rule on the line and say so.',
    },
    schema: [],
  },
  create(context) {
    return {
      JSXElement(node) {
        const control = nameOf(node)
        if (!CONTROLS.has(control)) return
        // The nearest enclosing JSX element, skipping expression containers such as `{list.map(...)}` and the wrappers
        // that pass the control through (a ReasonTooltip or a tooltip's trigger).
        let parent = node.parent
        while (parent && (parent.type !== "JSXElement" || WRAPPERS.has(nameOf(parent)))) parent = parent.parent
        const holder = nameOf(parent)
        if (HOLDERS.has(holder)) return
        if (TABLE_CELLS.has(holder) || (!parent && inColumnPart(node))) return
        context.report({ node, messageId: "inField", data: { control } })
      },
    }
  },
}
