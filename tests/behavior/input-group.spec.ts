import type { Page } from "@playwright/test"
import { test, expect, openStory } from "../support"

// Input Group: docs/design-language/pages/components/input-group.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Input Group Disabled (a group whose input is disabled, one whose input works beside a disabled
// button, and one with nothing disabled).
//
// Not tested yet (open for porting): every other Behavior sentence. This spec starts with the fix for the disabled
// look (component-bugs.md B: a disabled button grayed the whole group; a disabled input left its addon at full
// strength).

const DISABLED = "tests-input-group--disabled"

const style = (page: Page, selector: string, property: string) =>
  page.locator(selector).evaluate((element, p) => getComputedStyle(element).getPropertyValue(p), property)

/** How strongly an element is drawn: its own opacity times its ancestors'. */
const strength = (page: Page, selector: string) =>
  page.locator(selector).evaluate((element) => {
    let total = 1
    for (let e: Element | null = element; e; e = e.parentElement) total *= Number(getComputedStyle(e).opacity)
    return total
  })

test.describe("States and feedback", () => {
  test("A disabled button in a group whose control can be used leaves the group as it is, and the control takes typing", async ({ page }) => {
    // Fixed from component-bugs.md B: the group turned gray, with a not-allowed cursor, though people could type.
    await openStory(page, DISABLED)
    expect(await style(page, "#button-off-group", "background-color")).toBe(await style(page, "#on-group", "background-color"))
    expect(await style(page, "#button-off-group", "cursor")).not.toBe("not-allowed")
    expect(await style(page, "#button-off", "color")).toBe(await style(page, "#on", "color"))
    await page.locator("#button-off").fill("1,300")
    await expect(page.locator("#button-off")).toHaveValue("1,300")
  })

  test("Disabled: the group gray, with its text dimmed", async ({ page }) => {
    await openStory(page, DISABLED)
    expect(await style(page, "#off-group", "background-color")).not.toBe(await style(page, "#on-group", "background-color"))
    expect(await style(page, "#off-group", "cursor")).toBe("not-allowed")
  })

  test("Disabled: an addon's text and icon dim with the control's text", async ({ page }) => {
    // Fixed from component-bugs.md B: the addon stayed at full strength beside the dimmed text.
    await openStory(page, DISABLED)
    const text = await style(page, "#off", "color")
    expect(await style(page, "#off-prefix", "color"), "the $ as dim as the value").toBe(text)
    expect(await style(page, "#off-icon", "color"), "the icon as dim as the value").toBe(text)
    expect(await style(page, "#on-prefix", "color"), "an enabled group's $ is not dimmed").not.toBe(text)
  })

  test("Disabled, in Dark: the whole group dims once, addons with it", async ({ page }) => {
    await openStory(page, DISABLED)
    await page.evaluate(() => document.documentElement.classList.add("dark"))
    expect(await strength(page, "#off-group")).toBe(0.5)
    expect(await strength(page, "#off-prefix"), "the addon is not dimmed a second time").toBe(0.5)
    expect(await strength(page, "#button-off-group"), "a disabled button alone leaves the group").toBe(1)
  })
})
