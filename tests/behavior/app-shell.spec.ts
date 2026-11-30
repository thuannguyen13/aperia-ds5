import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf, settle } from "../support"

// App Shell: docs/design-language/pages/foundations/app-shell.md, Principles ("A sheet, a dialog, and a toast belong to
// the window, not to a pane"). Each title is the page's sentence.
// Stories: Tests/App Shell (tests/behavior/stories/app-shell.stories.tsx) has a sidebar and two panes side by side,
// with the buttons that open a sheet, a dialog and a toast in the first pane. The window is 1440 x 900.

const SPLIT_VIEW = "tests-app-shell--split-view"
const WINDOW = { width: 1440, height: 900 }

const press = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).click()

test.describe("Overlays belong to the window", () => {
  test("A sheet opens from the window's right edge, over the second pane", async ({ page }) => {
    await openStory(page, SPLIT_VIEW)
    const second = await boxOf(page, "[data-slot=app-pane]:nth-of-type(2)")
    await press(page, "Open sheet")
    await expect(page.locator("[data-slot=sheet-content]")).toBeVisible()
    const sheet = await boxOf(page, "[data-slot=sheet-content]")
    expect(WINDOW.width - sheet.right, "from the window's right edge").toBeLessThanOrEqual(16)
    expect(sheet.x, "starts at or past the second pane's left edge").toBeGreaterThanOrEqual(second.x)
    expect(sheet.right, "ends inside the window, past the second pane's middle").toBeGreaterThan(second.x + second.width / 2)
  })

  test("A dialog opens in the middle of the window, not in the middle of its pane", async ({ page }) => {
    await openStory(page, SPLIT_VIEW)
    const first = await boxOf(page, "[data-slot=app-pane]")
    await press(page, "Open dialog")
    await expect(page.locator("[data-slot=dialog-content]")).toBeVisible()
    const dialog = await boxOf(page, "[data-slot=dialog-content]")
    expect(Math.abs(dialog.x + dialog.width / 2 - WINDOW.width / 2), "horizontal center off the window's").toBeLessThanOrEqual(1)
    expect(Math.abs(dialog.y + dialog.height / 2 - WINDOW.height / 2), "vertical center off the window's").toBeLessThanOrEqual(1)
    const firstCenter = first.x + first.width / 2
    expect(Math.abs(dialog.x + dialog.width / 2 - firstCenter), "away from the first pane's center").toBeGreaterThan(100)
  })

  for (const [overlay, trigger, selector] of [
    ["sheet", "Open sheet", "[data-slot=sheet-overlay]"],
    ["dialog", "Open dialog", "[data-slot=dialog-overlay]"],
  ] as const) {
    test(`The window dims behind a ${overlay}, including the sidebar and every pane`, async ({ page }) => {
      await openStory(page, SPLIT_VIEW)
      await press(page, trigger)
      await expect(page.locator(selector)).toBeVisible()
      const dim = await boxOf(page, selector)
      expect(dim).toMatchObject({ x: 0, y: 0, width: WINDOW.width, height: WINDOW.height })
      // The dim is the topmost layer at points in the sidebar, in each pane, and in the shell's gaps.
      const covered = await page.evaluate((sel) => {
        const dimEl = document.querySelector(sel)
        // A point just under each pane's top edge, which a floating sheet (16px from the top) does not cover.
        const probe = (index: number) => {
          const rect = document.querySelectorAll("[data-slot=app-pane]")[index].getBoundingClientRect()
          return document.elementFromPoint(rect.x + rect.width / 2, rect.y + 4) === dimEl
        }
        const sidebar = document.querySelector("[data-slot=sidebar-container]") ?? document.querySelector("[data-slot=sidebar]")
        const sRect = sidebar!.getBoundingClientRect()
        return {
          sidebar: document.elementFromPoint(sRect.x + 20, sRect.y + 20) === dimEl,
          first: probe(0),
          second: probe(1),
        }
      }, selector)
      expect(covered).toEqual({ sidebar: true, first: true, second: true })
    })
  }

  test("A toast sits at the top right of the window", async ({ page }) => {
    await openStory(page, SPLIT_VIEW)
    const second = await boxOf(page, "[data-slot=app-pane]:nth-of-type(2)")
    await press(page, "Show toast")
    await expect(page.locator("[data-sonner-toast]")).toHaveCount(1)
    await settle(page)
    const toast = await boxOf(page, "[data-sonner-toast]")
    expect(WINDOW.width - toast.right, "from the window's right edge").toBeLessThanOrEqual(32)
    expect(toast.y, "from the window's top").toBeLessThanOrEqual(32)
    expect(toast.x, "over the second pane, not inside the first").toBeGreaterThan(second.x)
  })
})

// Touch targets in the pane header and the top bar (docs/design-language/pages/components/app-shell.md and
// top-bar.md, Behavior). A Chromium context with `isMobile` and `hasTouch` reports `pointer: coarse`. Heights are the
// inner box (`clientHeight`), without the pane header's divider.
const BESIDE = "components-navigation-app-shell--top-bar-beside-a-sidebar"
const PHONE_SHELL = "components-navigation-app-shell--phone"
const heightOf = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((element) => element.clientHeight)
const sideOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const box = element.getBoundingClientRect()
      return { width: Math.round(box.width), height: Math.round(box.height) }
    })

test.describe("Touch targets in the bars, on a touch screen", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test("On a touch screen, the pane header's band is 52 and its sidebar button 44", async ({ page }) => {
    await openStory(page, PHONE_SHELL)
    expect(await heightOf(page, "[data-slot=app-header]")).toBe(52)
    expect(await sideOf(page, "[data-slot=app-header] [data-slot=sidebar-trigger]")).toEqual({ width: 44, height: 44 })
  })

  test("On a touch screen, the bar is 52 tall, 4 around a 44 row", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 })
    await openStory(page, BESIDE)
    expect(await heightOf(page, "[data-slot=top-bar]")).toBe(52)
  })
})

test.describe("Touch targets in the bars, with a mouse", () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test("With a mouse or a trackpad, the pane header's band is 40 and its sidebar button 32", async ({ page }) => {
    await page.setViewportSize({ width: 700, height: 800 })
    await openStory(page, PHONE_SHELL)
    expect(await heightOf(page, "[data-slot=app-header]")).toBe(40)
    expect(await sideOf(page, "[data-slot=app-header] [data-slot=sidebar-trigger]")).toEqual({ width: 32, height: 32 })
  })

  test("With a mouse or a trackpad, it is 40", async ({ page }) => {
    await openStory(page, BESIDE)
    expect(await heightOf(page, "[data-slot=top-bar]")).toBe(40)
  })
})
