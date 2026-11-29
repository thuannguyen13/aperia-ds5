import type { Page } from "@playwright/test"
import { test, expect, openStory, boxOf, PHONE } from "../support"

// Dropdown Menu: docs/design-language/pages/components/dropdown-menu.md, Behavior. Each title is the page's sentence.
// Stories: Components/Actions/Dropdown Menu's Default. Tests/Dropdown Menu (tests/behavior/stories/dropdown-menu.stories.tsx)
// adds At the Edges: Left Menu at the left edge, its menu lined up with its end, and Right Menu at the right edge,
// lined up with its start, so each menu is pushed toward the edge it would cross.
//
// Not tested yet (open for porting): the widths and "…"; the scroll; the submenu; the keyboard; Escape and a click
// outside; blocked items; the screen reader.

const DEFAULT = "components-actions-dropdown-menu--default"
const EDGES = "tests-dropdown-menu--at-the-edges"

const menu = (page: Page) => page.locator("[data-slot=dropdown-menu-content]")

test.describe("Layout and sizing", () => {
  test("A menu opens under its button, lined up with the button's start edge", async ({ page }) => {
    await openStory(page, DEFAULT)
    const trigger = page.locator("[data-slot=dropdown-menu-trigger]")
    await trigger.click()
    await expect(menu(page)).toBeVisible()
    const button = (await trigger.boundingBox())!
    const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
    expect(box.x).toBe(Math.round(button.x))
    expect(box.y).toBeGreaterThan(button.y + button.height)
  })

  test.describe("on a phone", () => {
    test.use(PHONE)

    for (const [trigger, edge] of [
      ["Right Menu", "right"],
      ["Left Menu", "left"],
    ] as const) {
      test(`On a phone, a menu moves sideways to stay inside the screen, 8 from its ${edge} edge`, async ({ page }) => {
        await openStory(page, EDGES)
        await page.getByRole("button", { name: trigger }).tap()
        await expect(menu(page)).toBeVisible()
        const box = await boxOf(page, "[data-slot=dropdown-menu-content]")
        if (edge === "right") expect(390 - box.right).toBeGreaterThanOrEqual(8)
        else expect(box.x).toBeGreaterThanOrEqual(8)
      })
    }
  })
})
