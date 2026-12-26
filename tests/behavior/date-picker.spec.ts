import type { Page } from "@playwright/test"
import { test, expect, openStory, componentStory, settle, boxOf, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"

// Date Picker: site/content/components/date-picker.md#behavior. Each title is the page's sentence.
// Stories (components/ui/date-picker): Default (Due Date, 11/25/2026), Empty, Date Range (11/01 to 11/30/2026),
// Open End (from 11/01), Open Start (until 11/30), Disabled (11/25/2026).
//
// Not tested yet (open for porting): the calendar as wide as its month, a span's two months and the phone's one; the
// month and year lists and their range; the Calendar keys inside it; a span closing with Escape or a click outside; a
// span with only its end; days outside the allowed days.

const DEFAULT = componentStory("Date Picker", "default")
const EMPTY = componentStory("Date Picker", "empty")
const RANGE = componentStory("Date Picker", "date-range")
const OPEN_END = componentStory("Date Picker", "open-end")

const fieldOf = (page: Page) => page.locator("[data-slot=date-picker]")
const calendar = (page: Page) => page.getByRole("dialog")
/** A day in the open calendar, by its full name, such as "November 25th, 2026". */
const day = (page: Page, name: string) => calendar(page).getByRole("button", { name: new RegExp(name) })

test.describe("Layout and sizing", () => {
  test("The calendar opens under the field, lined up with its start edge", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(calendar(page)).toBeVisible()
    const field = await boxOf(page, "[data-slot=date-picker]")
    const panel = await boxOf(page, "[role=dialog]")
    expect(panel.y).toBeGreaterThanOrEqual(field.bottom)
    expect(Math.abs(panel.x - field.x)).toBeLessThanOrEqual(1)
  })

  // Guards the move of this range into the Calendar's defaults, which the Date Picker now takes.
  test("The month and year are lists in the calendar's header. The year list runs from 100 years back to 10 ahead", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00Z"))
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(calendar(page).getByRole("combobox", { name: "Choose the Month" })).toBeVisible()
    const years = calendar(page).getByRole("combobox", { name: "Choose the Year" }).locator("option")
    await expect(years.first()).toHaveText("1926")
    await expect(years.last()).toHaveText("2036")
  })

  test.describe("in another time zone", () => {
    // 03:00 on November 29 in UTC is still November 28 in Chicago, and already midday on November 29 in Tokyo.
    test.use({ timezoneId: "Asia/Tokyo" })

    test("Today is the day in Chicago, whatever the browser's time zone", async ({ page }) => {
      await page.clock.setFixedTime(new Date("2026-11-29T03:00:00Z"))
      await openStory(page, EMPTY)
      await fieldOf(page).click()
      await expect(calendar(page)).toBeVisible()
      await expect(page.locator(":focus")).toHaveAccessibleName(/November 28th, 2026/)
    })
  })
})

