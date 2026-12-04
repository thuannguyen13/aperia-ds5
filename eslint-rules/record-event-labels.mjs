// A record's audit fields labeled some other way than Created and Updated.
//
// Catches: a label written as text or a string that reads Created By, Created On, Date Created, Last Updated, Updated
// By, Updated On, Last Updated By, Last Modified, Modified By or Modified On, in any case. Copy's "Dates, times, and
// values" sets two properties, Created and Updated, each holding the moment and who, from `recordEvent`.
//
// Not covered: a label built from pieces, or one in a file the app loads at run time. A message such as "Case created."
// is a sentence, not a label, and passes. A warning: the old words still work, they only differ from other apps.

const OLD = /^(created (by|on)|date created|(last )?updated (by|on)|last updated|last modified( by)?|modified (by|on))$/i
const wordOf = (value) => {
  const text = value.trim()
  if (/^last updated( by)?$/i.test(text) || /^(updated|modified) (by|on)$/i.test(text) || /^last modified/i.test(text))
    return "Updated"
  return "Created"
}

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
      if (typeof value === "string" && OLD.test(value.trim()))
        context.report({ node, messageId: "label", data: { word: wordOf(value) } })
    }
    return {
      JSXText: (node) => check(node, node.value),
      Literal: (node) => check(node, node.value),
      TemplateLiteral: (node) => node.expressions.length === 0 && check(node, node.quasis[0].value.cooked),
    }
  },
}
