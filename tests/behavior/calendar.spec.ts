import { test, expect, openStory, componentStory, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"

// Calendar: docs/design-language/pages/components/calendar.md, Behavior. Each title is the page's sentence.
// Stories (components/ui/calendar): Default (one day, today picked), With Dropdown Caption (the month and year as
// lists, today picked), No Outside Days (nothing picked).
//
// Not tested yet (open for porting): every other Behavior sentence. This spec starts with the one that guards the Date
// Picker's fix (component-bugs.md A): the Date Picker keeps its picked day when it is picked again, and the calendar
// used alone still unpicks it; and with the Calendar fixes of component-bugs.md B (the year list's default range, and
// today as the day in Chicago).

const DEFAULT = componentStory("Calendar", "default")
const DROPDOWN = componentStory("Calendar", "with-dropdown-caption")
const NOTHING_PICKED = componentStory("Calendar", "no-outside-days")

test.describe("Layout and sizing", () => {
  test("The year list runs from 100 years back to 10 ahead, unless the app sets the first and last month", async ({ page }) => {
    // Fixed from component-bugs.md B: the list ended at the current year, so no future date could be picked.
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00Z"))
    await openStory(page, DROPDOWN)
    const years = page.getByRole("combobox", { name: "Choose the Year" }).locator("option")
    await expect(years.first()).toHaveText("1926")
    await expect(years.last()).toHaveText("2036")
    await expect(page.getByRole("combobox", { name: "Choose the Year" })).toHaveValue("2026")
  })

  // Guards the default above: a header of arrows keeps going past it, as before.
  test("The arrows of a header without lists are not stopped by the year list's range", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00Z"))
    await openStory(page, NOTHING_PICKED)
    const next = page.getByRole("button", { name: "Go to the Next Month" })
    const previous = page.getByRole("button", { name: "Go to the Previous Month" })
    await expect(next).toBeEnabled()
    await expect(previous).toBeEnabled()
  })

  test.describe("in another time zone", () => {
    // 03:00 on November 29 in UTC is still November 28 in Chicago, and already midday on November 29 in Tokyo.
    test.use({ timezoneId: "Asia/Tokyo" })

    test("The current day marked on the grid is the day in Chicago, as on a Date Picker", async ({ page }) => {
      // Fixed from component-bugs.md B: a calendar alone marked the browser's today.
      await page.clock.setFixedTime(new Date("2026-11-29T03:00:00Z"))
      await openStory(page, NOTHING_PICKED)
      await expect(page.getByRole("button", { name: /^Today/ })).toHaveAccessibleName(/November 28th, 2026/)
      await expect(page.locator("[data-today=true]")).toHaveCount(1)
    })
  })
})

test.describe("Interaction", () => {
  test("Picking the picked day again unpicks it", async ({ page }) => {
    // The story picks today, in the browser's day.
    await page.clock.setFixedTime(new Date("2026-11-20T18:00:00"))
    await openStory(page, DEFAULT)
    const today = page.getByRole("button", { name: /November 20th, 2026/ })
    await expect(today).toHaveAccessibleName(/selected$/)
    await today.click()
    await expect(today).not.toHaveAccessibleName(/selected$/)
  })
})

// Touch targets.
const TOUCH_SENTENCE = "On a touch screen, each day and arrow is 36 wide and tall, and takes taps on 40. With a mouse, each is 28."
const DAY = "[data-day] button, button[data-day]"

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await isCoarse(page)).toBe(true)
    expect(await sizeOf(page.locator(DAY))).toEqual({ width: 36, height: 36 })
    expect(await sizeOf(page.locator(".rdp-button_next"))).toEqual({ width: 36, height: 36 })
    expect(await tapAreaOf(page.locator(".rdp-button_next"))).toEqual({ width: 40, height: 40 })
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, DEFAULT)
    expect(await sizeOf(page.locator(DAY))).toEqual({ width: 28, height: 28 })
  })
})
