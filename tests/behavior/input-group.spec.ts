import type { Page } from "@playwright/test"
import { test, expect, openStory, settle, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"

// Input Group: site/content/components/input-group.md#behavior. Each title is the page's sentence.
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

  test("Disabled, in Dark: the group gray, with its text dimmed, as in Light", async ({ page }) => {
    // Fixed: Dark drew a disabled group as the enabled fill at half strength, darker than a popover, so it read as a
    // hole there. It now takes Light's classes; the lint rule no-dark-disabled-look stops a Dark-only look.
    await openStory(page, DISABLED)
    await page.evaluate(() => document.documentElement.classList.add("dark"))
    // Fields ease their colors, so read them once the switch to Dark has settled.
    await settle(page)
    expect(await strength(page, "#off-group"), "not faded").toBe(1)
    expect(await style(page, "#off-group", "background-color")).not.toBe(await style(page, "#on-group", "background-color"))
    const text = await style(page, "#off", "color")
    expect(text, "the value dimmed").not.toBe(await style(page, "#on", "color"))
    expect(await style(page, "#off-prefix", "color"), "the $ as dim as the value").toBe(text)
    expect(await strength(page, "#button-off-group"), "a disabled button alone leaves the group").toBe(1)
  })
})

// Touch targets. Stories: Tests/Touch Targets' Field Buttons (a field with Copy, an icon-xs Clear and Send inside it).
const FIELD_BUTTONS = "tests-touch-targets--field-buttons"
const TOUCH_SENTENCE =
  "On a touch screen, the group is 36 tall and takes taps 2 past its border, 40 in all, and a button in it keeps its size and takes taps on an area at least 40 wide and tall. With a mouse, the group is 32."

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, FIELD_BUTTONS)
    expect(await isCoarse(page)).toBe(true)
    expect((await sizeOf(page.locator("[data-slot=input-group]"))).height).toBe(36)
    expect((await sizeOf(page.locator("[data-slot=input-group-control]"))).height, "its input takes taps on 40").toBe(40)
    for (const size of ["xs", "icon-xs"]) {
      expect((await sizeOf(page.locator(`[data-test="${size}"]`))).height, `${size} keeps its size`).toBe(24)
      const area = await tapAreaOf(page.locator(`[data-test="${size}"]`))
      expect(area.height, `${size} takes taps 40 tall`).toBeGreaterThanOrEqual(40)
      expect(area.width, `${size} takes taps 40 wide`).toBeGreaterThanOrEqual(40)
    }
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(TOUCH_SENTENCE, async ({ page }) => {
    await openStory(page, FIELD_BUTTONS)
    expect((await sizeOf(page.locator("[data-slot=input-group]"))).height).toBe(32)
    expect(await tapAreaOf(page.locator('[data-test="icon-xs"]'))).toEqual({ width: 24, height: 24 })
  })
})

// A tap just outside the field's border, 1px above it.
const TAP_OUTSIDE = "On a touch screen, a tap 1px outside the field's border still lands in its input. With a mouse, a click there does not."
async function justAbove(page: import("@playwright/test").Page) {
  const group = (await page.locator("[data-slot=input-group]").boundingBox())!
  const input = (await page.locator("[data-slot=input-group-control]").boundingBox())!
  return { x: input.x + input.width / 2, y: group.y - 1 }
}

test.describe("Interaction, on a touch screen", () => {
  test.use(TOUCH)
  test(TAP_OUTSIDE, async ({ page }) => {
    await openStory(page, FIELD_BUTTONS)
    const { x, y } = await justAbove(page)
    await page.touchscreen.tap(x, y)
    await expect(page.locator("[data-slot=input-group-control]")).toBeFocused()
  })
})

test.describe("Interaction, with a mouse", () => {
  test.use(MOUSE)
  test(TAP_OUTSIDE, async ({ page }) => {
    await openStory(page, FIELD_BUTTONS)
    const { x, y } = await justAbove(page)
    await page.mouse.click(x, y)
    await expect(page.locator("[data-slot=input-group-control]")).not.toBeFocused()
  })
})
