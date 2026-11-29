import { test, expect, openStory, settle } from "../support"

// Sort Control: a pattern component, so its page (docs/design-language/pages/patterns/sort.md) has Principles
// and Rules but no Behavior section; the titles come from the component's JSDoc and its stories.
// Stories (components/ui/sort-control, "Pattern Components/SortControl"): Sorted (Open Alerts, descending).
//
// Not tested yet (open for porting): everything else. This spec starts with the direction, which keeps one option on
// through the Toggle Group's `required` (component-bugs.md A, Toggle Group), where it used to drop the empty value by hand.

const SORTED = "pattern-components-sortcontrol--sorted"

test.describe("Interaction", () => {
  test("The direction that is on stays on when pressed, and the other direction turns it", async ({ page }) => {
    await openStory(page, SORTED)
    await page.getByRole("button", { name: "Sort by Open Alerts, descending" }).click()
    const descending = page.getByRole("radio", { name: "Descending" })
    await expect(descending).toBeChecked()
    await descending.click()
    await settle(page)
    await expect(descending).toBeChecked()
    await expect(page.getByRole("button", { name: "Sort by Open Alerts, descending" })).toBeVisible()
    await page.getByRole("radio", { name: "Ascending" }).click()
    await expect(page.getByRole("button", { name: "Sort by Open Alerts, ascending" })).toBeVisible()
    await expect(descending).not.toBeChecked()
  })
})
