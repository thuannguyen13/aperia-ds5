import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, boxOf, focused, PHONE } from "../support"

// Select: docs/design-language/pages/components/select.md, Behavior, and the keyboard fix in
// .team/select-keyboard/DONE.md. Each title is the page's sentence.
// Stories: In a Field (components/ui/select) holds Lead, Qualified, Proposal and Won, and Won cannot be picked;
// Disabled is a select that cannot be changed, its reason in the line under it. Tests/Select
// (tests/behavior/stories/select.stories.tsx) adds a form, a select the app opens, a blocked first option, an
// item-aligned list and a select at the bottom of the screen.
//
// Not tested yet (open for porting): the select as wide as its pick or prompt; the list growing to 320 wide; a list
// taller than its room scrolling with an arrow; the Invalid state.

const IN_A_FIELD = "components-selection-select--in-a-field"
const DISABLED = "components-selection-select--disabled"
const WON_REASON = "Add a signed contract before marking the deal won."

const list = (page: Page) => page.getByRole("listbox")
const option = (page: Page, name: string) => page.getByRole("option", { name, exact: true })
const reasonTip = (page: Page) => page.locator("[data-slot=tooltip-content]")
const stage = (page: Page) => page.locator("#stage")

async function openWithKeyboard(page: Page, trigger = stage(page)) {
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(list(page)).toBeVisible()
  await settle(page)
}

test.describe("Layout and sizing", () => {
  test("The list opens just under the select, at least as wide as the select", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await stage(page).click()
    await expect(list(page)).toBeVisible()
    const trigger = await boxOf(page, "#stage")
    const content = await boxOf(page, "[data-slot=select-content]")
    expect(content.y).toBeGreaterThanOrEqual(trigger.bottom)
    expect(content.y - trigger.bottom).toBeLessThanOrEqual(8)
    expect(content.width).toBeGreaterThanOrEqual(trigger.width)
  })

  test("When there is no room below, the list opens above the select", async ({ page }) => {
    await openStory(page, "tests-select--at-the-bottom")
    await page.getByRole("combobox", { name: "Region" }).click()
    await expect(list(page)).toBeVisible()
    const trigger = await boxOf(page, "[data-slot=select-trigger]")
    const content = await boxOf(page, "[data-slot=select-content]")
    expect(content.bottom).toBeLessThanOrEqual(trigger.y)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, the same list opens on the page, not the device's own list", async ({ page }) => {
      await openStory(page, IN_A_FIELD)
      await stage(page).tap()
      await expect(list(page)).toBeVisible()
      await expect(option(page, "Lead")).toBeVisible()
    })

    test("A tap on an option that cannot be picked shows its reason and picks nothing", async ({ page }) => {
      await openStory(page, IN_A_FIELD)
      await stage(page).tap()
      await expect(list(page)).toBeVisible()
      await settle(page)
      await option(page, "Won").locator("[data-slot=tooltip-trigger]").tap()
      await expect(reasonTip(page)).toContainText(WON_REASON)
      await expect(list(page)).toBeVisible()
      await expect(stage(page)).toHaveText("Pick a stage")
    })
  })
})

