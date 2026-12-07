import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, settle } from "../support"

// Toggle Group: docs/design-language/pages/components/toggle-group.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/toggle-group): Default (one choice: Align left, center (on), right, justify), Multiple (Bold,
// Italic, Underline). Tests/Toggle Group (tests/behavior/stories/toggle-group.stories.tsx) adds a group between two
// buttons, a disabled group, and groups that must keep a choice (`required`): holding their own value, held by the app,
// and with none on at first.
//
// Not tested yet (open for porting): Layout and sizing (the group's width following its labels, no wrapping, a
// vertical group, the phone size); the Focused ring.

const DEFAULT = componentStory("Toggle Group", "default")
const MULTIPLE = componentStory("Toggle Group", "multiple")
const BETWEEN = "tests-toggle-group--between-buttons"
const MUST_KEEP = "tests-toggle-group--must-keep-a-choice"

const radio = (page: Page, name: string) => page.getByRole("radio", { name })
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true })

test.describe("Interaction", () => {
  test("A group takes one Tab stop. Focus lands on the option that is on, and the next Tab leaves the group", async ({ page }) => {
    await openStory(page, DEFAULT)
    await page.keyboard.press("Tab")
    await expect(radio(page, "Align Center")).toBeFocused()
    await openStory(page, BETWEEN)
    await button(page, "Before").focus()
    await page.keyboard.press("Tab")
    await expect(radio(page, "Day"), "with none on, focus lands on the first option").toBeFocused()
    await page.keyboard.press("Tab")
    await expect(button(page, "After"), "the next Tab leaves the group").toBeFocused()
    await page.keyboard.press("Shift+Tab")
    await expect(radio(page, "Day")).toBeFocused()
  })

  // Radix moves focus a moment after an arrow key (in a setTimeout), so each test waits for the move before the next
  // key, as a person's next key press would.
  test("The arrow keys move focus to the next or the previous option without pressing it, and go on to the other end at either end", async ({ page }) => {
    await openStory(page, DEFAULT)
    await page.keyboard.press("Tab")
    await expect(radio(page, "Align Center")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Align Right")).toBeFocused()
    await expect(radio(page, "Align Center"), "moving does not press").toBeChecked()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Align Justify")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Align Left"), "past the last, back to the first").toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await expect(radio(page, "Align Justify"), "before the first, on to the last").toBeFocused()
  })

  test("Home and End go to the first and the last option", async ({ page }) => {
    await openStory(page, DEFAULT)
    await page.keyboard.press("Tab")
    await expect(radio(page, "Align Center")).toBeFocused()
    await page.keyboard.press("End")
    await expect(radio(page, "Align Justify")).toBeFocused()
    await page.keyboard.press("Home")
    await expect(radio(page, "Align Left")).toBeFocused()
  })

  test("A click, or Enter or Space on the focused option, presses it", async ({ page }) => {
    await openStory(page, DEFAULT)
    await radio(page, "Align Left").click()
    await expect(radio(page, "Align Left")).toBeChecked()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Align Center")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(radio(page, "Align Center")).toBeChecked()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Align Right")).toBeFocused()
    await page.keyboard.press(" ")
    await expect(radio(page, "Align Right")).toBeChecked()
  })

  test("In a group of one choice, pressing an option turns the one that was on off", async ({ page }) => {
    await openStory(page, DEFAULT)
    await radio(page, "Align Right").click()
    await expect(radio(page, "Align Right")).toBeChecked()
    await expect(radio(page, "Align Center")).not.toBeChecked()
  })

  test("Pressing the option that is on turns it off too, which leaves no option on", async ({ page }) => {
    await openStory(page, DEFAULT)
    await radio(page, "Align Center").click()
    await expect(page.getByRole("radio", { checked: true })).toHaveCount(0)
  })

  test("A group of one choice that keeps one option on leaves that option on when it is pressed", async ({ page }) => {
    // Fixed from component-bugs.md A: a group could not be told to keep one option on.
    await openStory(page, MUST_KEEP)
    await radio(page, "Ascending").click()
    await settle(page)
    await expect(radio(page, "Ascending")).toBeChecked()
    await expect(radio(page, "Ascending")).toBeFocused()
    await page.keyboard.press("Enter")
    await page.keyboard.press(" ")
    await settle(page)
    await expect(radio(page, "Ascending"), "Enter and Space leave it on too").toBeChecked()
    await radio(page, "Descending").click()
    await expect(radio(page, "Descending"), "another option still turns on").toBeChecked()
    await expect(radio(page, "Ascending")).not.toBeChecked()
  })

  test("A group that keeps one option on sends no change when the option that is on is pressed", async ({ page }) => {
    // The app holds the value and counts each change it hears.
    await openStory(page, "tests-toggle-group--must-keep-a-choice-controlled")
    await radio(page, "Board").click()
    await settle(page)
    await expect(page.locator("#shown")).toHaveText("board, 0 changes")
    await expect(radio(page, "Board")).toBeChecked()
    await radio(page, "Table").click()
    await expect(page.locator("#shown")).toHaveText("table, 1 changes")
  })

  test("A group that keeps one option on, with none on at first, keeps the first option pressed on", async ({ page }) => {
    await openStory(page, "tests-toggle-group--must-keep-a-choice-none-on")
    await expect(page.getByRole("radio", { checked: true })).toHaveCount(0)
    await radio(page, "Day").click()
    await expect(radio(page, "Day")).toBeChecked()
    await radio(page, "Day").click()
    await settle(page)
    await expect(radio(page, "Day")).toBeChecked()
  })

  test("A group that keeps one option on moves focus with the arrow keys and is heard as before", async ({ page }) => {
    await openStory(page, MUST_KEEP)
    await page.keyboard.press("Tab")
    await expect(radio(page, "Ascending")).toBeFocused()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Descending")).toBeFocused()
    await expect(radio(page, "Ascending"), "moving does not press").toBeChecked()
    await page.keyboard.press("ArrowRight")
    await expect(radio(page, "Ascending"), "past the last, back to the first").toBeFocused()
    await expect(page.getByRole("radio")).toHaveCount(2)
    await expect(radio(page, "Descending")).toHaveAttribute("aria-checked", "false")
    await expect(page.getByRole("group", { name: "Direction" }), "nothing new is announced").not.toHaveAttribute("aria-required")
  })

  test("In a group of several, pressing an option turns that option on or off and leaves the others as they are", async ({ page }) => {
    await openStory(page, MULTIPLE)
    await button(page, "Bold").click()
    await button(page, "Italic").click()
    await expect(button(page, "Bold")).toHaveAttribute("aria-pressed", "true")
    await expect(button(page, "Italic")).toHaveAttribute("aria-pressed", "true")
    await button(page, "Bold").click()
    await expect(button(page, "Bold")).toHaveAttribute("aria-pressed", "false")
    await expect(button(page, "Italic")).toHaveAttribute("aria-pressed", "true")
  })

  test("A screen reader hears a group of one choice as a group of radio buttons, each selected or not, and a group of several as a group of buttons, each pressed or not", async ({ page }) => {
    await openStory(page, DEFAULT)
    await expect(page.getByRole("radio")).toHaveCount(4)
    await expect(radio(page, "Align Center")).toBeChecked()
    await expect(radio(page, "Align Left")).not.toBeChecked()
    await openStory(page, MULTIPLE)
    await expect(page.locator("#storybook-root").getByRole("button")).toHaveCount(3)
    await expect(button(page, "Underline")).toHaveAttribute("aria-pressed", "false")
  })
})

test("Disabled: the options dimmed, and Tab skips the group", async ({ page }) => {
  await openStory(page, "tests-toggle-group--disabled")
  await button(page, "Before").focus()
  await page.keyboard.press("Tab")
  await expect(button(page, "After")).toBeFocused()
  await expect(radio(page, "Week")).toBeDisabled()
})