test.describe("Interaction", () => {
  test("A click on the field, or Enter or Space while it has focus, opens the calendar. Focus moves to the picked day", async ({ page }) => {
    for (const how of ["click", "Enter", "Space"]) {
      await openStory(page, DEFAULT)
      if (how === "click") await fieldOf(page).click()
      else {
        await fieldOf(page).focus()
        await page.keyboard.press(how === "Space" ? " " : "Enter")
      }
      await expect(calendar(page), how).toBeVisible()
      await expect(day(page, "November 25th, 2026"), how).toBeFocused()
    }
  })

  test("Focus moves to today when no day is picked", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00Z"))
    await openStory(page, EMPTY)
    await fieldOf(page).click()
    await expect(day(page, "November 20th, 2026")).toBeFocused()
  })

  test("A pick with Enter or a click closes the calendar and returns focus to the field", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await page.keyboard.press("ArrowRight")
    await expect(day(page, "November 26th, 2026")).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toContainText("11/26/2026")
    await expect(fieldOf(page)).toBeFocused()

    await fieldOf(page).click()
    await day(page, "November 10th, 2026").click()
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toContainText("11/10/2026")
    await expect(fieldOf(page)).toBeFocused()
  })

  test("Picking the picked day again keeps it and closes the calendar, as any pick does", async ({ page }) => {
    // Fixed from component-bugs.md A: the calendar unpicked the day, which emptied the field and lost the saved day.
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await day(page, "November 25th, 2026").click()
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toContainText("11/25/2026")
    await expect(fieldOf(page)).toBeFocused()

    await fieldOf(page).click()
    await expect(day(page, "November 25th, 2026"), "Enter on the picked day too").toBeFocused()
    await page.keyboard.press("Enter")
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toContainText("11/25/2026")
    await fieldOf(page).click()
    await expect(day(page, "November 25th, 2026"), "and it is still the picked day").toHaveAccessibleName(/selected$/)
  })

  test("Tab leaves the day grid for Clear, then the previous and next month buttons, then the month and year lists", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(day(page, "November 25th, 2026")).toBeFocused()
    const order = ["Clear", "Go to the Previous Month", "Go to the Next Month", "Choose the Month", "Choose the Year"]
    for (const name of order) {
      await page.keyboard.press("Tab")
      await expect(page.locator(":focus"), `Tab reaches ${name}`).toHaveAccessibleName(new RegExp(`^${name}`))
    }
  })

  test("Clear shows only while a day is picked", async ({ page }) => {
    await openStory(page, EMPTY)
    await fieldOf(page).click()
    await expect(calendar(page)).toBeVisible()
    await expect(calendar(page).getByRole("button", { name: "Clear" })).toHaveCount(0)
  })

  test("Clear empties the field, closes the calendar, and returns focus to the field", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await calendar(page).getByRole("button", { name: "Clear" }).click()
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toContainText("MM/DD/YYYY")
    await expect(fieldOf(page)).toBeFocused()
  })

  test("Escape closes the calendar and returns focus to the field", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(calendar(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).toBeFocused()
    await expect(fieldOf(page)).toContainText("11/25/2026")
  })

  test("A click outside closes it too, and focus stays where people clicked", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(calendar(page)).toBeVisible()
    await page.mouse.click(5, 5)
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).not.toBeFocused()
    await expect(fieldOf(page)).toContainText("11/25/2026")
  })

  test("In a span, the first pick sets the start and leaves the end open, and the second sets the end. The calendar stays open after both", async ({ page }) => {
    // After Clear the calendar opens on the current month once it has fully closed, so the month is fixed.
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00Z"))
    await openStory(page, RANGE)
    await fieldOf(page).click()
    await calendar(page).getByRole("button", { name: "Clear" }).click()
    await fieldOf(page).click()
    await day(page, "November 10th, 2026").click()
    await expect(calendar(page)).toBeVisible()
    await expect(fieldOf(page)).toContainText("From 11/10/2026")
    await day(page, "November 20th, 2026").click()
    await expect(calendar(page)).toBeVisible()
    await expect(fieldOf(page)).toContainText("11/10/2026")
    await expect(fieldOf(page)).toContainText("11/20/2026")
  })

  test("In a span with both ends set, a pick before the start moves the start, and any other pick moves the end", async ({ page }) => {
    // 11/01 to 11/30.
    await openStory(page, RANGE)
    await fieldOf(page).click()
    await page.getByRole("button", { name: "Go to the Previous Month" }).click()
    await day(page, "October 20th, 2026").click()
    await expect(fieldOf(page)).toContainText(/10\/20\/2026.*11\/30\/2026/)
    await day(page, "October 25th, 2026").click()
    await expect(fieldOf(page)).toContainText(/10\/20\/2026.*10\/25\/2026/)
  })

  // Guards the single-mode fix: a span keeps its own behavior, where a pick on its start day starts again from that day.
  test("In a span with both ends set, a pick on the start day keeps that start and moves the end to it", async ({ page }) => {
    // 11/01 to 11/30.
    await openStory(page, RANGE)
    await fieldOf(page).click()
    await day(page, "November 1st, 2026").click()
    await expect(calendar(page)).toBeVisible()
    await expect(fieldOf(page)).toContainText("11/01/2026–11/01/2026")
  })

  test("A pick never empties a span: picking the day of a one-day span keeps it, and only Clear empties it", async ({ page }) => {
    // Fixed from component-bugs.md: the calendar unpicked a one-day span picked again, which emptied both ends.
    // 11/01 to 11/30; a pick on the start day makes it a one-day span (the test above).
    await openStory(page, RANGE)
    await fieldOf(page).click()
    await day(page, "November 1st, 2026").click()
    await expect(fieldOf(page)).toContainText("11/01/2026–11/01/2026")
    await day(page, "November 1st, 2026").click()
    await settle(page)
    await expect(calendar(page), "the calendar stays open, as after any pick in a span").toBeVisible()
    await expect(fieldOf(page)).toContainText("11/01/2026–11/01/2026")

    await expect(day(page, "November 1st, 2026"), "Enter on it too").toBeFocused()
    await page.keyboard.press("Enter")
    await settle(page)
    await expect(fieldOf(page)).toContainText("11/01/2026–11/01/2026")

    await day(page, "November 3rd, 2026").click()
    await expect(fieldOf(page), "a later pick still moves the end").toContainText("11/01/2026–11/03/2026")
  })

  test("In a span with only its start, a pick on that start makes a one-day span", async ({ page }) => {
    await openStory(page, OPEN_END)
    await fieldOf(page).click()
    await day(page, "November 1st, 2026").click()
    await settle(page)
    await expect(fieldOf(page)).toContainText("11/01/2026–11/01/2026")
  })

  test("In a span with only its end, a pick on that end makes a one-day span", async ({ page }) => {
    await openStory(page, componentStory("Date Picker", "open-start"))
    await fieldOf(page).click()
    // November 30 shows twice: in November, and dimmed at the start of December.
    await day(page, "November 30th, 2026").first().click()
    await settle(page)
    await expect(fieldOf(page)).toContainText("11/30/2026–11/30/2026")
  })

  test("In a span with only its start, a pick before it makes that day the start and the old start the end", async ({ page }) => {
    await openStory(page, OPEN_END)
    await fieldOf(page).click()
    await page.getByRole("button", { name: "Go to the Previous Month" }).click()
    await day(page, "October 20th, 2026").click()
    await expect(fieldOf(page)).toContainText(/10\/20\/2026.*11\/01\/2026/)
  })

  test("A screen reader hears the field as a button that opens a dialog, named by its label and then its day, or \"No date\" while none is picked", async ({ page }) => {
    await openStory(page, DEFAULT)
    await expect(fieldOf(page)).toHaveRole("button")
    await expect(fieldOf(page)).toHaveAttribute("aria-haspopup", "dialog")
    await expect(fieldOf(page)).toHaveAccessibleName(/^Due Date.*11\/25\/2026/)
    await openStory(page, EMPTY)
    await expect(fieldOf(page)).toHaveAccessibleName(/^Due Date.*No date/)
  })

  test("It hears each day with its full date and whether it is selected", async ({ page }) => {
    await openStory(page, DEFAULT)
    await fieldOf(page).click()
    await expect(day(page, "November 25th, 2026")).toHaveAccessibleName("Wednesday, November 25th, 2026, selected")
    await expect(day(page, "November 24th, 2026")).toHaveAccessibleName("Tuesday, November 24th, 2026")
  })

  test("A disabled field shows its day, does not open, and takes no focus", async ({ page }) => {
    await openStory(page, componentStory("Date Picker", "disabled"))
    await expect(fieldOf(page)).toContainText("11/25/2026")
    await expect(fieldOf(page)).toBeDisabled()
    await fieldOf(page).click({ force: true })
    await page.keyboard.press("Tab")
    await settle(page)
    await expect(calendar(page)).toHaveCount(0)
    await expect(fieldOf(page)).not.toBeFocused()
  })
})

// Touch targets.
const TOUCH_SENTENCE =
  "On a touch screen, the date picker looks 36 tall and takes taps on 40, and each day and arrow of its calendar is 36 wide and tall. With a mouse, it is 32."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await isCoarse(page)).toBe(true)
    const trigger = page.locator("[data-slot=date-picker]")
    expect((await sizeOf(trigger)).height).toBe(36)
    expect((await tapAreaOf(trigger)).height).toBe(40)
    await trigger.tap()
    const day = page.locator("[data-slot=calendar] [data-day] button, [data-slot=calendar] button[data-day]").first()
    await expect(day).toBeVisible()
    expect(await sizeOf(day)).toEqual({ width: 36, height: 36 })
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect((await sizeOf(page.locator("[data-slot=date-picker]"))).height).toBe(32)
  })
})