test.describe("Interaction", () => {
  for (const key of ["Enter", " ", "ArrowDown", "ArrowUp"]) {
    test(`${key === " " ? "Space" : key} while the select has focus opens the list`, async ({ page }) => {
      await openStory(page, IN_A_FIELD)
      await stage(page).focus()
      await page.keyboard.press(key)
      await expect(list(page)).toBeVisible()
    })
  }

  test("A click on the select opens the list", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await stage(page).click()
    await expect(list(page)).toBeVisible()
  })

  test("Focus moves to the first option that can be picked when none is picked", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await expect(option(page, "Lead")).toBeFocused()

    await openStory(page, "tests-select--first-option-blocked")
    await openWithKeyboard(page, page.locator("#nothing-picked"))
    await expect(option(page, "Alpha"), "the blocked first option is passed over").toBeFocused()
  })

  test("Focus moves to the picked option as the list opens", async ({ page }) => {
    await openStory(page, "tests-select--first-option-blocked")
    await page.locator("#alpha-picked").click()
    await expect(option(page, "Alpha")).toBeFocused()
    // A picked option that can no longer be picked still takes the focus.
    await openStory(page, "tests-select--item-aligned")
    await openWithKeyboard(page, page.getByRole("combobox", { name: "Aligned" }))
    await expect(option(page, "Beta")).toBeFocused()
    await expect(reasonTip(page)).toContainText("Beta is in use.")
  })

  test("The arrow keys, Home, End, and typing move between options, including an option that cannot be picked", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "Qualified")).toBeFocused()
    await page.keyboard.press("End")
    await expect(option(page, "Won")).toBeFocused()
    await page.keyboard.press("Home")
    await expect(option(page, "Lead")).toBeFocused()
    await page.keyboard.press("p")
    await expect(option(page, "Proposal")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "Won"), "ArrowDown reaches the option that cannot be picked").toBeFocused()

    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("w")
    await expect(option(page, "Won"), "typing reaches it").toBeFocused()

    await openStory(page, "tests-select--first-option-blocked")
    await openWithKeyboard(page, page.locator("#nothing-picked"))
    await page.keyboard.press("ArrowUp")
    await expect(option(page, "Xenon"), "ArrowUp reaches a blocked first option").toBeFocused()
  })

  test("Typing a name of several words passes an option that cannot be picked on the way", async ({ page }) => {
    await openStory(page, "tests-select--in-a-form")
    await openWithKeyboard(page, page.locator("#state"))
    await page.keyboard.type("new")
    await expect(option(page, "New Jersey")).toBeFocused()
    await page.keyboard.type(" y")
    await expect(option(page, "New York"), "a Space inside the search does not pick").toBeFocused()
    await page.keyboard.press("Enter")
    await expect(list(page)).toHaveCount(0)
    await expect(page.locator("#state")).toHaveText("New York")
  })

  test("While the keyboard is on an option that cannot be picked, the option shows the list's highlight and its reason opens in a tooltip", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("End")
    await expect(option(page, "Won")).toBeFocused()
    await expect(option(page, "Won")).toHaveAttribute("data-highlighted", "")
    await expect(option(page, "Won")).toHaveAttribute("aria-disabled", "true")
    await expect(reasonTip(page)).toContainText(WON_REASON)
    await page.keyboard.press("ArrowUp")
    await expect(option(page, "Proposal")).toBeFocused()
    await expect(reasonTip(page), "the reason closes as the keyboard leaves").toHaveCount(0)
  })

  test("Enter, Space, or a click on an option that cannot be picked picks nothing, and the list stays open", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("End")
    for (const key of ["Enter", " "]) {
      await page.keyboard.press(key)
      await expect(list(page), key).toBeVisible()
      await expect(option(page, "Won")).toBeFocused()
    }
    await option(page, "Won").locator("[data-slot=tooltip-trigger]").click()
    await option(page, "Won").click({ position: { x: 200, y: 10 }, force: true })
    await settle(page)
    await expect(list(page)).toBeVisible()
    await expect(stage(page)).toHaveText("Pick a stage")
  })

  test("Hover over an option's text that cannot be picked opens its reason, and does not highlight the option", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await stage(page).click()
    await expect(list(page)).toBeVisible()
    await settle(page)
    await option(page, "Won").locator("[data-slot=tooltip-trigger]").hover()
    await expect(reasonTip(page)).toContainText(WON_REASON)
    await expect(option(page, "Won")).not.toHaveAttribute("data-highlighted")
  })

  test("Escape first closes an option's open reason, and a second Escape closes the list", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("End")
    await expect(reasonTip(page)).toContainText(WON_REASON)
    await page.keyboard.press("Escape")
    await expect(reasonTip(page)).toHaveCount(0)
    await expect(list(page)).toBeVisible()
    await expect(option(page, "Won")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(list(page)).toHaveCount(0)
    await expect(stage(page)).toBeFocused()
  })

  test("Enter, Space, or a click picks an option and closes the list, and focus returns to the select", async ({ page }) => {
    for (const how of ["Enter", "Space", "click"]) {
      await openStory(page, IN_A_FIELD)
      await openWithKeyboard(page)
      if (how === "click") await option(page, "Proposal").click()
      else {
        await page.keyboard.press("ArrowDown")
        await page.keyboard.press(how === "Space" ? " " : "Enter")
      }
      await expect(list(page), how).toHaveCount(0)
      await expect(stage(page), how).toHaveText(how === "click" ? "Proposal" : "Qualified")
      await expect(stage(page), how).toBeFocused()
    }
  })

  test("Escape or a click outside closes it with no change, and focus returns to the select", async ({ page }) => {
    for (const how of ["Escape", "click outside"]) {
      await openStory(page, IN_A_FIELD)
      await openWithKeyboard(page)
      await page.keyboard.press("ArrowDown")
      if (how === "Escape") await page.keyboard.press("Escape")
      else await page.mouse.click(5, 5)
      await expect(list(page), how).toHaveCount(0)
      await expect(stage(page), how).toHaveText("Pick a stage")
      await expect(stage(page), how).toBeFocused()
    }
  })

  test("Tab does nothing while the list is open", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await openWithKeyboard(page)
    await page.keyboard.press("Tab")
    await expect(list(page)).toBeVisible()
    await expect(option(page, "Lead")).toBeFocused()
  })

  test("Typing while the select has focus and its list is closed picks the first option that starts with those letters, without opening the list", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await stage(page).focus()
    await page.keyboard.press("p")
    await expect(stage(page)).toHaveText("Proposal")
    await expect(list(page)).toHaveCount(0)
  })

  test("Typing on a closed select skips an option that cannot be picked", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await stage(page).focus()
    await page.keyboard.press("w")
    await settle(page)
    await expect(stage(page)).toHaveText("Pick a stage")
    await expect(list(page)).toHaveCount(0)
  })

  test("A screen reader hears the select with its label and its picked option, each option as selected or not, and an option that cannot be picked as unavailable, then its reason", async ({ page }) => {
    await openStory(page, IN_A_FIELD)
    await expect(page.getByRole("combobox", { name: "Stage" })).toBeVisible()
    await openWithKeyboard(page)
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(stage(page)).toHaveText("Qualified")
    await openWithKeyboard(page)
    await expect(option(page, "Qualified")).toHaveAttribute("aria-selected", "true")
    await expect(option(page, "Lead")).toHaveAttribute("aria-selected", "false")
    await page.keyboard.press("End")
    await expect(option(page, "Won")).toBeDisabled()
    await expect(option(page, "Won")).toHaveAccessibleDescription(WON_REASON)
  })

  test("A select whose `open` the app holds behaves the same: the keyboard reaches an option that cannot be picked, which picks nothing", async ({ page }) => {
    await openStory(page, "tests-select--controlled-open")
    const trigger = page.getByRole("combobox", { name: "Controlled" })
    await trigger.focus()
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "Alpha")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "Beta")).toBeFocused()
    await expect(reasonTip(page)).toContainText("Beta is in use.")
    await page.keyboard.press("Enter")
    await expect(list(page), "Enter on Beta picks nothing").toBeVisible()
    await page.keyboard.press("ArrowDown")
    await expect(option(page, "Gamma")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(list(page)).toHaveCount(0)
    await expect(trigger).toHaveText("Gamma")
    await expect(trigger).toBeFocused()
  })
})

