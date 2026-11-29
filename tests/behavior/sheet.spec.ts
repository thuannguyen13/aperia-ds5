import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf, settle, PHONE } from "../support"

// Sheet: docs/design-language/pages/components/sheet.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Sheet (tests/behavior/stories/sheet.stories.tsx) has Footer With Action (open on load, Cancel and
// Reassign in a plain `SheetFooter`) and Opened From App State (a View All button and a More Actions menu item open
// the sheet with no trigger). Pattern Components/SheetForm's Add Contact and Refused Above Buttons check the form
// sheet, which lays out its own footer.
//
// Not tested yet (open for porting): the floating margin and the sides' sizes; the scrolling body; the long title and
// description; first focus; Tab order; the screen reader's name; a sheet over a sheet.

const FOOTER = "tests-sheet--footer-with-action"
const FROM_STATE = "tests-sheet--opened-from-app-state"
const SHEET_FORM = "pattern-components-sheetform--add-contact"
const SHEET_FORM_REFUSED = "pattern-components-sheetform--refused-above-buttons"
const DEFAULT = "components-containment-sheet--default"

const sheet = (page: Page) => page.locator("[data-slot=sheet-content]")
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true })

/** The footer's top edge and the header's bottom edge: width and color. */
const dividers = (page: Page) =>
  page.evaluate(() => {
    const footer = getComputedStyle(document.querySelector("[data-slot=sheet-footer]")!)
    const header = getComputedStyle(document.querySelector("[data-slot=sheet-header]")!)
    return {
      footer: { width: footer.borderTopWidth, color: footer.borderTopColor, style: footer.borderTopStyle },
      header: { width: header.borderBottomWidth, color: header.borderBottomColor, style: header.borderBottomStyle },
    }
  })

test.describe("Layout and sizing", () => {
  test("The footer's buttons sit in a row at its end, under a divider like the header's", async ({ page }) => {
    await openStory(page, FOOTER)
    await expect(sheet(page)).toBeVisible()
    const footer = await boxOf(page, "[data-slot=sheet-footer]")
    const cancel = (await button(page, "Cancel").boundingBox())!
    const action = (await button(page, "Reassign").boundingBox())!
    expect(Math.round(cancel.y), "one row").toBe(Math.round(action.y))
    expect(cancel.x + cancel.width, "Cancel before the action").toBeLessThanOrEqual(action.x)
    expect(Math.round(footer.right - (action.x + action.width)), "the action ends at the footer's padding").toBe(16)
    const { footer: top, header: bottom } = await dividers(page)
    expect(top, "the footer's divider is the header's").toEqual(bottom)
    expect(parseFloat(top.width), "a divider shows").toBeGreaterThan(0)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, the footer's buttons stack, with the action on top", async ({ page }) => {
      await openStory(page, FOOTER)
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      const footer = await boxOf(page, "[data-slot=sheet-footer]")
      const cancel = (await button(page, "Cancel").boundingBox())!
      const action = (await button(page, "Reassign").boundingBox())!
      expect(action.y + action.height, "the action is on top").toBeLessThanOrEqual(cancel.y)
      expect(Math.round(action.width), "both span the footer").toBe(footer.width - 32)
      expect(Math.round(cancel.width)).toBe(footer.width - 32)
    })

    // SheetForm lays its own footer out (a row that wraps a Delete above the buttons), so the default must not
    // change it.
    test("On a phone, a form sheet keeps Cancel and its save on one row", async ({ page }) => {
      await openStory(page, SHEET_FORM)
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      const cancel = (await button(page, "Cancel").boundingBox())!
      const save = (await page.locator("[data-slot=sheet-footer] button[type=submit]").boundingBox())!
      expect(Math.round(cancel.y)).toBe(Math.round(save.y))
      expect(cancel.x + cancel.width).toBeLessThanOrEqual(save.x)
    })
  })

  test("A form sheet's footer has one divider, which moves above a refusal that no field shows", async ({ page }) => {
    await openStory(page, SHEET_FORM_REFUSED)
    await expect(sheet(page)).toBeVisible()
    const before = await dividers(page)
    expect(parseFloat(before.footer.width), "a divider above the buttons").toBeGreaterThan(0)
    await button(page, "Save Changes").click()
    const refusal = page.locator("[data-slot=sheet-content] [data-slot=field-error]")
    await expect(refusal).toBeVisible({ timeout: 5_000 })
    const after = await page.evaluate(() => ({
      refusal: getComputedStyle(document.querySelector("[data-slot=sheet-content] [data-slot=field-error]")!).borderTopWidth,
      footer: getComputedStyle(document.querySelector("[data-slot=sheet-footer]")!).borderTopWidth,
    }))
    expect(parseFloat(after.refusal), "the divider sits above the refusal").toBeGreaterThan(0)
    expect(after.footer, "and not again between the refusal and the buttons").toBe("0px")
  })
})

test.describe("Interaction", () => {
  test("When a sheet that was opened from its trigger button closes, focus returns to that button", async ({ page }) => {
    await openStory(page, DEFAULT)
    await button(page, "View Details").click()
    await expect(sheet(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "View Details")).toBeFocused()
  })

  const WAYS = {
    Escape: (page: Page) => page.keyboard.press("Escape"),
    "the ×": (page: Page) => page.locator("[data-slot=sheet-content] > [data-slot=sheet-close]").click(),
    "a click outside": (page: Page) => page.mouse.click(5, 5),
    Close: (page: Page) => page.locator("[data-slot=sheet-footer]").getByRole("button", { name: "Close" }).click(),
  }

  for (const [way, close] of Object.entries(WAYS)) {
    test(`A sheet the app opens from its own state gives focus back to the button that opened it (${way})`, async ({ page }) => {
      await openStory(page, FROM_STATE)
      await button(page, "View All").click()
      await expect(sheet(page)).toBeVisible()
      await settle(page)
      await close(page)
      await expect(sheet(page)).toHaveCount(0)
      await expect(button(page, "View All")).toBeFocused()
    })
  }

  test("A sheet opened from a menu item gives focus back to the menu's button", async ({ page }) => {
    await openStory(page, FROM_STATE)
    await button(page, "More Actions").click()
    await page.getByRole("menuitem", { name: "View Notes" }).click()
    await expect(sheet(page)).toBeVisible()
    await settle(page)
    await expect(sheet(page).locator(":focus"), "focus is in the sheet").toHaveCount(1)
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "More Actions")).toBeFocused()
  })

  test("A sheet opened from the keyboard gives focus back to the button that opened it", async ({ page }) => {
    await openStory(page, FROM_STATE)
    await button(page, "View All").focus()
    await page.keyboard.press("Enter")
    await expect(sheet(page)).toBeVisible()
    await settle(page)
    await page.keyboard.press("Escape")
    await expect(sheet(page)).toHaveCount(0)
    await expect(button(page, "View All")).toBeFocused()
  })
})
