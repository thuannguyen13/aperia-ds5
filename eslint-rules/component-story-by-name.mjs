// A behavior test that writes a component's story address by hand.
//
// Catches: "components-selection-combobox--multiple" in a test. The address holds the component's group, so moving
// a component to another group, or renaming a group, broke every test that wrote it. `componentStory("Combobox",
// "multiple")` (tests/support/storybook.ts) builds the address from the site map, so a test never names a group.
//
// Not covered: pattern components ("pattern-components-sortcontrol--sorted") and test stories ("tests-…"), whose
// addresses hold no group.

const HAND_BUILT = /^components-[a-z0-9-]+--/

export default {
  meta: {
    type: "problem",
    docs: { description: "Open a component's story with componentStory, not a hand-written address." },
    schema: [],
    messages: {
      byName:
        "`{{text}}` writes a component's story address, with its group, by hand. Use `componentStory(\"<Name>\", \"<story>\")` from tests/support, such as `componentStory(\"Combobox\", \"multiple\")`, so moving the component to another group breaks no test.",
    },
  },
  create(context) {
    const check = (node, text) => {
      if (HAND_BUILT.test(text)) context.report({ node, messageId: "byName", data: { text: text.slice(0, 50) } })
    }
    return {
      Literal(node) {
        if (typeof node.value === "string") check(node, node.value)
      },
      TemplateLiteral(node) {
        check(node, node.quasis[0]?.value.cooked ?? "")
      },
    }
  },
}