test.describe("A select that cannot be changed", () => {
  test("Tab still reaches a select that cannot be changed", async ({ page }) => {
    await openStory(page, DISABLED)
    await page.keyboard.press("Tab")
    await expect(page.locator("#contact")).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(page.locator("#contact"), "the next Tab moves on").not.toBeFocused()
  })

  test("Its list does not open by a click or a key, and typing does not change its value", async ({ page }) => {
    await openStory(page, DISABLED)
    const trigger = page.locator("#contact")
    await trigger.focus()
    for (const key of ["Enter", " ", "ArrowDown", "ArrowUp", "d", "o"]) {
      await page.keyboard.press(key)
      await settle(page)
      await expect(list(page), `after ${key}`).toHaveCount(0)
      await expect(trigger).toHaveText("Pick a contact")
      await expect(trigger).toBeFocused()
    }
    await trigger.click({ force: true })
    await page.locator("label[for=contact]").click({ force: true })
    await settle(page)
    await expect(list(page), "after a click").toHaveCount(0)
  })

  test("A screen reader hears a select that cannot be changed as unavailable, with its label, its value, and its reason, when the select names the line under it", async ({ page }) => {
    await openStory(page, DISABLED)
    const trigger = page.getByRole("combobox", { name: "Contact" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAccessibleDescription("Pick a prospect first.")
  })

  test("A form leaves its value out, and typing on it changes nothing", async ({ page }) => {
    await openStory(page, "tests-select--in-a-form")
    const formData = () =>
      page.evaluate(() => [...new FormData(document.querySelector<HTMLFormElement>("#f")!).entries()].map(([k, v]) => `${k}=${v}`))
    expect(await formData()).toEqual(["state=ca"])
    await page.locator("#contact").focus()
    await expect(focused(page)).toHaveAttribute("id", "contact")
    await page.keyboard.press("o")
    await settle(page)
    await expect(page.locator("#contact")).toHaveText("Dana Reyes")
    expect(await formData()).toEqual(["state=ca"])
  })
})
