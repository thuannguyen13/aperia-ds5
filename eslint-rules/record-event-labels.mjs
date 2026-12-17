// A record's audit fields labeled some other way than Created and Updated.
//
// Catches: a label written as text or a string that names when or by whom a record was created or changed, in any case
// and either word order: Created By, Created On, Created Date, Created At, Created Time, Date Created, Last Updated,
// Last Updated By, Last Updated Date, Updated At, Date Updated, Last Modified, Modified By, Modified Date, Date Modified.
// Created and Updated alone are the labels, and Modified alone can be a status, so all three pass. Copy's "Dates, times, and
// values" sets two properties, Created and Updated, each holding the moment and who, from `recordEvent`.
//
// Not covered: a label built from pieces, or one in a file the app loads at run time. A message such as "Case created."
// is a sentence, not a label, and passes, as does text that shares its element with a value or another element, such as
// "Created at <strong>Qualification</strong>" in an activity entry: its words start a sentence. A warning: the old words still work, they only differ from other apps.

// The event (created, updated or modified), "last" before it, and by, on, date, at or time after it; or "date" first.
const OLD =
  /^(?:(?:last )?(?:created|updated|modified)(?: (?:by|on|date|at|time))?|date (?:created|updated|modified))$/i
const KEEP = /^(created|updated|modified)$/i
// Text beside an expression or an element in the same parent, so it is part of a sentence, not the whole label.
const inSentence = (node) =>
  (node.parent.children ?? []).some(
    (child) =>
      child !== node &&
      !(child.type === "JSXText" && !child.value.trim()) &&
      child.expression?.type !== "JSXEmptyExpression"
  )
const wordOf = (value) => (/created/i.test(value) ? "Created" : "Updated")

export default {
  meta: {
    type: "suggestion",
    docs: { description: "Label a record's audit fields Created and Updated." },
    schema: [],
    messages: {
      label:
        "Label this \"{{word}}\": a record shows two audit properties, Created and Updated, each holding the moment and who, from `recordEvent(moment, by)` in aperia-ds5/format (Copy, Dates, times, and values).",
    },
  },
  create(context) {
    const check = (node, value) => {
      if (typeof value === "string" && OLD.test(value.trim()) && !KEEP.test(value.trim()))
        context.report({ node, messageId: "label", data: { word: wordOf(value) } })
    }
    return {
      JSXText: (node) => !inSentence(node) && check(node, node.value),
      Literal: (node) => check(node, node.value),
      TemplateLiteral: (node) => node.expressions.length === 0 && check(node, node.quasis[0].value.cooked),
    }
  },
}
