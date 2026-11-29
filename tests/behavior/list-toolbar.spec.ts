import { test, expect, openStory, settle, PHONE } from "../support"

// List Toolbar: a pattern component, so its page (docs/design-language/pages/patterns/list-toolbar.md) has
// Principles and Rules but no Behavior section; the titles come from the component's JSDoc and its stories.
// Stories (components/ui/list-toolbar, "Pattern Components/ListToolbar"): Phone (two filters on: Stage, and Annual
// Volume at least $1,000,000).
//
// Not tested yet (open for porting): everything else. This spec starts with a filter's operator in the phone's filter
// sheet, which keeps one option on through the Toggle Group's `required` (component-bugs.md A, Toggle Group), where it
// used to drop the empty value by hand.

const PHONE_STORY = "pattern-components-listtoolbar--phone"

test.describe("On a phone", () => {
  test.use(PHONE)

  test("A filter's operator that is on stays on when pressed, and another operator turns it", async ({ page }) => {
    await openStory(page, PHONE_STORY)
    await page.getByRole("button", { name: "Filter, 2 on" }).tap()
    await page.getByRole("button", { name: /^Annual Volume/ }).tap()
    const operator = page.getByRole("group", { name: "Annual Volume operator" })
    const atLeast = operator.getByRole("radio", { name: "≥" })
    await expect(atLeast).toBeChecked()
    await atLeast.tap()
    await settle(page)
    await expect(atLeast).toBeChecked()
    await operator.getByRole("radio", { name: "<", exact: true }).tap()
    await expect(operator.getByRole("radio", { name: "<", exact: true })).toBeChecked()
    await expect(atLeast).not.toBeChecked()
  })
})

test.describe("Clear Filters", () => {
  // Tests/List Toolbar's Filters Match Nothing: a list with a Stage filter on and no search. NoResults' Clear Filters
  // goes with the empty state, which used to drop focus to the page (component-bugs.md C).
  test("With no search, Clear Filters moves focus to the toolbar's first control", async ({ page }) => {
    await openStory(page, "tests-list-toolbar--filters-match-nothing")
    const clear = page.getByRole("button", { name: "Clear Filters" })
    await clear.click()
    await expect(clear).toHaveCount(0)
    await expect(page.getByText("Harbor Coffee")).toBeVisible()
    await expect(page.getByRole("combobox", { name: "Filter by Stage" })).toBeFocused()
  })
})

