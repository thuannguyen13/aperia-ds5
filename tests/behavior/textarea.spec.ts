import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf } from "../support"

// Textarea: docs/design-language/pages/components/textarea.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Textarea Heights (no rows, rows 6, rows 20, rows 6 with the app's min-h-32, and an input group's
// textarea with rows 6).
//
// Not tested yet (open for porting): every other Behavior sentence. This spec starts with the fix for `rows`
// (component-bugs.md B: `rows` was ignored because of the minimum height).

const HEIGHTS = "tests-textarea--heights"

/** The height that `rows` lines of the textarea's own text take, with its padding. */
const heightOfRows = (page: Page, id: string, rows: number) =>
  page.locator(`#${id}`).evaluate((element, n) => {
    const style = getComputedStyle(element)
    return n * parseFloat(style.lineHeight) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
  }, rows)

test.describe("Layout and sizing", () => {
  test("A textarea with no rows starts about two lines tall", async ({ page }) => {
    await openStory(page, HEIGHTS)
    expect((await boxOf(page, "#none")).height).toBe(64)
  })

  test("rows sets how many lines tall it starts", async ({ page }) => {
    // Fixed from component-bugs.md B: `rows` had no effect.
    await openStory(page, HEIGHTS)
    const six = await boxOf(page, "#six")
    expect(Math.abs(six.height - (await heightOfRows(page, "six", 6)))).toBeLessThanOrEqual(1)
    expect(six.height).toBeGreaterThan(120)
  })

  test("It grows as people type past its rows, until it is 240 tall. Past that it scrolls inside the box", async ({ page }) => {
    await openStory(page, HEIGHTS)
    const six = page.locator("#six")
    await six.fill(Array.from({ length: 8 }, (_, i) => `Line ${i + 1}`).join("\n"))
    const eight = await heightOfRows(page, "six", 8)
    await expect.poll(async () => (await boxOf(page, "#six")).height).toBeGreaterThanOrEqual(Math.floor(eight))
    await six.fill(Array.from({ length: 30 }, (_, i) => `Line ${i + 1}`).join("\n"))
    await expect.poll(async () => (await boxOf(page, "#six")).height).toBe(240)
    expect(await six.evaluate((t) => t.scrollHeight > t.clientHeight), "the text scrolls inside").toBe(true)
  })

  test("rows taller than 240 starts at 240", async ({ page }) => {
    await openStory(page, HEIGHTS)
    expect((await boxOf(page, "#twenty")).height).toBe(240)
  })

  // Guards the fix: an app's own minimum height still sets the starting height, as the page's Composition says.
  test("A minimum height in className still sets the starting height", async ({ page }) => {
    await openStory(page, HEIGHTS)
    expect((await boxOf(page, "#own")).height).toBe(128)
  })

  test("rows sets the starting height of an input group's textarea too", async ({ page }) => {
    await openStory(page, HEIGHTS)
    const group = await boxOf(page, "#group")
    expect(Math.abs(group.height - (await heightOfRows(page, "group", 6)))).toBeLessThanOrEqual(1)
  })
})
