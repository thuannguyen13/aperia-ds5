import type { Browser } from "@playwright/test"
import { test, expect, openStory, componentStory, TOUCH, MOUSE, isCoarse, sizeOf, tapAreaOf } from "../support"

// Button: docs/design-language/pages/components/button.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Touch Targets' Buttons (one outline button of every size, text and icon, marked with `data-test`).
// A touch screen is a Chromium context with `isMobile` and `hasTouch`, which reports `pointer: coarse`.
//
// Not tested yet (open for porting): every other Behavior sentence.
const BUTTONS = "tests-touch-targets--buttons"
const BUTTON_SENTENCE =
  "On a touch screen, every size looks at least 36 tall, and an icon button 36 wide, and takes taps on an area 2 past its border, 40 in all. xs and icon-xs keep their 24 look and take taps on 40. With a mouse, each size keeps its height."
const MOUSE_HEIGHTS = { xs: 24, sm: 28, default: 32, lg: 36, "icon-xs": 24, "icon-sm": 28, icon: 32, "icon-lg": 36 }

test.describe("Layout and sizing, on a touch screen", () => {
  test.use(TOUCH)
  test(BUTTON_SENTENCE, async ({ page }) => {
    await openStory(page, BUTTONS)
    expect(await isCoarse(page), "the context is a touch screen").toBe(true)
    for (const size of Object.keys(MOUSE_HEIGHTS)) {
      const box = await sizeOf(page.locator(`[data-test="${size}"]`))
      const look = size === "xs" || size === "icon-xs" ? 24 : 36
      expect(box.height, `${size} looks ${look} tall`).toBe(look)
      if (size.startsWith("icon")) expect(box.width, `${size} looks ${look} wide`).toBe(look)
      const tap = await tapAreaOf(page.locator(`[data-test="${size}"]`))
      expect(tap.height, `${size} takes taps 40 tall`).toBe(40)
      expect(tap.width, `${size} takes taps at least 40 wide`).toBeGreaterThanOrEqual(40)
    }
  })
})

test.describe("Layout and sizing, with a mouse", () => {
  test.use(MOUSE)
  test(BUTTON_SENTENCE, async ({ page }) => {
    await openStory(page, BUTTONS)
    expect(await isCoarse(page), "the context has a mouse").toBe(false)
    for (const [size, height] of Object.entries(MOUSE_HEIGHTS)) {
      const box = await sizeOf(page.locator(`[data-test="${size}"]`))
      expect(box.height, `${size} keeps its height`).toBe(height)
      if (size.startsWith("icon")) expect(box.width, `${size} stays square`).toBe(height)
      expect(await tapAreaOf(page.locator(`[data-test="${size}"]`)), `${size} takes clicks on its own box`).toEqual(box)
    }
  })
})

// A button in a row keeps its mouse size on a touch screen. Stories: Data Table's Default (sortable headings, a row's
// More Actions icon-sm button) and Tests/Touch Targets' Row Actions (two icon-sm buttons 4 apart in a cell).
const ROW_SENTENCE =
  "On a touch screen, a button in a table row or heading, or in an item's actions, keeps its size so the row does not grow, and takes taps on an area at least 40 wide and tall."
const TABLE = componentStory("Data Table", "default")
const ROW_ACTIONS = "tests-touch-targets--row-actions"

/** The height of each table row of a story, in a context with or without touch. */
async function rowHeights(browser: Browser, story: string, touch: boolean) {
  const context = await browser.newContext(touch ? TOUCH : MOUSE)
  const page = await context.newPage()
  await openStory(page, story)
  const heights = await page
    .locator("[data-slot=table-row]")
    .evaluateAll((rows) => rows.slice(0, 4).map((row) => (row as HTMLElement).offsetHeight))
  await context.close()
  return heights
}

test.describe("Layout and sizing, in a row", () => {
  test(ROW_SENTENCE + " (rows keep their mouse height)", async ({ browser }) => {
    for (const story of [TABLE, ROW_ACTIONS]) {
      expect(await rowHeights(browser, story, true), story).toEqual(await rowHeights(browser, story, false))
    }
  })

  test.describe("on a touch screen", () => {
    test.use(TOUCH)
    test(ROW_SENTENCE, async ({ page }) => {
      await openStory(page, TABLE)
      expect(await isCoarse(page)).toBe(true)
      const more = page.getByRole("button", { name: "More Actions" }).first()
      expect(await sizeOf(more), "the row's action keeps its 28").toEqual({ width: 28, height: 28 })
      expect(await tapAreaOf(more)).toEqual({ width: 40, height: 40 })
      const sort = page.locator("[data-slot=table-head] [data-slot=button]").first()
      expect((await sizeOf(sort)).height, "the heading's sort button keeps its 32").toBe(32)
      expect((await tapAreaOf(sort)).height).toBe(40)
      await openStory(page, ROW_ACTIONS)
      for (const name of ["edit", "more"]) expect(await tapAreaOf(page.locator(`[data-test="${name}"]`))).toEqual({ width: 40, height: 40 })
    })
  })
})

test.describe("Layout and sizing, a button placed by its own position", () => {
  test.use(TOUCH)
  test("On a touch screen, a button placed with `absolute`, such as a panel's ×, keeps its position.", async ({ page }) => {
    await openStory(page, "tests-touch-targets--positioned-button")
    const close = page.getByRole("button", { name: "Close" })
    expect(await close.evaluate((b) => getComputedStyle(b).position)).toBe("absolute")
    const box = await close.boundingBox()
    const frame = await page.locator("[data-test=frame]").boundingBox()
    expect(Math.round(frame!.x + frame!.width - (box!.x + box!.width)), "12 from the frame's right edge").toBe(12)
    expect((await tapAreaOf(close)).height).toBe(40)
  })
})

// Every variant answers the pointer: the primary one darkens as a button too, not only as a link (button.tsx). shadcn
// nova gave it a hover fill only when rendered as `<a>`.
test.describe("Hover, with a mouse", () => {
  test.use(MOUSE)
  test("Every variant changes its fill or its text under the pointer, the primary one too", async ({ page }) => {
    await openStory(page, componentStory("Button", "variants"))
    const buttons = page.locator("[data-slot=button]")
    const count = await buttons.count()
    expect(count).toBeGreaterThan(4)
    for (let at = 0; at < count; at++) {
      const button = buttons.nth(at)
      const look = () =>
        button.evaluate((element) => {
          const style = getComputedStyle(element)
          return `${style.backgroundColor} ${style.color} ${style.textDecorationLine}`
        })
      await page.mouse.move(0, 0)
      await page.waitForTimeout(200)
      const rest = await look()
      await button.hover()
      await page.waitForTimeout(200)
      const variant = await button.getAttribute("data-variant")
      expect(await look(), `${variant} changes under the pointer`).not.toBe(rest)
    }
  })
})
