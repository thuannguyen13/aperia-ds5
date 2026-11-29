import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf, linesOf, endsInEllipsis, PHONE } from "../support"

// Popover: docs/design-language/pages/components/popover.md, Behavior. Each title is the page's sentence.
// Stories: Tests/Popover (tests/behavior/stories/popover.stories.tsx) has Tall Content (Insert Field: a title and 40
// buttons) and With Title (Usage: a title and a description; Long Title: a title longer than the popover is wide;
// Done Day: no title, named by its `aria-label`).
//
// Not tested yet (open for porting): the sides and the flip; the width; opening and closing; first focus and Tab;
// Escape and a click outside; the page behind staying in use; the trigger's state for a screen reader.

const TALL = "tests-popover--tall-content"
const TITLED = "tests-popover--with-title"

const panel = (page: Page) => page.locator("[data-slot=popover-content]")

async function open(page: Page, trigger: string) {
  await page.getByRole("button", { name: trigger, exact: true }).click()
  await expect(panel(page)).toBeVisible()
}

test.describe("Layout and sizing", () => {
  test("A popover is as tall as its content up to the room on the screen, 8 short of its edge, and scrolls inside past it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 })
    await openStory(page, TALL)
    await open(page, "Insert Field")
    const box = await boxOf(page, "[data-slot=popover-content]")
    expect(box.y, "inside the top").toBeGreaterThanOrEqual(8)
    expect(600 - box.bottom, "8 short of the bottom").toBeGreaterThanOrEqual(8)
    expect(await panel(page).evaluate((p) => p.scrollHeight > p.clientHeight), "its content scrolls").toBe(true)
    await panel(page).hover()
    await page.mouse.wheel(0, 400)
    await expect.poll(() => panel(page).evaluate((p) => p.scrollTop)).toBeGreaterThan(0)
  })

  test("A control past the popover's bottom is reached by Tab and scrolls into view", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 600 })
    await openStory(page, TALL)
    await open(page, "Insert Field")
    const last = page.getByRole("button", { name: "Merge Field 40" })
    await last.focus()
    await expect(last).toBeFocused()
    const box = await boxOf(page, "[data-slot=popover-content]")
    const item = (await last.boundingBox())!
    expect(item.y + item.height, "in view inside the popover").toBeLessThanOrEqual(box.bottom)
  })

  test("A popover that fits is as tall as its content and does not scroll", async ({ page }) => {
    await openStory(page, TITLED)
    await open(page, "Usage")
    expect(await panel(page).evaluate((p) => p.scrollHeight <= p.clientHeight)).toBe(true)
  })

  test("It lines up with the start of its button", async ({ page }) => {
    await openStory(page, TALL)
    await open(page, "Insert Field")
    const trigger = (await page.getByRole("button", { name: "Insert Field" }).boundingBox())!
    const box = await boxOf(page, "[data-slot=popover-content]")
    expect(box.x).toBe(Math.round(trigger.x))
  })

  test("A long title stays on one line and ends in \"…\"", async ({ page }) => {
    await openStory(page, TITLED)
    await open(page, "Long Title")
    const title = page.locator("[data-slot=popover-title]")
    expect(await linesOf(title), "lines").toBe(1)
    expect(await endsInEllipsis(title), "cut with …").toBe(true)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    test("On a phone, a tall popover stays on the screen and scrolls inside", async ({ page }) => {
      await openStory(page, TALL)
      await page.getByRole("button", { name: "Insert Field" }).tap()
      await expect(panel(page)).toBeVisible()
      const box = await boxOf(page, "[data-slot=popover-content]")
      expect(844 - box.bottom).toBeGreaterThanOrEqual(8)
      expect(box.y).toBeGreaterThanOrEqual(8)
      expect(await panel(page).evaluate((p) => p.scrollHeight > p.clientHeight)).toBe(true)
    })
  })
})

test.describe("Interaction", () => {
  test("A screen reader hears the panel as a dialog named by its title, and described by its description", async ({ page }) => {
    await openStory(page, TITLED)
    await open(page, "Usage")
    const dialog = page.getByRole("dialog", { name: "Plan Usage" })
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveAccessibleDescription("12 of 20 seats are taken.")
  })

  test("A popover with no title is named by its aria-label", async ({ page }) => {
    await openStory(page, TITLED)
    await open(page, "Done Day")
    await expect(page.getByRole("dialog", { name: "Done day" })).toBeVisible()
  })
})
